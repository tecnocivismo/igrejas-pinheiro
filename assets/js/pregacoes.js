/* Pregações da ficha: abre a mensagem indicada no endereço (#slug)
   e copia o link de cada uma. Sem dependências e sem armazenamento. */
(function () {
  "use strict";

  function abrirDoHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var el = document.getElementById(id);
    if (el && el.tagName === "DETAILS") {
      el.open = true;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  window.addEventListener("hashchange", abrirDoHash);
  abrirDoHash();

  document.querySelectorAll(".copiar").forEach(function (botao) {
    botao.addEventListener("click", function () {
      var url = botao.getAttribute("data-copy");
      var original = botao.textContent;
      function confirmado() {
        botao.textContent = "Link copiado";
        setTimeout(function () { botao.textContent = original; }, 2000);
      }
      function manual() { window.prompt("Copie o link desta mensagem:", url); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(confirmado, manual);
      } else {
        manual();
      }
    });
  });
})();
