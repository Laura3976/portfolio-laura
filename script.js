
// ========================================
// LAURA.DEV - JAVASCRIPT
// Funcionalidades do portfólio
// ========================================


// 1. SAUDAÇÃO AUTOMÁTICA POR HORÁRIO

function saudacaoPorHorario() {

    const agora = new Date();
    const hora = agora.getHours();

    let saudacao;

    if (hora >= 5 && hora < 12) {
        saudacao = "Bom dia! Seja bem-vindo ao meu portfólio.";
    } 
    
    else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde! Seja bem-vindo ao meu portfólio.";
    } 
    
    else {
        saudacao = "Boa noite! Seja bem-vindo ao meu portfólio.";
    }

    const elementoSaudacao = document.getElementById("greeting");

    if (elementoSaudacao) {
        elementoSaudacao.textContent = saudacao;
    }
}


// Executa a saudação
saudacaoPorHorario();


// ========================================
// 2. ALTERNÂNCIA ENTRE TEMA CLARO E ESCURO
// ========================================

const botaoTema = document.getElementById("theme-toggle");


// Verifica se existe um tema salvo
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "claro") {
    document.body.classList.add("light-mode");
}


// Atualiza o ícone do botão
function atualizarBotaoTema() {

    const temaClaro = document.body.classList.contains("light-mode");

    if (temaClaro) {
        botaoTema.textContent = "☾";
        botaoTema.setAttribute("aria-label", "Ativar tema escuro");
    } 
    
    else {
        botaoTema.textContent = "☀";
        botaoTema.setAttribute("aria-label", "Ativar tema claro");
    }
}


// Executa a atualização inicial
if (botaoTema) {
    atualizarBotaoTema();

    // Alterna o tema ao clicar
    botaoTema.addEventListener("click", function() {

        document.body.classList.toggle("light-mode");

        // Identifica o tema atual
        const temaAtual = document.body.classList.contains("light-mode")
            ? "claro"
            : "escuro";

        // Salva a preferência
        localStorage.setItem("tema", temaAtual);

        // Atualiza o botão
        atualizarBotaoTema();

    });
}
