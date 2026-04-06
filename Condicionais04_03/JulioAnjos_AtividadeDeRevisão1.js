const readline = require('readline');
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite um número: ", function(numero){
    numero = Number(numero)

if (numero % 5 === 0){
    console.log("O número " + numero + " é divisível por 5.");
}else{
    console.log("O número " + "não é divisível por 5.");
}
rl.close();
})
