
function filtrarProdutos(termoPesquisa, categoriaSelecionada) {
  const produtos = obterProdutos();
  const termo = termoPesquisa.trim().toLowerCase();

  return produtos.filter((produto) => {
    const correspondeTexto =
      termo === "" ||
      produto.nome.toLowerCase().includes(termo) ||
      produto.categoria.toLowerCase().includes(termo);

    const correspondeCategoria =
      categoriaSelecionada === "" || produto.categoria === categoriaSelecionada;

    return correspondeTexto && correspondeCategoria;
  });
}


function aplicarFiltrosNaTela() {
  const termoPesquisa = document.getElementById("input-pesquisa").value;
  const categoriaSelecionada = document.getElementById("select-categoria-filtro").value;

  const resultado = filtrarProdutos(termoPesquisa, categoriaSelecionada);

  renderizarTabela(resultado);
}