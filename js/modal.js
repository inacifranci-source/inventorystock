
function abrirModal(idModal) {
  document.getElementById(idModal).hidden = false;
}

function fecharModal(idModal) {
  document.getElementById(idModal).hidden = true;
}

function abrirModalNovoProduto() {
  document.getElementById("modal-produto-titulo").textContent = "Novo Produto";
  document.getElementById("form-produto").reset();
  document.getElementById("produto-id").value = "";

  abrirModal("modal-produto");
}


function abrirModalEditarProduto(produto) {
  document.getElementById("modal-produto-titulo").textContent = "Editar Produto";

  document.getElementById("produto-id").value = produto.id;
  document.getElementById("produto-nome").value = produto.nome;
  document.getElementById("produto-categoria").value = produto.categoria;
  document.getElementById("produto-quantidade").value = produto.quantidade;

  abrirModal("modal-produto");
}


function abrirModalMovimento(produto) {
  document.getElementById("form-movimento").reset();
  document.getElementById("movimento-produto-id").value = produto.id;
  document.getElementById("movimento-produto-nome").textContent = produto.nome;

  // Reinicia sempre o toggle para "entrada" por defeito.
  definirTipoMovimento("entrada");

  abrirModal("modal-movimento");
}

/**
 * Alterna visualmente entre "Entrada" e "Saída" no toggle,
 * e guarda o tipo escolhido no input escondido.
 */
function definirTipoMovimento(tipo) {
  document.getElementById("movimento-tipo").value = tipo;

  document.querySelectorAll(".toggle-btn").forEach((botao) => {
    botao.classList.toggle("active", botao.dataset.tipo === tipo);
  });
}

function abrirModalConfirmarRemocao(produto) {
  document.getElementById("remocao-produto-nome").textContent = produto.nome;
  document.getElementById("btn-confirmar-remocao").dataset.id = produto.id;

  abrirModal("modal-confirmar-remocao");
}