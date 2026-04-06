const readline = require('readline');

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Quantos lados tem dado? ", (lados) => {
    lados = Number(lados);

    const resultado = Math.floor(Math.random() * lados) + 1;

    console.log("Resultado do dado:", resultado);

    rl.close();

});