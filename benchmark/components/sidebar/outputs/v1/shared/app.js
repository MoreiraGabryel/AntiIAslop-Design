(() => {
  'use strict';
  const variant = document.body.dataset.variant;
  const key = 'em-dia-demo-v1';
  const paths = {
    check: '<path d="m5 12 4 4L19 6"/>',
    overview: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    bills: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 7h6M9 11h6M9 15h3"/>',
    accounts: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/>',
    settings: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/>',
    profile: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 11h18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1"/>',
    moon: '<path d="M20 14a8 8 0 0 1-10-10 8.5 8.5 0 1 0 10 10Z"/>',
    home: '<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3V10Z"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  };
  const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.bills}</svg>`;
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = n => n.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
  const today = new Date();
  const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const offsetDate = days => { const d = new Date(today); d.setDate(d.getDate()+days); return iso(d); };
  const seed = () => ({
    profile: {name: 'Marina Oliveira', photo: ''}, theme: 'light', collapsed: false,
    bills: [
      {id:'demo-1',name:'Aluguel',type:'conta',category:'Moradia',amount:1850,due:offsetDate(2),paid:false},
      {id:'demo-2',name:'Energia elétrica',type:'boleto',category:'Casa',amount:186.42,due:offsetDate(4),paid:false},
      {id:'demo-3',name:'Internet fibra',type:'boleto',category:'Casa',amount:119.90,due:offsetDate(6),paid:false},
      {id:'demo-4',name:'Plano de saúde',type:'boleto',category:'Saúde',amount:428,due:offsetDate(-2),paid:false},
      {id:'demo-5',name:'Celular',type:'conta',category:'Pessoal',amount:59.90,due:offsetDate(-5),paid:true},
      {id:'demo-6',name:'Academia',type:'conta',category:'Pessoal',amount:129.90,due:offsetDate(-7),paid:true},
    ],
  });
  let state = seed();
  let storageAvailable = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && Array.isArray(saved.bills) && saved.profile && typeof saved.profile.name === 'string') state = saved;
  } catch { storageAvailable = false; }
  let page = 'overview';
  let filter = 'all';
  let menuOpen = false;
  // Expansão transitória não é preferência persistente: selecionar fixa só nesta sessão.
  let sidebarPinned = false;
  let sidebarHovered = false;
  let sidebarFocused = false;
  const desktopSidebar = () => matchMedia('(min-width: 761px)').matches;
  const sidebarExpanded = () => sidebarPinned || sidebarHovered || sidebarFocused;
  const pinControl = () => `<button class="icon-btn collapse" data-action="collapse" aria-controls="navigation" aria-label="${sidebarPinned?'Recolher sidebar':'Fixar sidebar aberta'}" aria-expanded="${sidebarExpanded()}" aria-pressed="${sidebarPinned}" title="${sidebarPinned?'Recolher sidebar':'Fixar sidebar aberta'}">${icon('panel')}</button>`;
  let toastTimer;
  const labels = {overview:'Visão geral',bills:'Boletos',accounts:'Contas',settings:'Ajustes',profile:'Meu perfil'};
  const moduleOf = p => ['settings','profile'].includes(p) ? 'personal' : 'finance';
  const avatar = (large = false) => {
    const initials = state.profile.name.trim().split(/\s+/).slice(0,2).map(s => s[0]).join('').toUpperCase();
    return state.profile.photo ? `<img class="avatar${large ? ' large' : ''}" src="${esc(state.profile.photo)}" alt="Foto de ${esc(state.profile.name)}">` : `<span class="avatar" aria-label="Perfil de ${esc(state.profile.name)}">${esc(initials)}</span>`;
  };
  const toast = message => {
    document.getElementById('toast').textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { document.getElementById('toast').textContent = ''; }, 4500);
  };
  const save = () => {
    try { localStorage.setItem(key, JSON.stringify(state)); return true; }
    catch { storageAvailable = false; toast('Não foi possível salvar no navegador. As alterações valem apenas nesta sessão.'); return false; }
  };
  const outstanding = () => state.bills.filter(b => !b.paid);
  const total = bills => bills.reduce((sum,b) => sum+b.amount,0);
  const overdue = b => !b.paid && b.due < iso(today);
  const navLink = (id, count) => `<button class="nav-link" data-page="${id}" title="${labels[id]}" ${page === id ? 'aria-current="page"' : ''}>${icon(id)}<span class="label">${labels[id]}</span>${count ? `<span class="count">${count}</span>` : ''}</button>`;
  const brand = `<a class="brand" href="#overview" data-page="overview" aria-label="Em Dia — visão geral"><span class="brand-symbol">${icon('check')}</span><span class="label">em dia</span></a>`;
  function sidebar() {
    const finance = `${navLink('overview')}${navLink('bills',state.bills.filter(b=>b.type==='boleto'&&!b.paid).length)}${navLink('accounts')}`;
    const personal = `${navLink('settings')}${navLink('profile')}`;
    const account = `<button class="account" data-page="profile" title="Editar meu perfil">${avatar()}<span class="account-info"><strong>${esc(state.profile.name)}</strong><small>Conta pessoal</small></span>${icon('chevron')}</button>`;
    const close = `<button class="icon-btn mobile-close" data-action="close-menu" aria-label="Fechar navegação">${icon('close')}</button>`;
    const bottom = `<div class="local-note">${icon('lock')}<span>Dados neste navegador</span></div>`;
    if (variant === 'modular') return `<aside class="sidebar" id="navigation" aria-label="Navegação principal"><nav class="rail" aria-label="Módulos">${brand}<button class="rail-link" data-page="overview" title="Finanças" aria-label="Finanças" aria-current="${moduleOf(page)==='finance'}">${icon('accounts')}</button><button class="rail-link" data-page="profile" title="Área pessoal" aria-label="Área pessoal" aria-current="${moduleOf(page)==='personal'}">${icon('profile')}</button><div class="rail-spacer"></div><button class="rail-link js-theme" data-action="theme" aria-label="Alternar tema">${icon(state.theme==='dark'?'sun':'moon')}</button></nav><div class="side-panel">${close}<div class="context-heading"><h2 class="context-title">${moduleOf(page)==='finance'?'Minhas finanças':'Área pessoal'}</h2>${pinControl()}</div><p class="context-subtitle">${moduleOf(page)==='finance'?'Tudo no seu devido lugar.':'Seu espaço, do seu jeito.'}</p><p class="nav-section">${moduleOf(page)==='finance'?'Organização':'Preferências'}</p><nav class="nav" aria-label="Navegação do módulo">${moduleOf(page)==='finance'?finance:personal}</nav><div class="sidebar-bottom">${account}${bottom}</div></div></aside>`;
    return `<aside class="sidebar" id="navigation" aria-label="Navegação principal"><div class="side-panel">${close}<div class="sidebar-heading">${brand}${pinControl()}</div>${variant==='minimal'?`<div class="workspace">${icon('home')}<span><strong>Meu espaço</strong>Finanças pessoais</span></div>`:''}<p class="nav-section">Principal</p><nav class="nav" aria-label="Finanças">${finance}</nav><p class="nav-section">Pessoal</p><nav class="nav" aria-label="Preferências">${personal}</nav><div class="sidebar-bottom">${variant==='perfil'?account:''}${bottom}</div></div></aside>`;
  }
  const status = b => b.paid ? '<span class="status paid">Pago</span>' : overdue(b) ? '<span class="status overdue">Em atraso</span>' : '<span class="status">Em aberto</span>';
  const dateLabel = date => new Date(date+'T12:00:00').toLocaleDateString('pt-BR',{day:'2-digit',month:'short'}).replace('.','');
  function table(bills, overview = false) {
    if (!bills.length) return '<div class="empty">Nenhum lançamento por aqui. Adicione um boleto ou uma conta para começar.</div>';
    return `<div class="table-wrap ${overview?'':'bill-table-wrap'}"><table class="${overview?'overview-table':'bill-table'}"><caption hidden>${overview?'Próximos vencimentos':labels[page]}</caption><thead><tr><th scope="col">Descrição</th><th scope="col">Vencimento</th><th scope="col">Valor</th><th scope="col" class="status-col">Situação</th>${overview?'':'<th scope="col">Ação</th>'}</tr></thead><tbody>${bills.map(b=>`<tr><td><div class="bill-name">${icon(b.type==='boleto'?'bills':'accounts')}<span>${esc(b.name)}<small>${esc(b.category)}</small></span></div></td><td>${dateLabel(b.due)}</td><td class="amount">${money(b.amount)}</td><td class="status-col">${status(b)}</td>${overview?'':`<td>${b.paid?'<span class="form-help">Registrado</span>':`<button class="pay-btn" data-pay="${esc(b.id)}" aria-label="Marcar ${esc(b.name)} como pago">Dar baixa</button>`}</td>`}</tr>`).join('')}</tbody></table></div>`;
  }
  const heading = (title, subtitle, action = false) => `<div class="page-heading"><div><p class="eyebrow">Seu dinheiro, com clareza</p><h1>${title}</h1><p class="subtitle">${subtitle}</p></div>${action?`<button class="btn btn-primary js-add" data-action="add">${icon('plus')}Adicionar ${page==='accounts'?'conta':'boleto'}</button>`:''}</div>`;
  function overview() {
    const open = outstanding();
    const paid = state.bills.filter(b=>b.paid);
    const late = open.filter(overdue);
    const categories = Object.entries(open.reduce((acc,b) => {acc[b.category]=(acc[b.category]||0)+b.amount;return acc;},{})).sort((a,b)=>b[1]-a[1]);
    return `${heading('Tudo sob controle.',`Olá, ${esc(state.profile.name.trim().split(/\s+/)[0])}. Veja o que precisa da sua atenção.`,true)}<div class="overview-top"><strong>Resumo dos lançamentos</strong><span>${icon('calendar')}${today.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</span></div><section class="metrics" aria-label="Resumo financeiro"><div class="metric"><p class="metric-label">Total em aberto</p><p class="metric-value">${money(total(open))}</p><small>${open.length} lançamentos para organizar</small></div><div class="metric"><p class="metric-label">Pagamentos registrados</p><p class="metric-value">${money(total(paid))}</p><small>${paid.length} contas já resolvidas</small></div><div class="metric"><p class="metric-label">Em atraso</p><p class="metric-value">${money(total(late))}</p><small>${late.length ? `${late.length} lançamento${late.length>1?'s':''} precisa${late.length>1?'m':''} de atenção` : 'Nenhuma pendência em atraso'}</small></div></section><div class="overview-grid"><section><div class="section-heading"><h2>Próximos vencimentos</h2><button class="text-link" data-page="bills">Ver boletos</button></div>${table([...open].sort((a,b)=>a.due.localeCompare(b.due)).slice(0,5),true)}</section><aside class="aside-summary"><h2>Onde estão suas contas</h2><p>Distribuição dos valores em aberto</p>${categories.map(([name,value])=>`<div class="category-row"><span>${esc(name)}</span><strong>${Math.round(value/total(open)*100)}%</strong></div><div class="category-bar" role="img" aria-label="${esc(name)}: ${money(value)}"><span style="width:${value/total(open)*100}%"></span></div>`).join('')||'<p>Nenhum valor em aberto.</p>'}<div class="aside-foot"><strong>Um passo de cada vez.</strong><p>Cadastre suas despesas e registre os pagamentos para manter esta visão atualizada.</p></div></aside></div>`;
  }
  function billPage() {
    const type = page==='bills'?'boleto':'conta';
    const bills = state.bills.filter(b=>b.type===type).filter(b=>filter==='all'||(filter==='open'&&!b.paid)||(filter==='paid'&&b.paid)||(filter==='late'&&overdue(b))).sort((a,b)=>a.due.localeCompare(b.due));
    return `${heading(labels[page],page==='bills'?'Vencimentos e pagamentos, sem perder nada de vista.':'Organize aluguel, assinaturas e outras despesas pessoais.',true)}<div class="filters" aria-label="Filtrar situação">${Object.entries({all:'Todos',open:'Em aberto',paid:'Pagos',late:'Em atraso'}).map(([id,label])=>`<button class="filter" data-filter="${id}" aria-pressed="${filter===id}">${label}</button>`).join('')}</div>${table(bills)}`;
  }
  function profilePage() {
    return `${heading('Meu perfil','Um espaço com o seu nome e o seu jeito.')}<form id="profile-form" class="settings-form"><div class="photo-edit"><div id="profile-avatar">${avatar(true)}</div><div><div class="photo-actions"><button class="btn" type="button" data-action="photo">Alterar foto</button><button class="text-link" type="button" data-action="remove-photo">Remover</button></div><p class="form-help">JPG, PNG ou WebP. Até 2 MB. Salva localmente.</p><input type="file" id="photo-input" accept="image/jpeg,image/png,image/webp" hidden></div></div><label class="field">Seu nome<input name="name" value="${esc(state.profile.name)}" maxlength="60" required autocomplete="name"><small>Como você quer aparecer no aplicativo.</small></label><button class="btn btn-primary" type="submit">Salvar alterações</button></form>`;
  }
  function settingsPage() {
    return `${heading('Ajustes','As pequenas escolhas que deixam tudo mais simples.')}<div class="settings-form"><div class="settings-row"><p>Aparência<small>Escolha o tema do seu espaço.</small></p><button class="btn js-theme" data-action="theme">${icon(state.theme==='dark'?'sun':'moon')}Usar tema ${state.theme==='dark'?'claro':'escuro'}</button></div><div class="settings-row"><p>Moeda<small>Valores exibidos em real brasileiro.</small></p><span class="form-help">BRL · R$</span></div><div class="settings-row"><p>Armazenamento<small>${storageAvailable?'Os dados ficam apenas neste navegador.':'Armazenamento indisponível. Dados apenas nesta sessão.'} Não há sincronização ou backup.</small></p>${icon('lock')}</div><div class="settings-row"><p>Sobre o protótipo<small>Informações de exemplo. Nenhum pagamento é realizado.</small></p><span class="form-help">v1</span></div></div>`;
  }
  function render(focusMain = false) {
    document.documentElement.dataset.theme = state.theme==='dark'?'dark':'light';
    document.body.classList.toggle('collapsed',desktopSidebar()&&!sidebarExpanded());
    document.body.classList.toggle('menu-open',menuOpen);
    document.getElementById('app').innerHTML = `<a class="skip" href="#main">Pular para o conteúdo</a><div class="shell">${sidebar()}<button class="overlay" data-action="close-menu" aria-label="Fechar navegação"></button><div class="main-wrap"><header class="topbar"><div class="breadcrumb"><button class="icon-btn mobile-menu js-menu" data-action="menu" aria-label="Abrir navegação" aria-controls="navigation" aria-expanded="${menuOpen}">${icon('menu')}</button><span>Meu espaço</span>${icon('chevron')}<strong>${labels[page]}</strong></div><div class="top-actions"><span class="demo-tag">Demonstração</span><button class="icon-btn js-theme" data-action="theme" aria-label="Usar tema ${state.theme==='dark'?'claro':'escuro'}" aria-pressed="${state.theme==='dark'}">${icon(state.theme==='dark'?'sun':'moon')}</button><button class="icon-btn" data-page="profile" aria-label="Editar meu perfil">${avatar()}</button></div></header><main id="main" tabindex="-1">${page==='overview'?overview():page==='profile'?profilePage():page==='settings'?settingsPage():billPage()}<p class="prototype-note">${icon('lock')}Protótipo local · Sem conexão com bancos ou pagamentos reais.</p><nav class="variant-switch" aria-label="Comparar sidebars"><span>SIDEBAR EM TESTE</span>${[['minimal','01-minimal','01 · Minimalista'],['modular','02-modular','02 · Modular'],['perfil','03-perfil','03 · Com perfil']].map(([id,path,label])=>`<a href="../sidebar-${path}/index.html" ${variant===id?'aria-current="page"':''}>${label}</a>`).join('')}</nav></main></div></div><dialog id="bill-dialog" aria-labelledby="bill-dialog-title"><form id="bill-form"><div class="dialog-heading"><h2 id="bill-dialog-title">Novo lançamento</h2><button class="icon-btn" type="button" data-action="close-dialog" aria-label="Fechar">${icon('close')}</button></div><label class="field">Tipo<select name="type"><option value="boleto" ${page!=='accounts'?'selected':''}>Boleto</option><option value="conta" ${page==='accounts'?'selected':''}>Conta / despesa</option></select></label><label class="field">Descrição<input name="name" placeholder="Ex.: Energia elétrica" required maxlength="80"></label><div class="field-row"><label class="field">Valor (R$)<input name="amount" type="number" inputmode="decimal" min="0.01" max="99999999" step="0.01" placeholder="0,00" required></label><label class="field">Vencimento<input name="due" type="date" required></label></div><label class="field">Categoria<select name="category"><option>Casa</option><option>Moradia</option><option>Saúde</option><option>Pessoal</option><option>Educação</option><option>Outros</option></select></label><p class="form-help">Cadastro manual de demonstração. Não importa arquivos nem efetua pagamentos.</p><div class="dialog-actions"><button class="btn" type="button" data-action="close-dialog">Cancelar</button><button class="btn btn-primary" type="submit">Adicionar lançamento</button></div></form></dialog><div id="toast" class="toast" role="status" aria-live="polite"></div>`;
    syncDrawer();
    bindSidebar();
    if (focusMain) document.getElementById('main').focus({preventScroll:true});
  }
  function syncSidebar() {
    document.body.classList.toggle('collapsed',desktopSidebar()&&!sidebarExpanded());
    const control = document.querySelector('.collapse');
    control.setAttribute('aria-expanded',String(sidebarExpanded()));
    control.setAttribute('aria-pressed',String(sidebarPinned));
    control.setAttribute('aria-label',sidebarPinned?'Recolher sidebar':'Fixar sidebar aberta');
    control.title=sidebarPinned?'Recolher sidebar':'Fixar sidebar aberta';
  }
  function bindSidebar() {
    const sidebar=document.querySelector('.sidebar');
    sidebar.addEventListener('pointerenter',event=>{
      if (!desktopSidebar() || event.pointerType!=='mouse') return;
      sidebarHovered=true; syncSidebar();
    });
    sidebar.addEventListener('pointerleave',event=>{
      if (event.pointerType!=='mouse') return;
      sidebarHovered=false; syncSidebar();
    });
    sidebar.addEventListener('focusin',event=>{
      if (!desktopSidebar() || !event.target.matches(':focus-visible')) return;
      sidebarFocused=true; syncSidebar();
    });
    sidebar.addEventListener('focusout',event=>{
      if (sidebar.contains(event.relatedTarget)) return;
      sidebarFocused=false; syncSidebar();
    });
  }
  function syncDrawer() {
    const mobile = matchMedia('(max-width: 760px)').matches;
    document.querySelector('.sidebar').inert = mobile && !menuOpen;
    document.querySelector('.main-wrap').inert = mobile && menuOpen;
  }
  function setMenu(open) {
    menuOpen = open;
    document.body.classList.toggle('menu-open',open);
    document.querySelector('.js-menu').setAttribute('aria-expanded',String(open));
    syncDrawer();
    (open ? document.querySelector('.mobile-close') : document.querySelector('.js-menu')).focus();
  }
  function navigate(target) {
    if (!labels[target]) return;
    page = target; filter='all'; menuOpen=false;
    render(true);
  }
  document.addEventListener('click', event => {
    const nav = event.target.closest('[data-page]');
    if (nav) {
      event.preventDefault();
      if (desktopSidebar() && nav.closest('.sidebar')) sidebarPinned=true;
      sidebarHovered=false; sidebarFocused=false;
      navigate(nav.dataset.page); return;
    }
    const filterButton = event.target.closest('[data-filter]');
    if (filterButton) { filter=filterButton.dataset.filter; render(); document.querySelector(`[data-filter="${filter}"]`).focus(); return; }
    const pay = event.target.closest('[data-pay]');
    if (pay) {
      const bill=state.bills.find(b=>b.id===pay.dataset.pay);
      if (bill) { bill.paid=true; render(true); if(save()) toast('Pagamento registrado. Nenhuma transação bancária foi realizada.'); }
      return;
    }
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (action==='menu') setMenu(true);
    if (action==='close-menu') setMenu(false);
    if (action==='theme') { state.theme=state.theme==='dark'?'light':'dark'; render(); save(); document.querySelector('.top-actions .js-theme').focus(); }
    if (action==='collapse') {
      sidebarPinned=!sidebarPinned;
      sidebarHovered=false; sidebarFocused=false;
      document.getElementById('main').focus({preventScroll:true});
      syncSidebar();
    }
    if (action==='add') document.getElementById('bill-dialog').showModal();
    if (action==='close-dialog') document.getElementById('bill-dialog').close();
    if (action==='photo') document.getElementById('photo-input').click();
    if (action==='remove-photo') {
      const draft=document.querySelector('#profile-form [name="name"]').value;
      state.profile.photo=''; render(); document.querySelector('#profile-form [name="name"]').value=draft;
      if(save()) toast('Foto removida.');
      document.querySelector('[data-action="photo"]').focus();
    }
  });
  document.addEventListener('submit', event => {
    if (event.target.id==='profile-form') {
      event.preventDefault();
      const name = new FormData(event.target).get('name').trim();
      if (!name) { const input=event.target.elements.name; input.setCustomValidity('Informe seu nome.'); input.reportValidity(); return; }
      state.profile.name=name; render(true); if(save()) toast('Perfil atualizado.');
    }
    if (event.target.id==='bill-form') {
      event.preventDefault();
      const values=Object.fromEntries(new FormData(event.target));
      if (!values.name.trim()) { const input=event.target.elements.name; input.setCustomValidity('Informe uma descrição.'); input.reportValidity(); return; }
      const amount=Number(values.amount);
      if (!Number.isFinite(amount)||amount<=0) return;
      state.bills.push({id:crypto.randomUUID(),name:values.name.trim(),type:values.type,category:values.category,amount,due:values.due,paid:false});
      document.getElementById('bill-dialog').close();
      render(true); if(save()) toast('Lançamento adicionado.');
    }
  });
  document.addEventListener('input', event => { if (event.target.matches('input')) event.target.setCustomValidity(''); });
  document.addEventListener('change', async event => {
    if (event.target.id!=='photo-input') return;
    const file=event.target.files[0];
    if (!file) return;
    if (!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>2*1024*1024) { toast('Escolha uma imagem JPG, PNG ou WebP de até 2 MB.'); return; }
    try {
      const bitmap=await createImageBitmap(file);
      const canvas=document.createElement('canvas'); canvas.width=192; canvas.height=192;
      const ctx=canvas.getContext('2d');
      const side=Math.min(bitmap.width,bitmap.height);
      ctx.drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,192,192); bitmap.close();
      const name=document.querySelector('#profile-form [name="name"]').value;
      state.profile.photo=canvas.toDataURL('image/webp',.85);
      render(); document.querySelector('#profile-form [name="name"]').value=name;
      if(save()) toast('Foto atualizada.');
    } catch { toast('Não foi possível abrir essa imagem. Tente outro arquivo.'); }
  });
  document.addEventListener('keydown', event => {
    if (event.key==='Escape' && desktopSidebar() && !sidebarPinned) {
      sidebarHovered=false; sidebarFocused=false;
      document.getElementById('main').focus({preventScroll:true}); syncSidebar();
    }
    if (!menuOpen) return;
    if (event.key==='Escape') { event.preventDefault(); setMenu(false); }
    if (event.key==='Tab') {
      const focusable=[...document.querySelectorAll('.sidebar button,.sidebar a')].filter(el=>el.getClientRects().length);
      const first=focusable[0],last=focusable[focusable.length-1];
      if (event.shiftKey&&document.activeElement===first) { event.preventDefault();last.focus(); }
      else if (!event.shiftKey&&document.activeElement===last) { event.preventDefault();first.focus(); }
    }
  });
  window.addEventListener('hashchange',()=>navigate(location.hash.slice(1)));
  matchMedia('(max-width: 760px)').addEventListener('change',()=>{menuOpen=false;sidebarHovered=false;sidebarFocused=false;document.body.classList.remove('menu-open');syncDrawer();syncSidebar();});
  if (labels[location.hash.slice(1)]) page=location.hash.slice(1);
  render();
})();
