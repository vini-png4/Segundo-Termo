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

function atualizar() {
  const id = parseInt(prompt("Digite o ID para atualizar: "));
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log("Erro: ID inexistente.");
    return;
  }

  const novoNome = prompt(`Novo nome (${produtos[indice].nome}): `);
  const novoPreco = prompt(`Novo preco (${produtos[indice].preco}): `);
  const novaQtd = prompt(`Nova quantidade (${produtos[indice].quantidade}): `);

  if (novoNome !== "") produtos[indice].nome = novoNome;
  if (novoPreco !== "") produtos[indice].preco = Number(novoPreco);
  if (novaQtd !== "") produtos[indice].quantidade = parseInt(novaQtd);

  console.log("Produto atualizado com sucesso!");
}

function excluir() {
  const id = parseInt(prompt("Digite o ID para excluir: "));
  const indice = buscarIndice(produtos, id);

  if (indice === -1) {
    console.log("Erro: ID inexistente.");
    return;
  }

  produtos.splice(indice, 1);
  console.log("Produto excluido com sucesso!");
}

let opcao = "";
while (opcao !== "0") {
  console.log("\n1 - Cadastrar | 2 - Listar | 3 - Buscar");
  console.log("4 - Atualizar | 5 - Excluir | 0 - Sair");
  opcao = prompt("Opcao: ");

  if (opcao === "1") cadastrar();
  else if (opcao === "2") listar();
  else if (opcao === "3") buscar();
  else if (opcao === "4") atualizar();
  else if (opcao === "5") excluir();
}
