const input = document.querySelector("#dig-senha");
const btnSenha = document.querySelector("#btn-senha");
const p = document.querySelector("#res-senha");

btnSenha.addEventListener("click", (e) => {
  e.preventDefault();

  const inputValue = Number(input.value);

  if (!inputValue || inputValue <= 0) {
    p.innerText = "Valor inválido!!!";
    return;
  }

  let senha = "";
  let letras =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&";

  for (let i = 0; i < inputValue; i++) {
    let numRandon = Math.floor(Math.random() * letras.length);

    const valorSenha = letras[numRandon];

    senha += valorSenha;
  }

  p.innerText = senha;
});
