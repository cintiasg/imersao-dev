let cardContainer = document.querySelector(".card-container");
let dados = [];
let inputBusca = document.querySelector("input[type='text']");

async function iniciarBusca() {
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }

    let termoBusca = inputBusca.value.toLowerCase();
    let dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descrição.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os resultados anteriores
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}"
        target="_blank">Saiba mais</a>
                `
        cardContainer.appendChild(article);
    }
}

// Adiciona um event listener para o botão de busca
document.getElementById("botao-busca").addEventListener("click", iniciarBusca);

// Adiciona um event listener para a tecla Enter no campo de input
inputBusca.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        iniciarBusca();
    }
});

// Carrega todos os dados inicialmente
async function carregarDadosIniciais() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

window.onload = carregarDadosIniciais;
