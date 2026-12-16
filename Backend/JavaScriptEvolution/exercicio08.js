const readline = require('readline-sync');

const usuarioCorreto = "admin";
const senhaCorreta = "1234";

let tentativas = 0;
let logado = false;

while (tentativas < 3 && !logado) {
    const usuario = readline.question("Usuario: ");
    const senha = readline.question("Senha: ");

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        logado = true;
        console.log(`Usuario: ${usuario} | Senha: ${senha} -> Acesso permitido`);
    } else {
        tentativas++;
        console.log(`Credenciais invalidas. Tentativas restantes: ${3 - tentativas}`);
    }
}

if (!logado) {
    console.log("Acesso bloqueado apos tres tentativas incorretas.");
}
