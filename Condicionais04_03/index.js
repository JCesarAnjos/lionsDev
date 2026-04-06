let numero = 5

if(numero>=10 && numero<50){
    console.log("Está dentro do intervalo")
}else{
    console.log("Está fora do intervalo")
}

const produto = 2
const saldoCliente = 10

if(produto>0 && saldoCliente>0){
    console.log("O produto pode ser comprado")
}else{
    console.log("O produto não pode ser comprado")
}

const idade = 16
const titulo = 1

if(idade>=16 && titulo>0){
    console.log("Pode votar")
}else{
    console.log("Não pode votar")
}

let entradaUsuario = ''


const readline = require('readLine');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.setPrompt('Seu Nome: ');

let entradaUsuario = ''

rl.on('line', (input)) => 