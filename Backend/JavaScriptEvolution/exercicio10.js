const readline = require("readline-sync");

const alunos = [];

for (let i = 0; i < 5; i++) {
    const nome = readline.question(`Digite o nome do aluno ${i + 1}: `);
    alunos.push(nome);
}

console.log("\nLista de alunos:");
alunos.forEach((aluno, indice) => {
    console.log(`${indice + 1} - ${aluno}`);
});

console.log(`Total: ${alunos.length}`);