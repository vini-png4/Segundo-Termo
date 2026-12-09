const input = require("prompt-sync")({ sigint: true });
const fs = require("node:fs");
const path = require("node:path");

const arquivo = path.join(__dirname, "produtos.json");

function lerProdutos() {
  
    if (!fs.existsSync(arquivo)) {
        return [];
    }
    
    const texto = fs.readFileSync(arquivo, "utf8");

    if (!texto.trim()) {
        return [];
    }
    
    return JSON.parse(texto);
}
function cadastrarProduto(id, nome, quantidade) {

    if (!Number.isInteger(id) || id <= 0) {
        console.log("Erro: O ID deve ser um número inteiro positivo.");
        return;
    }
    if (!nome || nome.trim() === "") {
        console.log("Erro: O nome do produto não pode ser vazio.");
        return;
    }
    if (!Number.isInteger(quantidade) || quantidade < 0) {
        console.log("Erro: A quantidade deve ser um número inteiro maior ou igual a zero.");
        return;
    }
    const produtos = lerProdutos();
    const idExiste = produtos.findIndex(p => p.id === id) !== -1;
    if (idExiste) {
        console.log("Erro: ID já cadastrado.");
        return;
    }
    const produto = {
        id,
        nome: nome.trim(),
        quantidade
    };
    produtos.push(produto);
    const textoAtualizado = JSON.stringify(produtos, null, 2);
    fs.writeFileSync(arquivo, textoAtualizado, "utf8");
    console.log("Produto salvo com sucesso no arquivo!");

}

const id = Number(input("ID do produto: "));
const nome = input("Nome do produto: ");
const quantidade = Number(input("Quantidade: "));
cadastrarProduto(id, nome, quantidade);