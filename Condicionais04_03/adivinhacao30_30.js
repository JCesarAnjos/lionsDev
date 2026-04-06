const readline = require('readline');

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

const numeroSecreto = Match.floor(Match.random() * 10) + 1;

function perguntar(){
    rl.question('Adivinhe o número (1 a 10) : ', function(resposta) {
        const palpite = Number(resposta);
        
        if (palpite === numeroSecreto){
            console.log('Acertou!');
            rl.close();
        }else{
            console.log('Errou! Tente novamente...');
            perguntar();
        }
    });
}
perguntat();