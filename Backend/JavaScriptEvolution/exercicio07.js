const readline = require('readline-sync');

const numero = readline.questionInt("Digite um numero inteiro: ");

for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
}
