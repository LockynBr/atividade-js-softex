let form = document.querySelector("#formulario");

function validacao(nome, idade) {
  if(nome.length > 3 && idade >= 18) {
    alert("Cadastro Realizado com Sucesso!");
  } else {
    alert("Nome deve ter mais de 3 letras e idade maior que 18.");
  }
}

form.addEventListener("submit", (e) =>  {
    e.preventDefault();
    let nome = document.querySelector("#nome").value;
    let idade = document.querySelector("#idade").value;
    validacao(nome, idade);
});