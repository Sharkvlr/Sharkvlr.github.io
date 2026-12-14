(function(){
  function setLang(l){
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
    document.querySelectorAll('.lang button').forEach(function(b){ b.classList.toggle('on', b.dataset.lang === l); });
    try{ localStorage.setItem('lang', l); }catch(e){}
  }
  document.querySelectorAll('.lang button').forEach(function(b){
    b.addEventListener('click', function(){ setLang(b.dataset.lang); });
  });
  setLang(document.documentElement.getAttribute('data-lang') || 'en');

  document.querySelectorAll('.theme').forEach(function(b){
    b.addEventListener('click', function(){
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try{ localStorage.setItem('theme', next); }catch(e){}
    });
  });

  var els = document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.12});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }

  document.querySelectorAll('[data-count]').forEach(function(el){
    var end = parseFloat(el.dataset.count), fmt = el.dataset.fmt || '', done = false;
    function run(){
      if(done) return; done = true;
      var t0 = performance.now(), dur = 1300;
      (function step(t){
        var p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = v.toLocaleString('en-US') + fmt;
        if(p < 1) requestAnimationFrame(step);
      })(t0);
    }
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es, o){ es.forEach(function(e){ if(e.isIntersecting){ run(); o.disconnect(); } }); }, {threshold:.5}).observe(el);
    } else run();
  });
  // destaca o item do menu da seção visível
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  if(links.length && 'IntersectionObserver' in window){
    var so = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){
        links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); });
      }});
    }, {rootMargin:'-45% 0px -50% 0px'});
    links.forEach(function(a){ var t = document.querySelector(a.getAttribute('href')); if(t) so.observe(t); });
  }
  // luz que segue o mouse (só em mouse de verdade, sem 'reduzir movimento')
  if(matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    var light = document.createElement('div'); light.className = 'cursor-light'; light.setAttribute('aria-hidden','true');
    document.body.prepend(light);
    var px = 0, py = 0, raf = 0;
    document.addEventListener('pointermove', function(e){
      if(e.pointerType !== 'mouse') return;
      px = e.clientX; py = e.clientY; document.body.classList.add('lit');
      if(!raf) raf = requestAnimationFrame(function(){ raf = 0; light.style.transform = 'translate(' + px + 'px,' + py + 'px)'; });
    }, {passive:true});
    document.documentElement.addEventListener('mouseleave', function(){ document.body.classList.remove('lit'); });
    document.querySelectorAll('.pcard,.dom,.stat-card,.ccard,.cinfo a,.card,.next,.tile').forEach(function(el){
      el.classList.add('glow');
      el.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      }, {passive:true});
    });
  }
})();
