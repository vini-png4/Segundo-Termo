const readline = require('readline-sync');

const valorCompra = readline.questionFloat("Valor da compra: R$ ");
let percentualDesconto = 0;

if (valorCompra >= 500) {
    percentualDesconto = 0.15;
} else if (valorCompra >= 300) {
    percentualDesconto = 0.10;
} else if (valorCompra >= 100) {
    percentualDesconto = 0.05;
}

const valorDesconto = valorCompra * percentualDesconto;
const total = valorCompra - valorDesconto;

console.log(`Compra: R$ ${valorCompra.toFixed(2)} | Desconto: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Total: R$ ${total.toFixed(2)}`);
