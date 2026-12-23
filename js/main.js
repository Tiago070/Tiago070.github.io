// Portfólio Tiago Cardoso Ferreira
(function () {
  var reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Menu no celular
  var botao = document.querySelector(".menu-botao");
  var menu = document.querySelector(".nav ul");
  if (botao && menu) {
    botao.addEventListener("click", function () {
      var aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("aberto");
        botao.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Elementos que aparecem ao rolar
  var itens = document.querySelectorAll(".revelar");
  if (reduzir || !("IntersectionObserver" in window)) {
    itens.forEach(function (el) { el.classList.add("visivel"); });
  } else {
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { obs.observe(el); });
  }

  // Janela 360: gira devagar sozinha e pode ser arrastada ou movida pelas setas
  var janela = document.querySelector(".janela360");
  if (janela) {
    var pos = 0, arrastando = false, inicioX = 0, inicioPos = 0, ultimo = null;
    function aplicar() { janela.style.backgroundPositionX = pos + "px"; }
    function girar(t) {
      if (ultimo !== null && !arrastando) { pos -= (t - ultimo) * 0.02; aplicar(); }
      ultimo = t;
      requestAnimationFrame(girar);
    }
    if (!reduzir) requestAnimationFrame(girar);
    janela.addEventListener("pointerdown", function (e) {
      arrastando = true; inicioX = e.clientX; inicioPos = pos;
      janela.classList.add("arrastando");
      janela.setPointerCapture(e.pointerId);
    });
    janela.addEventListener("pointermove", function (e) {
      if (!arrastando) return;
      pos = inicioPos + (e.clientX - inicioX); aplicar();
    });
    function soltar() { arrastando = false; janela.classList.remove("arrastando"); }
    janela.addEventListener("pointerup", soltar);
    janela.addEventListener("pointercancel", soltar);
    janela.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { pos += 60; aplicar(); e.preventDefault(); }
      if (e.key === "ArrowRight") { pos -= 60; aplicar(); e.preventDefault(); }
    });
  }

  // Índice do estudo de caso acompanha a seção visível
  var links = document.querySelectorAll(".indice a");
  if (links.length && "IntersectionObserver" in window) {
    var mapa = {};
    links.forEach(function (a) { mapa[a.getAttribute("href").slice(1)] = a; });
    var obsIndice = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (en.isIntersecting && mapa[en.target.id]) {
          links.forEach(function (a) { a.classList.remove("ativo"); });
          mapa[en.target.id].classList.add("ativo");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(mapa).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) obsIndice.observe(s);
    });
  }

})();
