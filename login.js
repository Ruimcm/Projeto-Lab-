// Login do GameLens. Guarda o nome e a alcunha no browser (localStorage).
// Não há servidor nem palavra-passe: serve para identificar quem usa a ferramenta, não para proteger nada.

const CHAVE_UTILIZADOR = "gamelens:utilizador";

// Interruptor: põe false enquanto estás a trabalhar no site (o login não aparece).
// Volta a pôr true antes de entregares!
const LOGIN_ATIVO = true;

// Podes usar isto no script.js: const u = obterUtilizador();  // { nome, alcunha } ou null
function obterUtilizador() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_UTILIZADOR));
    } catch {
        return null;
    }
}

const ecraLogin = document.getElementById("login");
const formLogin = document.getElementById("form-login");
const campoNome = document.getElementById("login-nome");
const campoAlcunha = document.getElementById("login-alcunha");
const erroLogin = document.getElementById("login-erro");
const saudacao = document.getElementById("saudacao");
const itemSair = document.getElementById("item-sair");

// Mostra ou esconde o ecrã de login e atualiza o menu conforme haja utilizador.
function atualizarEcra() {
    const u = obterUtilizador();

    if (!LOGIN_ATIVO) {
        ecraLogin.hidden = true;
        document.body.classList.remove("login-aberto");
        return;
    }

    if (u && u.nome) {
        ecraLogin.hidden = true;
        document.body.classList.remove("login-aberto");
        saudacao.textContent = "Olá, " + (u.alcunha || u.nome);
        saudacao.hidden = false;
        itemSair.hidden = false;
    } else {
        ecraLogin.hidden = false;
        document.body.classList.add("login-aberto");
        saudacao.hidden = true;
        itemSair.hidden = true;
        campoNome.focus();
    }
}

campoNome.addEventListener("input", () => {
    erroLogin.hidden = true;
});

formLogin.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = campoNome.value.trim();
    const alcunha = campoAlcunha.value.trim();   // pode ficar vazia

    if (nome.length < 2) {
        erroLogin.textContent = "Escreve o teu nome (pelo menos 2 letras).";
        erroLogin.hidden = false;
        campoNome.focus();
        return;
    }

    try {
        localStorage.setItem(CHAVE_UTILIZADOR, JSON.stringify({ nome, alcunha }));
    } catch {
        erroLogin.textContent = "Não foi possível guardar os dados neste browser.";
        erroLogin.hidden = false;
        return;
    }

    atualizarEcra();
});

document.getElementById("btn-sair").addEventListener("click", (e) => {
    e.preventDefault();
    try { localStorage.removeItem(CHAVE_UTILIZADOR); } catch { /* ignora */ }
    formLogin.reset();
    atualizarEcra();
});

atualizarEcra();
