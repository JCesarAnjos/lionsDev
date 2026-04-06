const prompt = require("prompt-sync")();

let funcionarios = [];

// MENU
function menu() {
  console.log("\n1 - Cadastrar");
  console.log("2 - Listar");
  console.log("3 - Maior salário");
  console.log("4 - Menor salário");
  console.log("0 - Sair");

  return prompt("Escolha: ");
}

// CADASTRAR
function cadastrar() {
  let nome = prompt("Nome: ");
  let cargo = prompt("Cargo: ");
  let salario = Number(prompt("Salário: "));

  if (isNaN(salario)) {
    console.log("Salário inválido!");
    return;
  }

  funcionarios.push({ nome, cargo, salario });
}

// LISTAR
function listar() {
  console.log("\nFuncionários:");
  funcionarios.forEach((f, i) => {
    console.log(`${i} - ${f.nome} | ${f.cargo} | R$ ${f.salario}`);
  });
}

// MAIOR SALÁRIO
function maiorSalario() {
  if (funcionarios.length === 0) return console.log("Lista vazia");

  let maior = funcionarios.reduce((a, b) =>
    a.salario > b.salario ? a : b
  );

  console.log("Maior salário:", maior);
}

// MENOR SALÁRIO
function menorSalario() {
  if (funcionarios.length === 0) return console.log("Lista vazia");

  let menor = funcionarios.reduce((a, b) =>
    a.salario < b.salario ? a : b
  );

  console.log("Menor salário:", menor);
}

// PROGRAMA PRINCIPAL
let opcao;
do {
  opcao = menu();

  switch (opcao) {
    case "1": cadastrar(); break;
    case "2": listar(); break;
    case "3": maiorSalario(); break;
    case "4": menorSalario(); break;
  }

} while (opcao !== "0");