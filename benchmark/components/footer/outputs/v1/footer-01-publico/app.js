(() => {
  'use strict';
  const key='em-dia-public-theme-v1';
  const themeButton=document.querySelector('.js-theme');
  let theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  try { const saved=localStorage.getItem(key); if (['light','dark'].includes(saved)) theme=saved; } catch { /* O tema continua disponível sem armazenamento. */ }
  function applyTheme() {
    document.documentElement.dataset.theme=theme;
    const next=theme==='dark'?'claro':'escuro';
    themeButton.setAttribute('aria-pressed',String(theme==='dark'));
    themeButton.setAttribute('aria-label',`Usar tema ${next}`);
    themeButton.querySelector('use').setAttribute('href',theme==='dark'?'#sun':'#moon');
    themeButton.querySelector('span').textContent=`Tema ${next}`;
  }
  themeButton.addEventListener('click',()=>{
    theme=theme==='dark'?'light':'dark'; applyTheme();
    try { localStorage.setItem(key,theme); } catch { /* Sem persistência nesta sessão. */ }
    document.getElementById('announcement').textContent=`Tema ${theme==='dark'?'escuro':'claro'} ativado.`;
  });
  applyTheme();
  document.getElementById('year').textContent=new Date().getFullYear();
  const dialog=document.getElementById('info-dialog');
  const contents={
    privacy:{title:'Seus dados nesta demonstração',body:'<p>Este site público não pede cadastro e não envia dados de contato. A preferência de tema pode ser salva no navegador.</p><p>Ao explorar o aplicativo de exemplo, nome, foto e lançamentos são salvos localmente no navegador, sem banco de dados remoto ou sincronização. Não utilize informações financeiras sensíveis.</p><p>Links para o GitHub levam a um serviço externo, sujeito às regras dele. Esta explicação descreve o protótipo; não é uma política jurídica de um serviço em produção.</p>'},
    terms:{title:'Sobre a demonstração',body:'<p>O Em Dia é um exemplo de gestão financeira pessoal. Os dados iniciais são fictícios. Não há cobrança, conexão com bancos ou pagamento de boletos.</p><p>Dar baixa em uma conta apenas atualiza o registro local: isso não transfere dinheiro. As informações não substituem orientação financeira.</p><p>Projeto de MoreiraGabryel. Esta versão está em avaliação visual.</p>'},
    contact:{title:'Falar sobre o Em Dia',body:'<p id="contact-help">Formulário de exemplo. Nenhuma mensagem será enviada ou armazenada.</p><form id="contact-form" aria-describedby="contact-help"><label class="field">Seu e-mail<input name="email" type="email" autocomplete="email" maxlength="254" required placeholder="voce@exemplo.com"></label><label class="field">Sua mensagem<textarea name="message" required maxlength="1000" placeholder="O que você gostaria de saber?"></textarea></label><button class="btn btn-primary" type="submit">Testar formulário<svg aria-hidden="true"><use href="#arrow"/></svg></button><p class="form-status" id="form-status" role="status" aria-live="polite"></p></form>'},
  };
  document.addEventListener('click',event=>{
    const trigger=event.target.closest('[data-dialog]');
    if (trigger) {
      const content=contents[trigger.dataset.dialog];
      if (!content) return;
      document.getElementById('dialog-title').textContent=content.title;
      document.getElementById('dialog-content').innerHTML=content.body;
      dialog.showModal();
    }
    if (event.target.closest('[data-close]')) dialog.close();
  });
  document.addEventListener('submit',event=>{
    if (event.target.id!=='contact-form') return;
    event.preventDefault();
    const message=event.target.elements.message;
    if (!message.value.trim()) { message.setCustomValidity('Escreva uma mensagem antes de continuar.'); message.reportValidity(); return; }
    document.getElementById('form-status').textContent='Validação concluída. Nenhuma mensagem foi enviada.';
  });
  document.addEventListener('input',event=>{
    if (event.target.closest('#contact-form')) {
      event.target.setCustomValidity('');
      document.getElementById('form-status').textContent='';
    }
  });
  dialog.addEventListener('close',()=>{document.getElementById('dialog-content').textContent='';});
})();
