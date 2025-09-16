const buttonEntrar = document.querySelector('.entrar');
const titulo = document.querySelector('#titulo');
let novoParagrafo = document.createElement("p");

function entrar() {
    titulo.textContent = "Você entrou na página com Sucesso!";
    titulo.style.color = "blue";
    buttonEntrar.textContent = "Entrou";
    novoParagrafo.textContent = "Agora você faz parte da página";
    document.body.appendChild(novoParagrafo);
}

buttonEntrar.addEventListener('click', () => {
    entrar()
});
