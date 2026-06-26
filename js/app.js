document.addEventListener("DOMContentLoaded", inicializarApp);

function inicializarApp() {
  renderizarTudo();
  registarEventListeners();
}

function registarEventListeners() {
  document.getElementById("btn-novo-produto").addEventListener("click", () => {
    abrirModalNovoProduto();
  });

 
  document.querySelectorAll("[data-close-modal]").forEach((botao) => {
    botao.addEventListener("click", () => {
      fecharModal(botao.dataset.closeModal);
    });
  });


  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (evento) => {
      if (evento.target === overlay) {
        overlay.hidden = true;
      }
    });
  });

  document.getElementById("form-produto").addEventListener("submit", (evento) => {
    evento.preventDefault(); 

    const id = document.getElementById("produto-id").value;
    const dadosProduto = {
      nome: document.getElementById("produto-nome").value,
      categoria: document.getElementById("produto-categoria").value,
      quantidade: document.getElementById("produto-quantidade").value
    };

    if (id) {
      editarProduto(id, dadosProduto);
    } else {
      criarProduto(dadosProduto);
    }

    fecharModal("modal-produto");
    renderizarTudo();
  });


  document.querySelectorAll(".toggle-btn").forEach((botao) => {
    botao.addEventListener("click", () => {
      definirTipoMovimento(botao.dataset.tipo);
    });
  });

 
  document.getElementById("form-movimento").addEventListener("submit", (evento) => {
    evento.preventDefault();

    const id = document.getElementById("movimento-produto-id").value;
    const tipo = document.getElementById("movimento-tipo").value;
    const quantidade = document.getElementById("movimento-quantidade").value;

    registarMovimentoStock(id, tipo, quantidade);

    fecharModal("modal-movimento");
    renderizarTudo();
  });


  document.getElementById("tabela-produtos-body").addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-action]");
    if (!botao) return;

    const id = botao.dataset.id;
    const produto = obterProdutoPorId(id);
    if (!produto) return;

    const acao = botao.dataset.action;

    if (acao === "editar") {
      abrirModalEditarProduto(produto);
    } else if (acao === "movimento") {
      abrirModalMovimento(produto);
    } else if (acao === "remover") {
      abrirModalConfirmarRemocao(produto);
    }
  });

  document.getElementById("btn-confirmar-remocao").addEventListener("click", (evento) => {
    const id = evento.target.dataset.id;
    removerProduto(id);

    fecharModal("modal-confirmar-remocao");
    renderizarTudo();
  });

 
  document.getElementById("input-pesquisa").addEventListener("input", aplicarFiltrosNaTela);


  document.getElementById("select-categoria-filtro").addEventListener("change", aplicarFiltrosNaTela);
}