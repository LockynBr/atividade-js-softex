const cores = ["red", "green", "blue"]

const lista = document.querySelector('#lista');

cores.forEach(cor => {
    const li = document.createElement('li');
    li.textContent = cor;
    lista.appendChild(li)

    li.addEventListener('click', () => {
        document.body.style.backgroundColor = cor;
    })
})

