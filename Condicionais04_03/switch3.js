const rl = require ('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Código Produto: ", (codigoProduto) => {
    switch (codigoProduto) {
        case "A1":
            console.log("Você escolheu: Batata Chips");
            break;
        case "B2":
            console.log("Você escolheu: Amendoim");
            break;
        case "C3":
            console.log("Você escolheu: Biscoito de Chocolate");
            break;
        default:
            console.log("Você escolheu: Código inválido. Tente novamente. ");
    }rl.close();
})
