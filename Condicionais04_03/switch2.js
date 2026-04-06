const rl = require ('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Notas: ", (notas) => {
    switch (true) {
        case (notas>=90 && notas<=100):
            console.log("A");
            break;
        case (notas>=80 && notas<=89):
            console.log("B");
            break;
        case (notas>=70 && notas<=79):
            console.log("C");
            break;
        case (notas>=60 && notas<=69):
            console.log("D");
            break;
        case (notas>=0 && notas<=59):
            console.log("F");
            break;
        default:
            break;
    }
    if(notas>=70){
        console.log("Aprovado, classificação C ");
    }else{
        console.log("Reprovado");
    }rl.close();
})
