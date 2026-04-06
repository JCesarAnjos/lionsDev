const readline = require('readline');

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

let notas = [10, 9, 8, 7, 6, 6, 7, 8, 9, 10];
let soma = 0;
for(let i =0; i<notas.length;i++){
    soma+= notas[i];
}
let media = soma / notas.length;
console.log("Média: ", media);

let maior = notas[0];
let menor = notas[0];

for(let i = 0; i<notas.length;i++){
    if(notas[i]>maior){
        maior = notas[i];
    }
    if(notas[i]<menor){
        menor = notas[i];
    }
}

console.log("Maior: ", maior);
console.log("Menor: ", menor);

let acima = 0;

for(let i = 0;i<notas.length;i++){
    if(notas[i]>media){
        acima++;
    }
}

console.log("Acima da média: ", acima);

notas.push(9);
console.log("Novo Array: ", notas);

let reprovados = 0;

for(let i = 0; i<notas.length;i++){
    if(notas[i]<8){
        reprovados++;
    }
}

console.log("Reprovados: ", reprovados);