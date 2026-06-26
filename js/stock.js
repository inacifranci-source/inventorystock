
const LIMITE_STOCK_BAIXO = 5;

function registarMovimentoStock(id, tipo, quantidadeMovimento) {
  const produtos = obterProdutos();
  const indice = produtos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return null;
  }

  const qtd = Number(quantidadeMovimento);
  const produto = produtos[indice];

  if (tipo === "entrada") {
    produto.quantidade += qtd;
  } else if (tipo === "saida") {

    produto.quantidade = Math.max(0, produto.quantidade - qtd);
  }

  guardarProdutos(produtos);

  return produto;
}

 
function estaComStockBaixo(produto) {
  return produto.quantidade < LIMITE_STOCK_BAIXO;
}


function calcularEstatisticas() {
  const produtos = obterProdutos();

  const totalProdutos = produtos.length;

  const totalUnidades = produtos.reduce((soma, p) => soma + p.quantidade, 0);

  const totalStockBaixo = produtos.filter(estaComStockBaixo).length;

  const totalCategorias = obterCategoriasUnicas().length;

  return { totalProdutos, totalUnidades, totalStockBaixo, totalCategorias };
}