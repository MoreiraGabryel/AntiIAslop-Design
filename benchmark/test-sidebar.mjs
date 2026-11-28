// Teste funcional do protótipo. Contextos isolados: não altera os dados do usuário.
import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const browser = await chromium.launch();
const results = [];
try {
  for (const variant of ['01-minimal','02-modular','03-perfil']) {
    const context = await browser.newContext({viewport:{width:1440,height:900}});
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror',error=>errors.push(error.message));
    const url = 'file://' + join(root,`benchmark/components/sidebar/outputs/v1/sidebar-${variant}/index.html`);
    await page.goto(url);
    await page.locator('.topbar').hover();
    assert(await page.locator('body').evaluate(el=>el.classList.contains('collapsed')));
    await page.locator('.sidebar').hover();
    await page.waitForFunction(()=>!document.body.classList.contains('collapsed'));
    await page.locator('.topbar').hover();
    await page.waitForFunction(()=>document.body.classList.contains('collapsed'));
    await page.locator('.sidebar').hover();
    await page.locator('.nav-link[data-page=overview]').click();
    await page.locator('.topbar').hover();
    assert(await page.locator('body').evaluate(el=>!el.classList.contains('collapsed')),'Seleção deve manter sidebar aberta');
    await page.locator('.collapse').click();
    await page.locator('.topbar').hover();
    assert(await page.locator('body').evaluate(el=>el.classList.contains('collapsed')));
    // Teclado também revela os rótulos, sem depender do mouse.
    await page.locator('.skip').focus();
    await page.keyboard.press('Tab');
    await page.waitForFunction(()=>!document.body.classList.contains('collapsed'));
    await page.locator('#main').focus();
    await page.waitForFunction(()=>document.body.classList.contains('collapsed'));
    await page.locator('.sidebar').hover();
    await page.locator('.nav-link[data-page=overview]').click();
    await page.getByRole('button',{name:'Adicionar boleto',exact:true}).click();
    await page.getByLabel('Descrição',{exact:true}).fill('Boleto teste');
    await page.getByLabel('Valor (R$)',{exact:true}).fill('84.90');
    await page.getByLabel('Vencimento',{exact:true}).fill('2026-12-15');
    await page.getByRole('button',{name:'Adicionar lançamento',exact:true}).click();
    await page.locator('.sidebar').hover();
    await page.locator('.nav-link[data-page=bills]').click();
    assert.equal(await page.getByRole('row').filter({hasText:'Boleto teste'}).count(),1);
    await page.getByRole('button',{name:'Marcar Boleto teste como pago',exact:true}).click();
    await page.getByRole('button',{name:'Pagos',exact:true}).click();
    assert.equal(await page.getByRole('row').filter({hasText:'Boleto teste'}).count(),1);
    await page.reload();
    await page.locator('.sidebar').hover();
    await page.locator('.nav-link[data-page=bills]').click();
    assert.equal(await page.getByRole('row').filter({hasText:'Boleto teste'}).count(),1);
    await page.locator('.top-actions [data-page=profile]').click();
    await page.getByLabel('Seu nome').fill('Pessoa de Teste');
    await page.getByRole('button',{name:'Salvar alterações',exact:true}).click();
    // Imagem minúscula criada em memória, sem dados pessoais ou arquivo externo.
    const png = await page.evaluate(() => {
      const canvas=document.createElement('canvas');canvas.width=32;canvas.height=32;
      const ctx=canvas.getContext('2d');ctx.fillStyle='teal';ctx.fillRect(0,0,32,32);
      return canvas.toDataURL('image/png').split(',')[1];
    });
    await page.locator('#photo-input').setInputFiles({name:'foto.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
    await page.waitForFunction(()=>document.querySelector('#profile-avatar img')?.complete);
    await page.reload();
    await page.locator('.top-actions [data-page=profile]').click();
    assert.equal(await page.getByLabel('Seu nome').inputValue(),'Pessoa de Teste');
    assert.equal(await page.locator('#profile-avatar img').count(),1);
    await page.getByRole('button',{name:'Remover',exact:true}).click();
    assert.equal(await page.locator('#profile-avatar img').count(),0);
    await page.locator('.top-actions .js-theme').click();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.reload();
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    await page.locator('.sidebar').hover();
    await page.locator(variant==='02-modular'?'.rail-link[data-page=profile]':'.nav-link[data-page=profile]').click();
    if (variant==='03-perfil') {
      await page.locator('.collapse').click();
      assert(await page.locator('body').evaluate(el=>el.classList.contains('collapsed')));
      await page.locator('.nav-link[data-page=accounts]').click();
      assert.equal(await page.locator('h1').innerText(),'Contas');
    }
    if (variant==='02-modular') {
      await page.locator('.rail [data-page=profile]').click();
      assert.equal(await page.locator('.context-title').innerText(),'Área pessoal');
      await page.locator('.rail-link[data-page=overview]').click();
      assert.equal(await page.locator('.context-title').innerText(),'Minhas finanças');
    }
    for (const width of [1440,768,390]) {
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Overflow em ${variant} @ ${width}`);
    }
    await page.locator('.js-menu').click();
    assert.equal(await page.locator('.js-menu').getAttribute('aria-expanded'),'true');
    assert(await page.locator('.main-wrap').evaluate(el=>el.inert));
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.js-menu').getAttribute('aria-expanded'),'false');
    assert(await page.locator('.sidebar').evaluate(el=>el.inert));
    assert.deepEqual(errors,[]);
    results.push({variant,status:'passed',checks:['hover abre','saída sem seleção recolhe','seleção fixa aberta','controle recolhe','foco de teclado expande','cadastro','baixa','filtro','persistência','nome','upload e remoção de foto','tema','responsivo','drawer e Escape','sem erros JS']});
    console.log(`PASS sidebar-${variant}`);
    await context.close();
  }
  const dir=join(root,'benchmark/scores/sidebar/v1');
  await mkdir(dir,{recursive:true});
  await writeFile(join(dir,'functional.json'),JSON.stringify({generatedAt:new Date().toISOString(),results},null,2));
} finally { await browser.close(); }
