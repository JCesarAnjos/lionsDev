const rl = require ('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

let alunos = [];

function menu(){
    console.log("===MENU===");
    console.log("1 - CADASTRAR ALUNO ");
    console.log("2 - EDITAR ALUNO ");
    console.log("3 - EXCLUIR ALUNO");
    console.log("4 - LISTAR ALUNOS");
    console.log("5 - ENCERRAR");

    rl.question("Menu: ", (opcao) => {
        switch (opcao){
            case "1": 
                cadastrarAluno();
                break;
            case "2":
                editar();
                break;
            case "3":
                excluir();
                break;
            case "4":
                listarAlunos();
                break;
            case "5":
                encerrar();
                break;
            default:
                console.log("Opção Invalida");
                // menu();
                break;
    }})

}

menu();
function cadastrarAluno(){
    rl.question("Nome: ", (nome) => {
        rl.question("Idade: ", (idade) => {
            rl.question("Curso: ", (curso) =>{

                alunos.push({ nome, idade, curso });

                console.log("Aluno Cadastrado");
                menu();
            })
        })
    })
}

function editar(){
    rl.question("Digite o nome do aluno ", (nome) => {
        rl.question("Digite a idade do aluno ", (idade) =>{
            rl.question("Digite o curso ", (curso) =>{

                alunos.push({ nome, idade, curso });

                console.log("Dados Atualizados");
                menu();
            })
        })
    })
}

function excluir(){
    alunos.pop();
    menu();
}

function listarAlunos(){
    console.table(alunos, [ "nome", "idade", "curso" ]);
    menu();
}

function encerrar(){
    rl.close();
}

