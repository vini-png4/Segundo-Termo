const fs = require('fs');

const ARQUIVO = 'produtos.json';

function carregarProdutos() {
  if (!fs.existsSync(ARQUIVO)) return [];
  return JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));
}

function salvarProdutos(produtos) {
  fs.writeFileSync(ARQUIVO, JSON.stringify(produtos, null, 2), 'utf-8');
}

function buscarIndice(produtos, id) {
  return produtos.findIndex((p) => p.id === id);
}

function cadastrarProduto(produtos, novoProduto) {
  if (buscarIndice(produtos, novoProduto.id) !== -1) return;
  produtos.push(novoProduto);
  salvarProdutos(produtos);
}

function listarProdutos(produtos) {
  const lista = produtos
    .map((p) => `${p.id} - ${p.nome}: ${p.quantidade} x R$ ${p.preco.toFixed(2)}`)
    .join('\n');
  console.log(lista || 'Nenhum produto.');
}

function atualizarProduto(produtos, id, novosDados) {
  const indice = buscarIndice(produtos, id);
  if (indice === -1) return;
  produtos[indice] = { ...produtos[indice], ...novosDados };
  salvarProdutos(produtos);
}

function excluirProduto(produtos, id) {
  const indice = buscarIndice(produtos, id);
  if (indice === -1) return;
  produtos.splice(indice, 1);
  salvarProdutos(produtos);
}

const produtos = carregarProdutos();

cadastrarProduto(produtos, { id: 1, nome: 'Mouse', quantidade: 10, preco: 89.90 });
cadastrarProduto(produtos, { id: 2, nome: 'Teclado', quantidade: 5, preco: 150.00 });
listarProdutos(produtos);

atualizarProduto(produtos, 1, { quantidade: 8, preco: 85.00 });
excluirProduto(produtos, 2);

console.log('--- Apos alteracoes ---');
listarProdutos(produtos);
