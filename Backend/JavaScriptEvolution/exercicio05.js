const readline = require('readline-sync');

const nome = readline.question("Nome: ");
const media = readline.questionFloat("Media: ");

if (media < 0 || media > 100) {
    console.log("Nota invalida");
} else if (media >= 70) {
    console.log(`Media: ${media} -> Aprovado`);
} else if (media >= 50) {
    console.log(`Media: ${media} -> Recuperacao`);
} else {
    console.log(`Media: ${media} -> Reprovado`);
}
