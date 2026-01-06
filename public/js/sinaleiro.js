// Variável de estado global
let estado = 0;

function mudarStatus() {
    let caixa = document.getElementById("status-box");

    // Remove todas as classes de cor e mantém a base
    caixa.className = "caixa-status";

    if (estado === 0) {
        caixa.classList.add("verde");
        caixa.innerText = "Siga (Pode ir)";
        estado = 1;
    } 
    else if (estado === 1) {
        caixa.classList.add("amarelo");
        caixa.innerText = "Atenção";
        estado = 2;
    } 
    else if (estado === 2) {
        caixa.classList.add("vermelho");
        caixa.innerText = "PARE!";
        estado = 0; // Volta para o começo do ciclo
    }
}

// fakebutton
let sensitive = document.getElementById('sensitive-box');

// Adicionando ouvintes de evento 
sensitive.addEventListener('click', clicar);
sensitive.addEventListener('mouseenter', entrar);
sensitive.addEventListener('mouseout', sair);

function clicar() {
    sensitive.innerText = "Ai! Não sou botão!";
    sensitive.className = "caixa-status vermelho";
}

function entrar() {
    sensitive.innerText = "Olá! Passe o mouse...";
    sensitive.className = "caixa-status azul";
}

function sair() {
    sensitive.innerText = "Sou Interativo";
    sensitive.className = "caixa-status cinza";
}