const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const dadosUsuario = [];
rl.question(" Informe seu nome " , (input) => {
    const nome = (input);
    dadosUsuario.push(nome);

rl.question(" Informe a sua idade " , (input1) => {
    const idade = (input1);
    dadosUsuario.push(idade);

rl.question(" Você possui CNH? " , (input2) => {
    const CNH = (input2);
    dadosUsuario.push(CNH);

    if(CNH == "SIM"){
        console.log("Seu nome é " + nome + " , e sua idade é " + idade + " , e você está apto a dirigir");
    }else{
        console.log("Seu nome é " + nome + " , e sua idade é " + idade + " , e você está apto a dirigir")
    }
    rl.close()
})
})
})