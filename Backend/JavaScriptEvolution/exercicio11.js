const prompt = require("prompt-sync")();

const notas = [];
for (let i = 0; i < 5; i++) {
  notas.push(Number(prompt(`Nota ${i + 1}: `)));
}

function maiorNota(arr) { return Math.max(...arr); }
function menorNota(arr) { return Math.min(...arr); }
function calcularMedia(arr) {
  const soma = arr.reduce((acc, n) => acc + n, 0);
  return soma / arr.length;
}
function contarAcima70(arr) { return arr.filter(n => n >= 70).length; }
function contarAbaixo70(arr) { return arr.filter(n => n < 70).length; }

console.log(`Maior: ${maiorNota(notas)} | Menor: ${menorNota(notas)}`);
console.log(`Media: ${calcularMedia(notas)} | >= 70: ${contarAcima70(notas)} | Abaixo de 70: ${contarAbaixo70(notas)}`);
