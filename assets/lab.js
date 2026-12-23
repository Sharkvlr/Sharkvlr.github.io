/* Live lab: cada projeto roda numa janela, com dados fictícios.
   Um tour guiado usa o sistema sozinho (cursor, holofote, câmera) e a legenda
   aparece nos capítulos ao lado. No fim, a pessoa explora à vontade.

   Para mexer no tour de um projeto, edite PROJECTS abaixo. Cada passo:
     do: 'point' | 'click' | 'type'   sel: alvo (CSS, dentro da demo)
     focus: bloco que a câmera enquadra (opcional)   wide: true = câmera aberta
     text: o que digitar (type)       run: código rodado dentro da demo
     ms: quanto tempo o passo fica na tela
     label/cap: abre um capítulo novo (título curto + legenda), em en e pt */
(function () {
  'use strict';
  var root = document.getElementById('lab');
  if (!root) return;

  var PROJECTS = [
    {
      id: 'erp', kind: 'desktop', W: 1440, H: 900, zoom: 2.2,
      src: 'demos/erp/index.html', poster: 'assets/shots/erp-home.webp', file: 'alphatherm-erp', caseUrl: 'erp/',
      icon: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8M12 18v3"/>',
      name: 'Alphatherm ERP',
      tag: { en: 'web · 15+ modules', pt: 'web · 15+ módulos' },
      pitch: {
        en: 'The whole company in one login: director panel, field work orders, schedule, sales, finance, HR and stock.',
        pt: 'A empresa inteira num login só: painel do diretor, OS do campo, agenda, comercial, financeiro, RH e estoque.',
      },
      steps: [
        { do: 'point', sel: '#hero', wide: true, ms: 2200,
          label: { en: 'One login', pt: 'Um login só' },
          cap: { en: 'Every morning starts here: the whole operation of three companies in one place.', pt: 'Todo dia começa aqui: a operação inteira de três empresas num lugar só.' } },
        { do: 'click', sel: '#nav-dir', ms: 1600,
          label: { en: 'Director panel', pt: 'Painel do diretor' },
          cap: { en: 'Revenue month by month, by business line, and what needs attention today.', pt: 'Faturamento mês a mês, por setor, e o que precisa de atenção hoje.' } },
        { do: 'point', sel: '#dir-chart', ms: 2200 },
        { do: 'point', sel: '#dir-alerts', ms: 2000 },
        { do: 'click', sel: '#nav-os', ms: 900,
          label: { en: 'From the field', pt: 'Direto do campo' },
          cap: { en: 'Work orders filled on the technicians\' phones land here, ready for the office.', pt: 'As OS preenchidas no celular dos técnicos chegam aqui, prontas para o escritório.' } },
        { do: 'point', sel: '#os-table', ms: 1800 },
        { do: 'click', sel: '#os-row', ms: 1200,
          label: { en: 'Review the order', pt: 'Revisar a OS' },
          cap: { en: 'Check-in time and place, photos, checklist and the customer\'s signature.', pt: 'Hora e local do check-in, fotos, checklist e a assinatura do cliente.' } },
        { do: 'point', sel: '#os-photos', ms: 1800 },
        { do: 'point', sel: '#os-sign', ms: 1600 },
        { do: 'click', sel: '#os-approve', ms: 1400,
          label: { en: 'Approve and bill', pt: 'Aprovar e cobrar' },
          cap: { en: 'Approve, and the charge is generated with one more click.', pt: 'Aprova, e a cobrança sai com mais um clique.' } },
        { do: 'click', sel: '#os-bill', ms: 1800 },
        { do: 'click', sel: '#os-close', ms: 400 },
        { do: 'click', sel: '#nav-agenda', ms: 1400,
          label: { en: 'Team schedule', pt: 'Agenda da equipe' },
          cap: { en: 'The week of every technician. A new visit goes straight into the schedule.', pt: 'A semana de cada técnico. Uma visita nova entra direto na agenda.' } },
        { do: 'click', sel: '#agenda-new', ms: 900 },
        { do: 'click', sel: '#agenda-save', focus: '#agenda-modal', ms: 600 },
        { do: 'point', sel: '#agenda-grid', ms: 2000 },
        { do: 'click', sel: '#nav-crm', ms: 1400,
          label: { en: 'Sales pipeline', pt: 'Funil comercial' },
          cap: { en: 'Every deal from lead to signed contract, against the month\'s target.', pt: 'Cada negócio do lead ao contrato assinado, contra a meta do mês.' } },
        { do: 'point', sel: '#crm-card', ms: 1400 },
        { do: 'click', sel: '#crm-move', focus: '#crm-board', ms: 1600 },
        { do: 'point', sel: '#crm-meta', ms: 2000 },
        { do: 'click', sel: '#nav-fin', ms: 600,
          label: { en: 'Finance', pt: 'Financeiro' },
          cap: { en: 'Payables, receivables, reconciliation and the cash book. Paying a bill updates the totals on the spot.', pt: 'Contas a pagar e a receber, conciliação e caixa. Dar baixa numa conta atualiza os totais na hora.' } },
        { do: 'click', sel: '#card-pagar', ms: 900 },
        { do: 'click', sel: '#pay-btn', focus: '#pagar-table', ms: 1800 },
        { do: 'point', sel: '#pagar-kpis', ms: 1600 },
        { do: 'click', sel: '#nav-rh', ms: 600,
          label: { en: 'HR and stock', pt: 'RH e estoque' },
          cap: { en: 'HR with permission-protected salaries, and stock that flags what needs buying.', pt: 'RH com salários protegidos por permissão, e estoque que avisa o que precisa comprar.' } },
        { do: 'click', sel: '#rh-show-sal', focus: '#rh-table', ms: 2000 },
        { do: 'click', sel: '#nav-stock', ms: 600 },
        { do: 'point', sel: '#stock-table', ms: 2200 },
      ],
    },
    {
      id: 'atend', kind: 'phone', W: 390, H: 844, zoom: 1.5,
      src: 'demos/atendimento/index.html', poster: 'assets/shots/atend-mobile.webp', file: 'atendimento · PWA', caseUrl: 'atendimento/',
      icon: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
      name: 'Alphatherm Atendimento',
      tag: { en: 'mobile · offline-first', pt: 'celular · offline-first' },
      pitch: {
        en: 'The field technician app: service orders, photos, customer signature and a PDF report, even offline.',
        pt: 'O app do técnico em campo: ordem de serviço, fotos, assinatura do cliente e relatório em PDF, até sem internet.',
      },
      steps: [
        { do: 'point', sel: '#greet', ms: 2600,
          label: { en: 'The day, ready', pt: 'O dia pronto' },
          cap: { en: 'The technician opens the app and sees what needs attention today.', pt: 'O técnico abre o app e já vê o que precisa da atenção dele hoje.' } },
        { do: 'point', sel: '#needs', ms: 2200 },
        { do: 'click', sel: '#btn-nova-os', ms: 700,
          label: { en: 'New order', pt: 'Nova OS' },
          cap: { en: 'A new service order is a guided wizard, one step at a time.', pt: 'Uma OS nova é um passo a passo guiado, uma etapa de cada vez.' } },
        { do: 'click', sel: '#cli-select', ms: 700 },
        { do: 'click', sel: '#cli-opt-1', ms: 700 },
        { do: 'click', sel: '#checkin', ms: 600,
          label: { en: 'Check-in', pt: 'Check-in' },
          cap: { en: 'Check-in saves the time and location, and keeps working without internet.', pt: 'O check-in grava a hora e o local, e funciona mesmo sem internet.' } },
        { do: 'point', sel: '#checkin-ok', ms: 2400 },
        { do: 'run', run: 'demo.fill(1)', ms: 200 },
        { do: 'click', sel: '#next', ms: 600 },
        { do: 'click', sel: '#svc-preventiva', ms: 500,
          label: { en: 'The service', pt: 'O serviço' },
          cap: { en: 'Service type and description, then the equipment with photos.', pt: 'Tipo de serviço e descrição, depois o equipamento com fotos.' } },
        { do: 'run', run: 'demo.fill(2)', ms: 400 },
        { do: 'click', sel: '#next', ms: 600 },
        { do: 'click', sel: '#add-photo', ms: 700 },
        { do: 'point', sel: '#photos', ms: 1800 },
        { do: 'run', run: 'demo.fill(3)', ms: 200 },
        { do: 'click', sel: '#next', ms: 600 },
        { do: 'run', run: 'demo.fill(4)', ms: 300,
          label: { en: 'Checklist', pt: 'Checklist' },
          cap: { en: 'A checklist of what was done, so every visit follows the same standard.', pt: 'Um checklist do que foi feito, para toda visita seguir o mesmo padrão.' } },
        { do: 'point', sel: '#checklist', ms: 2200 },
        { do: 'click', sel: '#next', ms: 600 },
        { do: 'run', run: 'demo.sign()', ms: 100,
          label: { en: 'Signature', pt: 'Assinatura' },
          cap: { en: 'The customer signs right on the screen.', pt: 'O cliente assina na própria tela.' } },
        { do: 'point', sel: '#sig-pad', ms: 2200 },
        { do: 'run', run: 'demo.fill(5)', ms: 200 },
        { do: 'click', sel: '#next', ms: 600 },
        { do: 'click', sel: '#finish', ms: 900,
          label: { en: 'PDF report', pt: 'Relatório PDF' },
          cap: { en: 'And the PDF report is generated on the spot, ready to send to the customer.', pt: 'E o relatório em PDF sai na hora, pronto para mandar ao cliente.' } },
        { do: 'point', sel: '#pdf', ms: 3000 },
        { do: 'click', sel: '#send-pdf', ms: 1800 },
      ],
    },
    {
      id: 'alphaneo', kind: 'desktop', W: 1440, H: 860, zoom: 2,
      src: 'demos/alphaneo/index.html', init: 'demo.ritmo(2.2)', poster: 'assets/shots/alphaneo.webp', file: 'Alphaneo v1.0.13', caseUrl: 'alphaneo/',
      icon: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 7V3M9 12h.01M15 12h.01M9 16h6"/>',
      name: 'Alphaneo',
      tag: { en: 'desktop · RPA bot', pt: 'desktop · robô RPA' },
      pitch: {
        en: 'A Python bot that closes work orders in a third-party web system, order after order, while the team does something else.',
        pt: 'Um robô em Python que dá baixa nas ordens de serviço de um sistema web de terceiros, uma atrás da outra, enquanto a equipe faz outra coisa.',
      },
      steps: [
        { do: 'point', sel: '#abas', ms: 2400,
          label: { en: 'Six flows', pt: 'Seis fluxos' },
          cap: { en: 'One robot, six kinds of work orders. Each tab is a flow it knows how to close.', pt: 'Um robô, seis tipos de ordem de serviço. Cada aba é um fluxo que ele sabe fechar.' } },
        { do: 'point', sel: '#cartaoForm', ms: 2600,
          label: { en: 'Setup', pt: 'Configuração' },
          cap: { en: 'Login stays on this computer only. Technician and date drive the preventive schedule.', pt: 'O login fica só neste computador. Técnico e data definem a agenda da preventiva.' } },
        { do: 'point', sel: '.prep', ms: 2400,
          label: { en: 'Preview', pt: 'Prévia' },
          cap: { en: 'Before running, it shows exactly what it is about to do, step by step.', pt: 'Antes de rodar, ele mostra exatamente o que vai fazer, passo a passo.' } },
        { do: 'run', run: 'demo.ritmo(2.2)', ms: 50 },
        { do: 'click', sel: '#btnIniciar', ms: 1200,
          label: { en: 'Run', pt: 'Rodar' },
          cap: { en: 'One click and it takes over the browser, closing order after order.', pt: 'Um clique e ele assume o navegador, fechando uma ordem atrás da outra.' } },
        { do: 'point', sel: '.prog', ms: 3000,
          label: { en: 'Live progress', pt: 'Progresso ao vivo' },
          cap: { en: 'Live progress and time left, so nobody has to babysit it.', pt: 'Progresso ao vivo e tempo restante, sem ninguém precisar ficar olhando.' } },
        { do: 'point', sel: '.stats', ms: 3000,
          label: { en: 'Every result', pt: 'Cada resultado' },
          cap: { en: 'Every result is counted: done, errors and average time per order.', pt: 'Cada resultado é contado: concluídas, erros e tempo médio por ordem.' } },
        { do: 'point', sel: '#console', ms: 3600,
          label: { en: 'Full log', pt: 'Log completo' },
          cap: { en: 'And a full log, so nothing happens in the dark. Errors are skipped, not fatal.', pt: 'E um log completo, nada acontece no escuro. Um erro é pulado, não derruba o robô.' } },
      ],
    },
    {
      id: 'alphatasker', kind: 'desktop', W: 1440, H: 860, zoom: 2,
      src: 'demos/alphatasker/index.html', init: 'demo.ritmo(3)', poster: 'assets/shots/alphatasker.webp',
      file: 'Alphatasker', caseUrl: 'alphatasker/',
      icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10M15 10v10"/>',
      name: 'Alphatasker',
      tag: { en: 'desktop · RPA bot', pt: 'desktop · robô RPA' },
      pitch: {
        en: 'A bot that opens dozens of work orders in a third-party web system in one run, from a spreadsheet-style grid.',
        pt: 'Um robô que abre dezenas de ordens de serviço num sistema web de terceiros de uma vez, a partir de uma grade estilo planilha.',
      },
      steps: [
        { do: 'point', sel: '#loteCard', ms: 2400,
          label: { en: 'The batch', pt: 'O lote' },
          cap: { en: 'Instead of filling a long web form dozens of times, the whole batch is planned here.', pt: 'Em vez de preencher um formulário longo dezenas de vezes, o lote inteiro é montado aqui.' } },
        { do: 'point', sel: '#abrirRows .row:first-child .ac-setor', focus: '#abrirRows', ms: 400,
          label: { en: 'Autocomplete', pt: 'Autocompletar' },
          cap: { en: 'Typing finds the right place among 500+ sectors instantly.', pt: 'Digitando, ele acha o local certo entre 500+ setores na hora.' } },
        { do: 'run', run: 'demo.digitarSetor("UTI", 0, 110)', ms: 900 },
        { do: 'point', sel: '.ac-pop.open', ms: 1800 },
        { do: 'run', run: 'demo.limpar(); demo.preencher(8)', ms: 600 },
        { do: 'point', sel: '#abrirRows', ms: 2800,
          label: { en: 'One row, one order', pt: 'Uma linha, uma OS' },
          cap: { en: 'Each row is one work order. Start times follow the rules for each order type.', pt: 'Cada linha é uma ordem de serviço. Os horários seguem a regra de cada tipo de OS.' } },
        { do: 'click', sel: '#dispatchBtn', ms: 1400,
          label: { en: 'Dispatch', pt: 'Despachar' },
          cap: { en: 'One click and the robot opens all of them in the web system, one after another.', pt: 'Um clique e o robô abre todas no sistema web, uma atrás da outra.' } },
        { do: 'point', sel: '#monitorOverlay .prog-card', ms: 3000,
          label: { en: 'Live monitor', pt: 'Monitor ao vivo' },
          cap: { en: 'A live monitor shows progress, what was opened and what is left.', pt: 'Um monitor ao vivo mostra o progresso, o que já abriu e o que falta.' } },
        { do: 'point', sel: '#monitorOverlay .mon-stats', ms: 2400 },
        { do: 'point', sel: '#monConsole', ms: 3600,
          label: { en: 'Recovers', pt: 'Se recupera' },
          cap: { en: 'If the web system refuses something, the robot logs it and recovers on its own.', pt: 'Se o sistema web recusa algo, o robô registra e se recupera sozinho.' } },
      ],
    },
    {
      id: 'void', kind: 'desktop', W: 1440, H: 900, zoom: 2,
      src: 'demos/void/index.html', poster: 'assets/shots/void.webp',
      file: 'Void', caseUrl: 'https://void-app.duckdns.org/', external: true,
      caseText: { en: 'Open Void', pt: 'Abrir o Void' },
      icon: '<path d="M4 12a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-1v-6h3M4 13h3v6H6a2 2 0 0 1-2-2v-5"/>',
      name: 'Void',
      tag: { en: 'web + desktop · real time', pt: 'web + desktop · tempo real' },
      pitch: {
        en: 'My own voice, video and chat platform for gaming groups: servers, calls, game streaming and clips that vanish in 24h.',
        pt: 'Minha própria plataforma de voz, vídeo e chat para grupos de jogo: servidores, chamadas, transmissão de jogo e clipes que somem em 24h.',
      },
      steps: [
        { do: 'point', sel: '#servers', focus: '#channels', ms: 2600,
          label: { en: 'Your servers', pt: 'Seus servidores' },
          cap: { en: 'Servers, text channels and voice rooms, showing who is in each call right now.', pt: 'Servidores, canais de texto e salas de voz mostrando quem está em cada chamada agora.' } },
        { do: 'point', sel: '#chat', ms: 2400,
          label: { en: 'Live chat', pt: 'Chat ao vivo' },
          cap: { en: 'Chat in real time: replies, reactions, GIFs and link previews.', pt: 'Chat em tempo real: respostas, reações, GIFs e prévia de links.' } },
        { do: 'type', sel: '#composer', text: 'bora uma ranked hoje?', ms: 300 },
        { do: 'click', sel: '#send', ms: 2600 },
        { do: 'point', sel: '#members', ms: 2200,
          label: { en: 'Who is playing', pt: 'Quem está jogando' },
          cap: { en: 'The member list shows who is online and which game each friend is playing.', pt: 'A lista mostra quem está online e o que cada amigo está jogando.' } },
        { do: 'click', sel: '#vc-join', ms: 900,
          label: { en: 'Voice call', pt: 'Chamada de voz' },
          cap: { en: 'One click to join the call. Whoever is talking lights up.', pt: 'Um clique e você entra na chamada. Quem está falando acende.' } },
        { do: 'point', sel: '#tiles', ms: 2600 },
        { do: 'click', sel: '#btn-share', ms: 600,
          label: { en: 'Stream your game', pt: 'Transmita seu jogo' },
          cap: { en: 'Share your screen or game live, on my own WebRTC server.', pt: 'Transmita a tela ou o jogo ao vivo, num servidor WebRTC próprio.' } },
        { do: 'point', sel: '#stream', ms: 4600 },
        { do: 'click', sel: '#btn-leave', ms: 700 },
        { do: 'click', sel: '#clips-open', ms: 900,
          label: { en: 'Clips for 24h', pt: 'Clipes de 24h' },
          cap: { en: 'Best plays become clips that disappear after 24 hours.', pt: 'As melhores jogadas viram clipes que somem depois de 24 horas.' } },
        { do: 'point', sel: '#clips', ms: 2200 },
        { do: 'click', sel: '#clip-1', ms: 600 },
        { do: 'point', sel: '#clip-modal', ms: 3400 },
        { do: 'click', sel: '#clip-close', ms: 600 },
      ],
    },
  ];

  var IC = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
    replay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    max: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
    min: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>',
    cursor: '<svg viewBox="0 0 24 24"><path d="M4 2.5 19.5 12l-6.6 1.6 3.9 7.2-2.9 1.5-3.8-7.3L4 19.6z"/></svg>',
  };
  var T = {
    watch: { en: 'Watch the tour', pt: 'Ver o tour' },
    live: { en: 'LIVE DEMO', pt: 'DEMO AO VIVO' },
    skip: { en: 'Skip', pt: 'Pular' },
    endT: { en: 'Your turn.', pt: 'Agora é com você.' },
    endP: { en: 'The demo is unlocked: click anything you like.', pt: 'A demo está liberada: clique onde quiser.' },
    explore: { en: 'Explore it myself', pt: 'Explorar sozinho' },
    again: { en: 'Watch again', pt: 'Ver de novo' },
    caseStudy: { en: 'Case study', pt: 'Estudo de caso' },
    pause: { en: 'Pause', pt: 'Pausar' }, resume: { en: 'Resume', pt: 'Continuar' },
    replay: { en: 'Restart tour', pt: 'Recomeçar o tour' },
    max: { en: 'Full screen', pt: 'Tela cheia' }, min: { en: 'Exit full screen', pt: 'Sair da tela cheia' },
    kicker: { en: 'Guided tour', pt: 'Tour guiado' },
  };

  var html = document.documentElement;
  var lang = function () { return html.getAttribute('data-lang') === 'pt' ? 'pt' : 'en'; };
  var tr = function (o) { return typeof o === 'string' ? o : (o[lang()] || o.en); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(tag, cls, inner) { var e = document.createElement(tag); if (cls) e.className = cls; if (inner != null) e.innerHTML = inner; return e; }

  // ---------- montagem: um bloco por projeto ----------
  var list = root.querySelector('.lab-list'), index = root.querySelector('.lab-index');
  var TPL =
    '<div class="lab-main">' +
      '<div class="lab-device">' +
        '<div class="lab-bar"><span class="lab-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="lab-title"></span>' +
        '<span class="lab-ctrl"><button type="button" data-act="pause"></button><button type="button" data-act="replay"></button><button type="button" data-act="max"></button></span></div>' +
        '<div class="lab-stage"></div>' +
      '</div>' +
      '<aside class="lab-side" aria-live="polite"><p class="lab-kicker"><span class="n"></span><span class="t"></span></p><h3></h3><p class="lab-pitch"></p><ol class="lab-steps"></ol>' +
      '<div class="lab-links"><a class="btn outline sm" href="#"></a></div></aside>' +
    '</div>';
  var instances = [];
  PROJECTS.forEach(function (p, i) {
    var a = el('a', 'lab-jump', '<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p.icon + '</svg></span><b></b>');
    a.href = '#demo-' + p.id; a.querySelector('b').textContent = p.name.replace('Alphatherm ', '');
    index.append(a);
    instances.push(mount(p, i));
  });

  function mount(cur, idx) {
  var block = el('article', 'lab-item' + (idx % 2 ? ' flip' : '') + (cur.kind === 'phone' ? ' is-phone' : ''));
  block.id = 'demo-' + cur.id;
  block.innerHTML = TPL;
  list.append(block);
  var q = function (s, c) { return (c || block).querySelector(s); };
  var main = q('.lab-main'), device = q('.lab-device'), stage = q('.lab-stage');
  var titleEl = q('.lab-title'), side = q('.lab-side');
  var btnPause = q('[data-act="pause"]'), btnReplay = q('[data-act="replay"]'), btnMax = q('[data-act="max"]');

  var tour = el('div', 'lab-tour');
  var spot = el('div', 'lab-spot'), cursor = el('div', 'lab-cursor', IC.cursor);
  var chip = el('div', 'lab-chip', '<i></i><span></span>');
  var mcap = el('div', 'lab-mcap');
  tour.append(spot, cursor, chip, mcap);
  var cover = el('div', 'lab-cover', '<button class="lab-play" type="button"><span>' + IC.play + '</span><b></b></button>');
  var end = el('div', 'lab-end', '<div><h3></h3><p></p><div class="row"><button class="go" type="button" data-e="explore"></button><button type="button" data-e="again"></button><a data-e="case"></a></div></div>');
  end.hidden = true; tour.hidden = true;
  stage.append(tour, cover, end);

  // ---------- estado ----------
  var frame = null, token = 0, paused = false, autoPaused = false, playing = false;
  var base = 1, cam = { s: 1, tx: 0, ty: 0 }, camTarget = null, chapters = [], chapterNow = -1, started = false, visible = false;
  var typeTok = 0;

  function sleep(ms, tk) {
    return new Promise(function (res) {
      var left = ms;
      (function tick() {
        if (tk !== token) return res(false);
        if (left <= 0) return res(true);
        if (!paused) left -= 50;
        setTimeout(tick, 50);
      })();
    });
  }

  // ---------- textos ----------
  function paintTexts() {
    q('.lab-kicker .n').textContent = String(idx + 1).padStart(2, '0');
    q('.lab-kicker .t').textContent = tr(cur.tag);
    q('h3', side).textContent = cur.name;
    q('.lab-pitch').textContent = tr(cur.pitch);
    var ol = q('.lab-steps');
    ol.innerHTML = '';
    chapters.forEach(function (c, i) {
      var li = el('li', i < chapterNow ? 'done' : (i === chapterNow ? 'now' : ''));
      var b = el('button', '', '<span class="lbl"></span><span class="cap"></span><span class="bar"></span>');
      b.type = 'button';
      b.querySelector('.lbl').textContent = tr(c.label);
      if (i === chapterNow) b.querySelector('.cap').textContent = tr(c.cap);
      b.addEventListener('click', function () { play(i); });
      li.append(b); ol.append(li);
    });
    var a = q('.lab-links a');
    var caseTxt = cur.caseText ? tr(cur.caseText) : tr(T.caseStudy);
    a.href = cur.caseUrl;
    if (cur.external) { a.target = '_blank'; a.rel = 'noopener'; } else { a.removeAttribute('target'); a.removeAttribute('rel'); }
    a.innerHTML = '<span>' + caseTxt + '</span> ' + (cur.external ? '↗' : '→');
    titleEl.innerHTML = '<b>' + cur.file + '</b> · ' + (lang() === 'pt' ? 'dados fictícios' : 'sample data');
    q('b', cover).textContent = tr(T.watch);
    q('h3', end).textContent = tr(T.endT);
    q('p', end).textContent = tr(T.endP);
    q('[data-e="explore"]', end).textContent = tr(T.explore);
    q('[data-e="again"]', end).textContent = tr(T.again);
    var ca = q('[data-e="case"]', end); ca.href = cur.caseUrl; ca.textContent = caseTxt + (cur.external ? ' ↗' : ' →');
    if (cur.external) { ca.target = '_blank'; ca.rel = 'noopener'; } else { ca.removeAttribute('target'); ca.removeAttribute('rel'); }
    btnPause.title = btnPause.ariaLabel = tr(paused ? T.resume : T.pause);
    btnReplay.title = btnReplay.ariaLabel = tr(T.replay);
    var isMax = main.classList.contains('is-max');
    btnMax.title = btnMax.ariaLabel = tr(isMax ? T.min : T.max);
    chipText();
  }
  function chipText() {
    q('span', chip).textContent = tr(T.live) + (chapterNow >= 0 ? ' · ' + String(chapterNow + 1).padStart(2, '0') + '/' + String(chapters.length).padStart(2, '0') : '');
  }
  new MutationObserver(paintTexts).observe(html, { attributes: true, attributeFilter: ['data-lang'] });

  // ---------- câmera ----------
  function stageSize() { return { w: stage.clientWidth, h: stage.clientHeight }; }
  function layout() {
    if (!cur || !frame) return;
    var isMax = main.classList.contains('is-max');
    if (cur.kind === 'phone') {
      var maxH = isMax ? innerHeight - 110 : Math.min(660, Math.max(460, innerHeight * 0.74));
      var s = Math.min(maxH / cur.H, (device.clientWidth - 24) / cur.W);
      stage.style.width = Math.round(cur.W * s) + 'px';
      stage.style.height = Math.round(cur.H * s) + 'px';
    } else {
      stage.style.width = '';
      var w = stage.clientWidth, h = w * cur.H / cur.W;
      if (w < 600 && !isMax) h = Math.max(h, Math.min(w * 0.82, 440));
      if (isMax) h = Math.min(h, innerHeight - 90);
      stage.style.height = Math.round(h) + 'px';
    }
    var z = stageSize();
    base = Math.min(z.w / cur.W, z.h / cur.H);
    frame.style.width = cur.W + 'px';
    frame.style.height = cur.H + 'px';
    setCam(camTarget, true);
  }
  function camFor(r) {
    var z = stageSize();
    if (!r) return { s: base, tx: (z.w - cur.W * base) / 2, ty: (z.h - cur.H * base) / 2 };
    var maxS = Math.max(base * (cur.zoom || 2), cur.kind === 'phone' ? 0 : Math.min(0.62, z.w / 560));
    var narrow = z.w < 600 && !main.classList.contains('is-max') ? 1 : 0;
    var s = Math.min(maxS, Math.max(base, Math.min(z.w * 0.84 / r.width, z.h * (narrow ? 0.58 : 0.72) / r.height)));
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var tx = cur.W * s <= z.w ? (z.w - cur.W * s) / 2 : Math.min(0, Math.max(z.w - cur.W * s, z.w / 2 - cx * s));
    var ty = cur.H * s <= z.h ? (z.h - cur.H * s) / 2 : Math.min(0, Math.max(z.h - cur.H * s, z.h * (narrow ? 0.38 : 0.5) - cy * s));
    return { s: s, tx: tx, ty: ty };
  }
  function setCam(r, instant) {
    camTarget = r || null;
    cam = camFor(camTarget);
    if (instant) stage.classList.add('instant');
    frame.style.transform = 'translate(' + cam.tx + 'px,' + cam.ty + 'px) scale(' + cam.s + ')';
    if (instant) { void frame.offsetWidth; stage.classList.remove('instant'); }
  }
  function toStage(r) { return { x: cam.tx + r.left * cam.s, y: cam.ty + r.top * cam.s, w: r.width * cam.s, h: r.height * cam.s }; }
  function rectOf(e) { var r = e.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; }

  // ---------- demo ----------
  function makeFrame() {
    if (frame) frame.remove();
    frame = document.createElement('iframe');
    frame.title = cur.name + ' demo';
    frame.setAttribute('loading', 'eager');
    stage.prepend(frame);
    layout();
  }
  function load(tk) {
    return new Promise(function (res) {
      frame.addEventListener('load', function () { setTimeout(function () { res(tk === token); }, 450); }, { once: true });
      frame.src = cur.src + '?t=' + Date.now();
    });
  }
  function scrollIntoDemo(e) {
    var win = frame.contentWindow, r = e.getBoundingClientRect();
    // rola o contêiner com rolagem mais próximo (sem mexer na página do portfólio)
    var p = e.parentElement;
    while (p && p !== frame.contentDocument.body) {
      var st = win.getComputedStyle(p);
      if (/(auto|scroll)/.test(st.overflowY) && p.scrollHeight > p.clientHeight + 4) {
        var pr = p.getBoundingClientRect();
        if (r.top < pr.top || r.bottom > pr.bottom) p.scrollTop += r.top - pr.top - Math.max(0, (pr.height - r.height) / 2);
        r = e.getBoundingClientRect();
        break;
      }
      p = p.parentElement;
    }
    if (r.top < 0 || r.bottom > win.innerHeight) win.scrollTo(0, Math.max(0, win.scrollY + r.top - Math.max(16, (win.innerHeight - r.height) / 2)));
  }
  function moveCursor(x, y) { cursor.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
  function ripple(x, y) { var d = el('span', 'lab-ripple'); d.style.left = x + 'px'; d.style.top = y + 'px'; tour.append(d); setTimeout(function () { d.remove(); }, 700); }
  function typeInto(win, e, text) {
    if (win.demo && typeof win.demo.type === 'function' && e.id) { win.demo.type('#' + e.id, text); return; }
    var i = 0; e.value = '';
    (function k() { if (i > text.length) return; e.value = text.slice(0, i++); e.dispatchEvent(new win.Event('input', { bubbles: true })); setTimeout(k, 75); })();
  }

  async function runStep(st, tk, fast) {
    var win = frame.contentWindow, doc = frame.contentDocument;
    if (!doc) return true;
    if (st.do === 'run') {
      try { win.eval(st.run); } catch (err) { /* passo opcional */ }
      return fast ? sleep(60, tk) : sleep(st.ms || 300, tk);
    }
    try { doc.documentElement.style.scrollBehavior = 'auto'; } catch (e) { /* */ }
    var t = doc.querySelector(st.sel);
    if (!t) return true;
    if (fast) {
      if (st.do === 'click') t.click();
      if (st.do === 'type') { t.value = st.text; t.dispatchEvent(new win.Event('input', { bubbles: true })); }
      return sleep(st.do === 'point' ? 0 : 160, tk);
    }
    scrollIntoDemo(t);
    if (!await sleep(180, tk)) return false;
    var f = (st.focus && doc.querySelector(st.focus)) || t;
    setCam(st.wide ? null : rectOf(f));
    spot.classList.remove('on');
    if (!await sleep(880, tk)) return false;
    var b = toStage(rectOf(t)), pad = 6;
    spot.style.transform = 'translate(' + (b.x - pad) + 'px,' + (b.y - pad) + 'px)';
    spot.style.width = (b.w + pad * 2) + 'px';
    spot.style.height = (b.h + pad * 2) + 'px';
    spot.classList.add('on');
    var act = st.do === 'click' || st.do === 'type';
    var px = act ? b.x + b.w / 2 : b.x + Math.min(b.w * 0.78, b.w - 18);
    var py = act ? b.y + b.h / 2 : b.y + Math.min(b.h * 0.35, 56);
    moveCursor(px, py);
    if (!await sleep(720, tk)) return false;
    if (act) {
      cursor.classList.add('press'); ripple(px + 4, py + 3);
      if (!await sleep(150, tk)) return false;
      cursor.classList.remove('press');
      if (st.do === 'click') { try { t.click(); } catch (err) { /* segue */ } }
      else { t.focus && t.focus(); typeInto(win, t, st.text); if (!await sleep(st.text.length * 80 + 250, tk)) return false; }
    }
    return sleep(st.ms || 2400, tk);
  }

  // ---------- capítulos ----------
  function buildChapters() {
    chapters = [];
    cur.steps.forEach(function (s, i) {
      if (s.label) chapters.push({ label: s.label, cap: s.cap, start: i, end: cur.steps.length });
      if (chapters.length > 1) chapters[chapters.length - 2].end = chapters[chapters.length - 1].start;
    });
  }
  function chapterTime(c) {
    var ms = 0;
    for (var i = c.start; i < c.end; i++) {
      var s = cur.steps[i];
      ms += (s.ms || 300) + (s.do === 'run' ? 0 : 1930) + (s.do === 'type' ? s.text.length * 80 + 250 : 0);
    }
    return ms;
  }
  function setChapter(i) {
    chapterNow = i;
    var lis = q('.lab-steps').children;
    Array.prototype.forEach.call(lis, function (li, k) {
      li.className = k < i ? 'done' : (k === i ? 'now' : '');
      var bar = li.querySelector('.bar');
      bar.style.transition = 'none'; bar.style.width = '0';
      li.querySelector('.cap').textContent = '';
    });
    chipText();
    mcap.textContent = '';
    if (i < 0 || !lis[i]) return;
    var li = lis[i], bar = li.querySelector('.bar'), capEl = li.querySelector('.cap');
    void bar.offsetWidth;
    bar.style.transition = 'width ' + chapterTime(chapters[i]) + 'ms linear';
    bar.style.width = paused ? '0' : '100%';
    var text = tr(chapters[i].cap), n = 0, my = ++typeTok;
    (function typing() {
      if (my !== typeTok) return;
      if (paused) { setTimeout(typing, 120); return; }
      capEl.innerHTML = '';
      capEl.textContent = text.slice(0, n);
      mcap.textContent = text.slice(0, n);
      if (n < text.length) { capEl.append(el('span', 'caret')); n += 2; setTimeout(typing, reduce ? 0 : 22); }
    })();
    var box = q('.lab-steps');
    if (box.scrollHeight > box.clientHeight) li.scrollIntoView({ block: 'nearest' });
  }

  // ---------- tocar ----------
  async function play(ci) {
    ci = ci || 0;
    instances.forEach(function (o, k) { if (k !== idx && o) o.pause(); });
    var tk = ++token;
    started = true; paused = false; autoPaused = false; playing = true;
    setPauseBtn();
    end.hidden = true; cover.hidden = true; tour.hidden = false;
    spot.classList.remove('on');
    var z = stageSize(); moveCursor(z.w * 0.62, z.h * 0.66);
    setChapter(-1);
    if (!await load(tk)) return;
    if (cur.init) { try { frame.contentWindow.eval(cur.init); } catch (e) { /* */ } }
    var startAt = chapters[ci] ? chapters[ci].start : 0;
    for (var i = 0; i < startAt; i++) { if (!await runStep(cur.steps[i], tk, true)) return; }
    setCam(null, true);
    for (var j = startAt; j < cur.steps.length; j++) {
      if (tk !== token) return;
      var c = chapters.findIndex(function (x) { return x.start === j; });
      if (c >= 0) setChapter(c);
      if (!await runStep(cur.steps[j], tk, false)) return;
    }
    finish();
  }
  function finish() {
    token++; playing = false; paused = false; setPauseBtn();
    typeTok++;
    setChapter(chapters.length);
    spot.classList.remove('on');
    tour.hidden = true;
    setCam(null);
    end.hidden = false;
  }
  function explore() {
    end.hidden = true; tour.hidden = true;
    setCam(null);
  }
  function setPauseBtn() {
    btnPause.innerHTML = paused || !playing ? IC.play : IC.pause;
    btnPause.title = btnPause.ariaLabel = tr(paused ? T.resume : T.pause);
    main.classList.toggle('paused', paused);
    var bar = q('.lab-steps li.now .bar');
    if (bar) {
      // congela/retoma a barra do capítulo
      var w = getComputedStyle(bar).width;
      if (paused) { bar.style.transition = 'none'; bar.style.width = w; }
      else if (chapterNow >= 0 && chapters[chapterNow]) {
        var full = bar.parentElement.clientWidth || 1, done = parseFloat(w) / full;
        bar.style.transition = 'width ' + Math.round(chapterTime(chapters[chapterNow]) * (1 - done)) + 'ms linear';
        bar.style.width = '100%';
      }
    }
  }

  function init() {
    device.classList.toggle('phone', cur.kind === 'phone');
    buildChapters(); chapterNow = -1;
    camTarget = null;
    paintTexts();
    makeFrame();
    tour.hidden = true; end.hidden = true;
    setPauseBtn();
    cover.hidden = false;
    cover.style.backgroundImage = 'radial-gradient(60% 70% at 50% 45%, rgba(139,92,246,.25), rgba(8,10,20,.72)), url(' + cur.poster + ')';
  }

  // ---------- controles ----------
  btnPause.addEventListener('click', function () {
    if (!playing) { play(0); return; }
    paused = !paused; autoPaused = false; setPauseBtn();
  });
  btnReplay.addEventListener('click', function () { play(0); });
  function setMax(on) {
    main.classList.toggle('is-max', on);
    document.body.classList.toggle('lab-lock', on);
    btnMax.innerHTML = on ? IC.min : IC.max;
    btnMax.title = btnMax.ariaLabel = tr(on ? T.min : T.max);
    requestAnimationFrame(layout);
  }
  btnMax.addEventListener('click', function () { setMax(!main.classList.contains('is-max')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && main.classList.contains('is-max')) setMax(false); });
  q('.lab-play', cover).addEventListener('click', function () { play(0); });
  q('[data-e="explore"]', end).addEventListener('click', explore);
  q('[data-e="again"]', end).addEventListener('click', function () { play(0); });

  if ('ResizeObserver' in window) new ResizeObserver(function () { layout(); }).observe(device);
  addEventListener('resize', layout);

  // começa sozinho quando a seção aparece; pausa quando sai da tela
  btnPause.innerHTML = IC.play; btnReplay.innerHTML = IC.replay; btnMax.innerHTML = IC.max;
  init();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        visible = e.isIntersecting;
        if (visible && !started && !reduce) play(0);
        if (!visible && playing && !paused) { paused = true; autoPaused = true; setPauseBtn(); }
        if (visible && autoPaused) { paused = false; autoPaused = false; setPauseBtn(); }
      });
    }, { threshold: 0.45 }).observe(stage);
  }
  return { pause: function () { if (playing && !paused) { paused = true; autoPaused = false; setPauseBtn(); } } };
  }
})();
