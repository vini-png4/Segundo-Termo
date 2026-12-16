const readline = require('readline-sync');

const produto = readline.question("Nome do produto: ");
const preco = readline.questionFloat("Preco unitario: R$ ");
const quantidade = readline.questionInt("Quantidade: ");

const total = preco * quantidade;

console.log(`${produto} | R$ ${preco.toFixed(2)} | Quantidade: ${quantidade}`);
console.log(`Total: R$ ${total.toFixed(2)}`);