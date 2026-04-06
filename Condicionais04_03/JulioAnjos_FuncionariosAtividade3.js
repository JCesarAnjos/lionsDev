const prompt = require("prompt-sync")();

let filmes = [];

function menu() {
  console.log("\n1 - Cadastrar");
  console.log("2 - Listar");
  console.log("3 - Editar");
  console.log("4 - Excluir");
  console.log("0 - Sair");

  return prompt("Escolha: ");
}

function cadastrar() {
  let titulo = prompt("Título: ");
  let genero = prompt("Gênero: ");
  let ano = Number(prompt("Ano: "));

  if (isNaN(ano)) {
    console.log("Ano inválido!");
    return;
  }

  filmes.push({ titulo, genero, ano });
}

function listar() {
  filmes.forEach((f, i) => {
    console.log(`${i} - ${f.titulo} | ${f.genero} | ${f.ano}`);
  });
}

function editar() {
  listar();
  let i = Number(prompt("Índice: "));

  if (filmes[i]) {
    filmes[i].titulo = prompt("Novo título: ");
    filmes[i].genero = prompt("Novo gênero: ");
    filmes[i].ano = Number(prompt("Novo ano: "));
  }
}

function excluir() {
  listar();
  let i = Number(prompt("Índice: "));
  filmes.splice(i, 1);
}

let op;
do {
  op = menu();

  switch (op) {
    case "1": cadastrar(); break;
    case "2": listar(); break;
    case "3": editar(); break;
    case "4": excluir(); break;
  }

} while (op !== "0");