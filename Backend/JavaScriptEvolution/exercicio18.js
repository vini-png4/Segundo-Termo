const fs = require('fs');

const dadosBrutos = fs.readFileSync('produtos.json', 'utf-8');
const produtos = JSON.parse(dadosBrutos);

const lista = produtos
  .map((p) => `${p.nome}: ${p.quantidade} x R$ ${p.preco.toFixed(2)} = R$ ${(p.quantidade * p.preco).toFixed(2)}`)
  .join('\n');

console.log(lista);

const totalUnidades = produtos.reduce((soma, p) => soma + p.quantidade, 0);
const valorTotal = produtos.reduce((soma, p) => soma + p.quantidade * p.preco, 0);

console.log(`Total de registros: ${produtos.length}`);
console.log(`Total: ${totalUnidades} unidades | R$ ${valorTotal.toFixed(2)}`);

function pesquisarPorId(id) {
  const produto = produtos.find((p) => p.id === id);
  console.log(produto ? produto : 'Produto nao encontrado.');
}

pesquisarPorId(1);
