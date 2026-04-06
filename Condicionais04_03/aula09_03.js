const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let listaTarefas = [];

rl.question("Digite a primeira tarefa: ", function(tarefa1){
    listaTarefas.push(tarefa1);
    rl.question("Digite a segunda tarefa: ", function(tarefa2){
        listaTarefas.push(tarefa2);
        rl.question("Digite a terceira tarefa: ", function(tarefa3){
            listaTarefas.push(tarefa3);
            console.log("Você tem " + listaTarefas.length + " tarefas na sua lista.");
            listaTarefas.pop();

            console.log("Lista atualizada:");
            console.log(listaTarefas);

            rl.close();
        });
    });
});

let pintura = {}

pintura = {
    nomePintura: 'A Noite Estrelada',
    nomeArtista: 'Van Gogh',
    ano: '1889',
    significado: 'a busca por paz interior e a espiritualidade',
}

console.log("Minha pintura favorita é " + nomePintura + " feita por " + nomeArtista + "em " + ano + " e significa " + significado)