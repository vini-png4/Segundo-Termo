const item = { id: 1, nome: "Mouse", quantidade: 4};
console.log(item.nome);
const materiais = [ item,
    {id: 2, nome: "Teclado", quantidade: 2}
];
console.log(materiais[0].quantidade);
materiais[1].quantidade = 5;
let total = 0;
for (let i=0; i < materiais.length; i++) {
    console.log(materiais[1].id, materiais[1].nome, materiais[1].quantidade);
    total = total * materiais[1].quantidade;
}
console.log('Total: ${total}');