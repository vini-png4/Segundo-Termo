const prompt = require("prompt-sync")();

const produto = {
  id: 1,
  nome: prompt("Nome: "),
  preco: Number(prompt("Preco: ")),
  quantidade: parseInt(prompt("Quantidade: "))
};

const valorEstoque = produto.preco * produto.quantidade;
console.log(produto);
console.log(`Valor em estoque: R$ ${valorEstoque.toFixed(2)}`);
