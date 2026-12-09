import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { access, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root=dirname(dirname(fileURLToPath(import.meta.url)));
const output=join(root,'benchmark/components/footer/outputs/v1/footer-01-publico/index.html');
const browser=await chromium.launch();
const checks=[];
try {
  const context=await browser.newContext({viewport:{width:1440,height:900},colorScheme:'light'});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto('file://'+output);
  for (const width of [1440,768,390]) {
    await page.setViewportSize({width,height:900});
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await page.locator('[data-dialog=privacy]').click();
    assert(await page.locator('dialog').evaluate(el=>el.open));
    await page.keyboard.press('Escape');
    assert(await page.locator('[data-dialog=privacy]').evaluate(el=>el===document.activeElement));
    checks.push(`responsivo e diálogo @ ${width}`);
  }
  await page.locator('.js-theme').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  await page.reload();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
  checks.push('tema persistente');
  await page.locator('[data-dialog=contact]').click();
  await page.getByRole('button',{name:'Testar formulário',exact:true}).click();
  assert.equal(await page.locator('[name=email]').evaluate(el=>el.validity.valueMissing),true);
  await page.getByLabel('Seu e-mail').fill('teste@example.com');
  await page.getByLabel('Sua mensagem').fill('Uma mensagem de teste.');
  await page.getByRole('button',{name:'Testar formulário',exact:true}).click();
  assert.match(await page.locator('#form-status').innerText(),/Nenhuma mensagem foi enviada/);
  await page.getByLabel('Sua mensagem').fill('   ');
  await page.getByRole('button',{name:'Testar formulário',exact:true}).click();
  assert.equal(await page.getByLabel('Sua mensagem').evaluate(el=>el.validity.customError),true);
  await page.keyboard.press('Escape');
  checks.push('validação nativa, espaços rejeitados, confirmação sem envio');
  await page.locator('[data-dialog=terms]').click();
  assert.match(await page.locator('#dialog-content').innerText(),/não transfere dinheiro/);
  await page.locator('[data-close]').click();
  checks.push('termos e fechamento');
  // Todo link interno deve corresponder a uma seção ou arquivo existente.
  const links=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
  for (const href of links) {
    if (href.startsWith('#')) assert.equal(await page.locator(href).count(),1);
    else if (!/^https?:/.test(href)) await access(fileURLToPath(new URL(href,'file://'+output)));
  }
  await page.locator('.back-top').click();
  await page.waitForFunction(()=>window.scrollY<5);
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await page.locator('html').evaluate(el=>getComputedStyle(el).scrollBehavior),'auto');
  checks.push('destinos internos, voltar ao topo, movimento reduzido');
  assert.deepEqual(errors,[]);
  checks.push('sem erros JS');
  const dir=join(root,'benchmark/scores/footer/v1');
  await mkdir(dir,{recursive:true});
  await writeFile(join(dir,'functional.json'),JSON.stringify({generatedAt:new Date().toISOString(),status:'passed',checks},null,2));
  console.log('PASS footer-01-publico: responsivo, diálogos/teclado, tema, formulário, links, movimento reduzido, sem erros JS.');
  await context.close();
} finally { await browser.close(); }
