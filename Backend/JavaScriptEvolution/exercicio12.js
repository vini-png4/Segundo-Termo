const prompt = require("prompt-sync")();

const lista = [];

function adicionar() {
  const item = prompt("Nome do produto: ");
  lista.push(item);
  console.log("Produto adicionado!");
}

function listar() {
  console.log("Lista:", lista.length ? lista.join(", ") : "Vazia");
}

function pesquisar() {
  const busca = prompt("Pesquisar produto: ");
  const encontrado = lista.find(p => p.toLowerCase() === busca.toLowerCase());
  console.log(encontrado ? `Encontrado: ${encontrado}` : "Produto nao encontrado.");
}

let opcao = "";
while (opcao !== "0") {
  console.log("\n1 - Adicionar | 2 - Listar | 3 - Pesquisar | 0 - Sair");
  opcao = prompt("Opcao: ");
  if (opcao === "1") adicionar();
  else if (opcao === "2") listar();
  else if (opcao === "3") pesquisar();
}
