// ===============================
// DATA DE INÍCIO DO RELACIONAMENTO
// (ATENÇÃO: mês começa em 0)
// ===============================
const dataInicio = new Date(2025, 10, 23); // 23 de novembro de 2025

// ===============================
// CONTADOR DE DIAS JUNTOS
// ===============================
function atualizarContador() {
    const agora = new Date();
    const diferencaEmMilissegundos = agora - dataInicio;
    const diasJuntos = Math.floor(diferencaEmMilissegundos / (1000 * 60 * 60 * 24));

    let mensagem;
    if (diasJuntos < 0) {
        mensagem = "Contagem regressiva para o nosso começo! ❤️";
    } else if (diasJuntos === 0) {
        mensagem = "Hoje completamos o nosso primeiro dia! 🥰";
    } else {
        mensagem = `Juntos há <strong>${diasJuntos}</strong> dias de muito amor! 🥰`;
    }

    const contadorEl = document.getElementById("contador-juntos");
    if (contadorEl) contadorEl.innerHTML = mensagem;
}

// ===============================
// SALVAR STATUS (ELA / ELE)
// ===============================
function salvar(quem, status) {
    const campoTexto = document.getElementById(`status-${quem}`);
    if (!campoTexto) return;

    const texto = campoTexto.value.trim();

    if (texto === "") {
        alert("Escreva algo antes de salvar! ❤️");
        return;
    }

    localStorage.setItem(`texto_${quem}`, texto);
    alert(`Registrado! ${quem === "ela" ? "Ela" : "Ele"} está se sentindo ${status}.`);
}

// ===============================
// LIMPAR REGISTROS DO DIA
// ===============================
function limparDia() {
    if (confirm("Deseja mesmo limpar os registros de hoje? ❤️")) {
        localStorage.removeItem("texto_ela");
        localStorage.removeItem("texto_ele");

        const ela = document.getElementById("status-ela");
        const ele = document.getElementById("status-ele");

        if (ela) ela.value = "";
        if (ele) ele.value = "";

        alert("Tudo limpo!");
    }
}

// ===============================
// GALERIA DE FOTOS (LOOP SUAVE)
// ===============================
const minhasFotos = [
    "foto1.jpg",
    "foto2.jpg",
    "foto3.jpg",
    "foto4.jpg",
    "foto5.jpg",
    "foto6.jpg",
    "foto7.jpg",
    "foto8.jpg",
    "foto9.jpg"
];

let indiceFoto = 0;

function trocarFoto() {
    const imgElemento = document.getElementById("foto-exibida");
    if (!imgElemento) return;

    imgElemento.style.opacity = 0;

    setTimeout(() => {
        indiceFoto = (indiceFoto + 1) % minhasFotos.length;
        imgElemento.src = minhasFotos[indiceFoto];
        imgElemento.style.opacity = 1;
    }, 800);
}

// ===============================
// PARTÍCULAS FLUTUANTES
// ===============================
function criarParticulas() {
    for (let i = 0; i < 12; i++) {
        const p = document.createElement("div");
        p.className = "particula";
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDelay = Math.random() * 10 + "s";
        document.body.appendChild(p);
    }
}

// ===============================
// CAPIVARA COM AMOR 💖
// ===============================
function capivaraLove() {
    const heart = document.createElement("div");
    heart.innerHTML = "💖";
    heart.style.position = "fixed";
    heart.style.bottom = "120px";
    heart.style.left = "50px";
    heart.style.fontSize = "28px";
    heart.style.animation = "subir 2s ease-out forwards";
    heart.style.pointerEvents = "none";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
}

// ===============================
// MODO NOITE AUTOMÁTICO
// ===============================
function aplicarModoNoturno() {
    const hora = new Date().getHours();
    if (hora >= 20 || hora < 6) {
        document.body.style.filter = "brightness(0.9)";
    }
}

// ===============================
// FRASE ALEATÓRIA DE AMOR
// ===============================
function mostrarFraseAmor() {
    const frases = [
        "Você é meu lugar favorito 💖",
        "Com você, tudo é melhor 🦫",
        "Nosso amor é meu descanso 😴",
        "Você é minha pessoa 🌸"
    ];

    const fraseEl = document.getElementById("frase-amor");
    if (!fraseEl) return;

    fraseEl.innerText = frases[Math.floor(Math.random() * frases.length)];
}

// ===============================
// INICIALIZAÇÃO
// ===============================
window.addEventListener("load", () => {
    atualizarContador();
    setInterval(atualizarContador, 60000);

    const salvoEla = localStorage.getItem("texto_ela");
    const salvoEle = localStorage.getItem("texto_ele");

    if (salvoEla) document.getElementById("status-ela").value = salvoEla;
    if (salvoEle) document.getElementById("status-ele").value = salvoEle;

    const dataAtual = document.getElementById("data-atual");
    if (dataAtual) {
        dataAtual.innerText =
            "Hoje é " + new Date().toLocaleDateString("pt-BR");
    }

    setInterval(trocarFoto, 3000);
    criarParticulas();
    aplicarModoNoturno();
    mostrarFraseAmor();
});