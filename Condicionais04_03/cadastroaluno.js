const readline = require('readline');

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

let alunos = [];

function menu(){
    console.log("\n===MENU===");
    console.log("==========");
    console.log("1 - CADASTRAR ALUNO ");
    console.log("2 - PESQUISAR POR NOME ");
    console.log("3 - LISTAR TODOS ");
    console.log("4 - EXCLUIR UM ALUNO ");
    console.log("5 - MAIOR NOTA ");
    console.log("6 - MÉDIA DAS NOTAS");
    console.log("0 - SAIR");
    console.log("===========")

    rl.question("Menu: ", (opcao) => {
        switch (opcao){
            case "1": 
                cadastrarAluno();
                break;
            case "2":
                pesquisar();
                break;
            case "3":
                listarAlunos();
                break;
            case "4":
                excluir();
                break;
            case "5":
                maiorNota();
                break;
            case "6":
                mediaNotas();
                break;
            case "0":
                sair();
                break;
            default:
                console.log("Opção Invalida");
                break;
    }})

}

menu();
function cadastrarAluno(){
    rl.question("Nome: ", (nome) => {
        rl.question("Idade: ", (idade) => {
            rl.question("Curso: ", (curso) =>{
                rl.question("Nota: ", (nota) =>{

                alunos.push({ nome, idade, curso, nota: parseFloat(nota) });

                console.log("Aluno Cadastrado");
                menu();
            })
        })
    })
})
}

pesquisar();
function pesquisar(){
    rl.question("Digite o nome: ", (nomeBusca)=>{
        let alunosProcurados = alunos.filter(function(element){
            return element.nome==nomeBusca;
        });console.table(alunosProcurados)
        menu();
    })
}

function listarAlunos(){
    console.table(alunos, [ "nome", "idade", "curso", "nota" ]);
    menu();
}

function excluir(){
    alunos.pop();
    menu();
}

function maiorNota(){
    let maiorNota = 0
    for( let i = 0; i<alunos.length; i++){
        if(alunos[i].nota>maiorNota){
            maiorNota = alunos[i].nota
        }
    }
    console.log("A maior nota é " + maiorNota)
    menu();
}

function mediaNotas(){
    let soma = 0;
    for (let i =0; i<alunos.length;i++){
        soma = alunos[i].nota+soma;
    }
    let media = soma/alunos.length
    console.log("A média das notas é " + media)
    menu();

}


function sair(){
    rl.close();
}
