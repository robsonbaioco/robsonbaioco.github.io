// Troca de tema, barra do topo que acompanha a seção e números que contam até o valor.
(function () {
  var raiz = document.documentElement;
  var botao = document.querySelector('.tema');
  if (botao) botao.addEventListener('click', function () {
    var atual = raiz.dataset.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var novo = atual === 'dark' ? 'light' : 'dark';
    raiz.dataset.theme = novo;
    try { localStorage.setItem('tema', novo); } catch (e) {}
  });
})();
  (function () {
    var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Barra do topo: a requisição acompanha a seção visível
    var url = document.querySelector('.barra .url');
    var secoes = [].slice.call(document.querySelectorAll('[data-ep]'));
    if ('IntersectionObserver' in window && url) {
      var vis = new Map();
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { vis.set(e.target, e.isIntersecting ? e.intersectionRect.top : null); });
        var atual = null;
        secoes.forEach(function (s) { if (vis.get(s) != null && atual === null) atual = s; });
        var ep = atual ? atual.dataset.ep : '/robson';
        if (url.textContent !== ep) { url.textContent = ep; url.classList.remove('troca'); void url.offsetWidth; url.classList.add('troca'); }
      }, { rootMargin: '-45% 0px -50% 0px' });
      secoes.forEach(function (s) { io.observe(s); });
    }
    // Números contando de 0 até o valor
    var nums = [].slice.call(document.querySelectorAll('[data-ate]'));
    if (calmo || !('IntersectionObserver' in window)) return;
    nums.forEach(function (el) { el.dataset.final = el.textContent; el.textContent = el.dataset.zero || '0'; });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io2.unobserve(e.target);
        var el = e.target, alvo = parseFloat(el.dataset.ate), casas = +(el.dataset.casas || 0), suf = el.dataset.suf || '', t0 = null;
        if (el.dataset.ate === 'fim') { el.textContent = el.dataset.final; el.classList.add('pulo'); return; }
        function passo(t) {
          if (!t0) t0 = t;
          var p = Math.min((t - t0) / 1200, 1), v = alvo * (1 - Math.pow(1 - p, 3));
          el.textContent = p < 1 ? v.toFixed(casas).replace('.', el.dataset.dec || '.') + suf : el.dataset.final;
          if (p < 1) requestAnimationFrame(passo);
        }
        requestAnimationFrame(passo);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (el) { io2.observe(el); });
  })();
