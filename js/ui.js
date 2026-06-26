
function renderizarTabela(produtos) {
  const corpoTabela = document.getElementById("tabela-produtos-body");
  const estadoVazio = document.getElementById("empty-state");

  corpoTabela.innerHTML = "";

  if (produtos.length === 0) {
    estadoVazio.hidden = false;
    return;
  }

  estadoVazio.hidden = true;

  produtos.forEach((produto) => {
    const linha = criarLinhaProduto(produto);
    corpoTabela.appendChild(linha);
  });
}

function criarLinhaProduto(produto) {
  const linha = document.createElement("tr");
  const stockBaixo = estaComStockBaixo(produto);

  if (stockBaixo) {
    linha.classList.add("row-low-stock");
  }

  linha.innerHTML = `
    <td>${escaparHtml(produto.nome)}</td>
    <td>${escaparHtml(produto.categoria)}</td>
    <td>${produto.quantidade}</td>
    <td>${criarBadgeEstado(stockBaixo)}</td>
    <td>
      <div class="row-actions">
        <button class="icon-btn" data-action="movimento" data-id="${produto.id}" title="Registar movimento">
          <i class="fa-solid fa-arrows-up-down"></i>
        </button>
        <button class="icon-btn" data-action="editar" data-id="${produto.id}" title="Editar">
          <i class="fa-solid fa-pen"></i>
        </button>
        <button class="icon-btn icon-btn-danger" data-action="remover" data-id="${produto.id}" title="Remover">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    </td>
  `;

  return linha;
}

function criarBadgeEstado(stockBaixo) {
  if (stockBaixo) {
    return `
      <span class="badge badge-low">
        <i class="fa-solid fa-triangle-exclamation"></i> Stock Baixo
      </span>
    `;
  }

  return `<span class="badge badge-ok"><i class="fa-solid fa-check"></i> OK</span>`;
}

function renderizarEstatisticas() {
  const stats = calcularEstatisticas();

  document.getElementById("stat-total").textContent = stats.totalProdutos;
  document.getElementById("stat-unidades").textContent = stats.totalUnidades;
  document.getElementById("stat-baixo").textContent = stats.totalStockBaixo;
  document.getElementById("stat-categorias").textContent = stats.totalCategorias;
}

function renderizarOpcoesCategoria() {
  const categorias = obterCategoriasUnicas();

  const select = document.getElementById("select-categoria-filtro");
  const datalist = document.getElementById("lista-categorias-existentes");

  const valorSelecionadoAtual = select.value;

  select.innerHTML = `<option value="">Todas as categorias</option>`;
  datalist.innerHTML = "";

  categorias.forEach((categoria) => {
    select.innerHTML += `<option value="${escaparHtml(categoria)}">${escaparHtml(categoria)}</option>`;
    datalist.innerHTML += `<option value="${escaparHtml(categoria)}"></option>`;
  });

  select.value = valorSelecionadoAtual;
}


function renderizarTudo(produtosFiltrados) {
  const produtos = produtosFiltrados ?? obterProdutos();
  renderizarTabela(produtos);
  renderizarEstatisticas();
  renderizarOpcoesCategoria();
}

function escaparHtml(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}