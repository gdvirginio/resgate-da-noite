/* ==========================================================================
   ARTIGO PUBLICADO — Cópia da Citação ABNT
   ========================================================================== */

(function () {
  var temporizadorReset = null;

  function copiarViaTextareaFallback(texto) {
    var area = document.createElement("textarea");
    area.value = texto;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-9999px";
    area.style.left = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();

    var sucesso = false;
    try {
      sucesso = document.execCommand("copy");
    } catch (erro) {
      sucesso = false;
    }

    document.body.removeChild(area);
    return sucesso;
  }

  function atualizarFeedback(botao, statusEl, textoOriginal, copiado) {
    if (temporizadorReset) {
      clearTimeout(temporizadorReset);
      temporizadorReset = null;
    }

    if (copiado) {
      botao.textContent = "Citação copiada ✓";
      botao.classList.add("copiado");
      if (statusEl) {
        statusEl.textContent = "Citação ABNT copiada";
      }
    } else {
      if (statusEl) {
        statusEl.textContent = "Selecione o texto acima para copiar";
      }
    }

    temporizadorReset = setTimeout(function () {
      botao.textContent = textoOriginal;
      botao.classList.remove("copiado");
      if (statusEl) {
        statusEl.textContent = "";
      }
      temporizadorReset = null;
    }, 2400);
  }

  function copiarCitacaoABNT() {
    var botao = document.getElementById("btnCopiarCitacao");
    var textoEl = document.getElementById("textoCitacaoABNT");
    var statusEl = document.getElementById("statusCopiaCitacao");
    if (!botao || !textoEl) return;

    var textoOriginal = botao.getAttribute("data-label-padrao") || "Copiar citação";
    var textoLimpo = (textoEl.textContent || "").trim().replace(/\s+/g, " ");
    if (!textoLimpo) return;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(textoLimpo)
        .then(function () {
          atualizarFeedback(botao, statusEl, textoOriginal, true);
        })
        .catch(function () {
          var fallbackOk = copiarViaTextareaFallback(textoLimpo);
          atualizarFeedback(botao, statusEl, textoOriginal, fallbackOk);
        });
      return;
    }

    var fallbackOk = copiarViaTextareaFallback(textoLimpo);
    atualizarFeedback(botao, statusEl, textoOriginal, fallbackOk);
  }

  function iniciarPublicacao() {
    var botao = document.getElementById("btnCopiarCitacao");
    if (!botao) return;
    botao.setAttribute("data-label-padrao", botao.textContent.trim() || "Copiar citação");
    botao.addEventListener("click", copiarCitacaoABNT);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarPublicacao);
  } else {
    iniciarPublicacao();
  }
})();
