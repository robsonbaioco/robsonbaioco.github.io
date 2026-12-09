// Troca entre tema claro e escuro, lembrando a escolha neste navegador.
(function () {
  var raiz = document.documentElement;
  var botao = document.querySelector('.tema');
  if (!botao) return;
  botao.addEventListener('click', function () {
    var atual = raiz.dataset.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var novo = atual === 'dark' ? 'light' : 'dark';
    raiz.dataset.theme = novo;
    try { localStorage.setItem('tema', novo); } catch (e) {}
  });
})();
