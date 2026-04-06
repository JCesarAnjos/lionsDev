const rl = require("readline").createInterface({
    input: process.stdin,
    output: process.stout
})

const dadosUsuario = [];

rl.question("Digite o seu nome: " , (input) => {
    const nome = (input);
    dadosUsuario.push(nome);

rl.question("Digite a sua idade: " , (input1) => {
    const idade = (input1);
    dadosUsuario.push(idade);

console.log("Olá! " + nome + ", você tem " + idade+ " anos");
rl.close
})
})