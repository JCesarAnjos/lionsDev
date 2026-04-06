const rl = require('readline-sync');

let numero = match.floor(Math.random() * 10) + 1;

let chute = 0;

while(chute != numero){
    chute = rl.question("Digite um numero de 1 a 10: ");
    if (chute == numero){
        console.log("Acertou!");
    }else{
        console.log("Errou, tenta de novo!");
    }
}