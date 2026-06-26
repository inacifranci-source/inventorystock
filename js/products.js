
function gerarIdUnico() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function criarProduto({ nome, categoria, quantidade }) {
  const produtos = obterProdutos();

  const novoProduto = {
    id: gerarIdUnico(),
    nome: nome.trim(),
    categoria: categoria.trim(),
    quantidade: Number(quantidade),
    criadoEm: new Date().toISOString()
  };

  produtos.push(novoProduto);
  guardarProdutos(produtos);

  return novoProduto;
}

function editarProduto(id, { nome, categoria, quantidade }) {
  const produtos = obterProdutos();

  const indice = produtos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return null;
  }

  produtos[indice] = {
    ...produtos[indice], 
    nome: nome.trim(),
    categoria: categoria.trim(),
    quantidade: Number(quantidade)
  };

  guardarProdutos(produtos);

  return produtos[indice];
}


function removerProduto(id) {
  const produtos = obterProdutos();

  const produtosRestantes = produtos.filter((p) => p.id !== id);

  guardarProdutos(produtosRestantes);
}

function obterProdutoPorId(id) {
  const produtos = obterProdutos();
  return produtos.find((p) => p.id === id);
}


function obterCategoriasUnicas() {
  const produtos = obterProdutos();
  const categorias = produtos.map((p) => p.categoria);

  
  return [...new Set(categorias)].sort();
}