const prompt = require("prompt-sync")();

const produtos = [];
let proximoId = 1;

function buscarIndice(produtos, id) {
  for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].id === id) {
      return i;
    }
  }
  return -1;
}

function cadastrar() {
  const nome = prompt("Nome: ");
  const preco = Number(prompt("Preco: "));
  const quantidade = parseInt(prompt("Quantidade: "));

  produtos.push({
    id: proximoId++,
    nome: nome,
    preco: preco,
    quantidade: quantidade
  });
  console.log("Produto cadastrado!");
}

function listar() {
  if (produtos.length === 0) {
    console.log("Nenhum produto cadastrado.");
    return;
  }
  for (let i = 0; i < produtos.length; i++) {
    const p = produtos[i];
    console.log(`ID: ${p.id} | Nome: ${p.nome} | Preco: R$ ${p.preco.toFixed(2)} | Qtd: ${p.quantidade}`);
  }
}

function buscar() {
  const id = parseInt(prompt("Digite o ID do produto: "));
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log("Erro: Produto nao encontrado.");
  } else {
    const p = produtos[indice];
    console.log(`Encontrado -> ID: ${p.id} | Nome: ${p.nome} | Preco: R$ ${p.preco.toFixed(2)} | Qtd: ${p.quantidade}`);
  }
}

let opcao = "";
while (opcao !== "0") {
  console.log("\n1 - Cadastrar | 2 - Listar | 3 - Buscar | 0 - Sair");
  opcao = prompt("Opcao: ");

  if (opcao === "1") cadastrar();
  else if (opcao === "2") listar();
  else if (opcao === "3") buscar();
}
