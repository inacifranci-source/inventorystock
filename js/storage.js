
const STORAGE_KEY = "stockctrl_produtos";

function obterProdutos() {
  const dados = localStorage.getItem(STORAGE_KEY);

  
  if (!dados) {
    return [];
  }

  return JSON.parse(dados);
}

function guardarProdutos(produtos) {
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
}