// ===============================
// CONFIGURAÇÃO (edite aqui)
// ===============================
const DATA_INICIO = new Date(2025, 10, 23); // mês começa em 0 → 10 = novembro
const FOTOS = Array.from({ length: 9 }, (_, i) => `assets/img/foto${i + 1}.webp`);
const FRASES = [
    "Você é meu lugar favorito 💖",
    "Com você, tudo é melhor 🦫",
    "Nosso amor é meu descanso 😴",
    "Você é minha pessoa 🌸",
    "Contigo, até a segunda-feira fica leve ☀️",
    "Meu dia melhora quando você aparece 🥰"
];
// Datas especiais: mes null = todo mês. Coloque as mais específicas primeiro.
const ESPECIAIS = [
    { dia: 18, mes: 12, titulo: "Feliz aniversário, meu amor! 🎂", texto: "Hoje o cantinho é todo seu. Eu te amo!", foto: 0 },
    { dia: 23, mes: 11, titulo: "Feliz aniversário de namoro! 💍", texto: "Mais um ano ao seu lado. Obrigado por tudo.", foto: 1 },
    { dia: 23, mes: null, titulo: "Feliz mesversário! 💖", texto: "Mais um mês juntos, e eu escolheria você de novo.", foto: 2 }
];

const CHAVE = "cantinho:dias";
const reduzMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (id) => document.getElementById(id);

// ===============================
// ARMAZENAMENTO (por data)
// ===============================
function ler() {
    try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { return {}; }
}
function gravar(dados) {
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch { aviso("Não consegui salvar neste navegador."); }
}
function hojeChave(d = new Date()) {
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function migrarAntigo() {
    // traz os textos da versão anterior (texto_ela / texto_ele) para o dia de hoje
    try {
        const dados = ler(), h = hojeChave();
        ["ela", "ele"].forEach((q) => {
            const velho = localStorage.getItem(`texto_${q}`);
            if (velho) {
                dados[h] = dados[h] || {};
                dados[h][q] = { texto: velho, humor: "" };
                localStorage.removeItem(`texto_${q}`);
            }
        });
        gravar(dados);
    } catch {}
}

// ===============================
// AVISO (substitui alert)
// ===============================
let timerAviso;
function aviso(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("visivel");
    clearTimeout(timerAviso);
    timerAviso = setTimeout(() => t.classList.remove("visivel"), 2200);
}

// ===============================
// CONTADOR
// ===============================
function mesesEDias(de, ate) {
    let meses = (ate.getFullYear() - de.getFullYear()) * 12 + (ate.getMonth() - de.getMonth());
    let ref = new Date(de.getFullYear(), de.getMonth() + meses, de.getDate());
    if (ref > ate) { meses--; ref = new Date(de.getFullYear(), de.getMonth() + meses, de.getDate()); }
    return { meses, dias: Math.round((ate - ref) / 864e5) };
}
function inicioDoDia(d = new Date()) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

function atualizarContador() {
    const hoje = inicioDoDia();
    const total = Math.round((hoje - DATA_INICIO) / 864e5);
    let html;
    if (total < 0) html = "Contagem regressiva para o nosso começo! ❤️";
    else if (total === 0) html = "Hoje completamos o nosso primeiro dia! 🥰";
    else {
        const { meses, dias } = mesesEDias(DATA_INICIO, hoje);
        const partes = [];
        if (meses) partes.push(`<strong>${meses}</strong> ${meses === 1 ? "mês" : "meses"}`);
        if (dias || !meses) partes.push(`<strong>${dias}</strong> ${dias === 1 ? "dia" : "dias"}`);
        html = `Juntos há ${partes.join(" e ")} 🥰<small>${total} dias de muito amor</small>`;
    }
    $("contador-juntos").innerHTML = html;

    // próximo mesversário
    let prox = new Date(hoje.getFullYear(), hoje.getMonth(), DATA_INICIO.getDate());
    if (prox < hoje) prox = new Date(hoje.getFullYear(), hoje.getMonth() + 1, DATA_INICIO.getDate());
    const falta = Math.round((prox - hoje) / 864e5);
    $("proximo-marco").textContent = falta === 0 ? "Hoje é nosso mesversário! 💖"
        : `Faltam ${falta} ${falta === 1 ? "dia" : "dias"} para o próximo mesversário`;
}

// ===============================
// STATUS (ELA / ELE)
// ===============================
function salvar(quem, humor) {
    const dados = ler(), h = hojeChave();
    dados[h] = dados[h] || {};
    const atual = dados[h][quem] || { texto: "", humor: "" };
    atual.texto = $(`status-${quem}`).value.trim();
    if (humor !== undefined) atual.humor = atual.humor === humor ? "" : humor; // clicar de novo desmarca
    dados[h][quem] = atual;
    gravar(dados);
    marcarHumor(quem, atual.humor);
    return atual;
}
function marcarHumor(quem, humor) {
    document.querySelectorAll(`[data-quem="${quem}"] [data-humor]`).forEach((b) => {
        const on = b.dataset.humor === humor;
        b.classList.toggle("ativo", on);
        b.setAttribute("aria-pressed", on);
    });
}
function carregarHoje() {
    const dia = ler()[hojeChave()] || {};
    ["ela", "ele"].forEach((q) => {
        const reg = dia[q] || { texto: "", humor: "" };
        $(`status-${q}`).value = reg.texto;
        marcarHumor(q, reg.humor);
    });
}
function ligarCards() {
    document.querySelectorAll(".card").forEach((card) => {
        const quem = card.dataset.quem;
        let t;
        card.querySelector("textarea").addEventListener("input", () => {
            clearTimeout(t);
            t = setTimeout(() => { salvar(quem); renderHistorico(); }, 500);
        });
        card.querySelectorAll("[data-humor]").forEach((b) => b.addEventListener("click", () => {
            const r = salvar(quem, b.dataset.humor);
            aviso(r.humor ? `Registrado: ${quem === "ela" ? "ela" : "ele"} está ${r.humor}.` : "Humor desmarcado.");
            renderHistorico();
        }));
    });
}

// ===============================
// HISTÓRICO
// ===============================
const EMOJI = { bem: "😊", cansada: "😫", cansado: "😫" };
function renderHistorico() {
    const dados = ler(), h = hojeChave();
    const dias = Object.keys(dados).filter((d) => d !== h && (dados[d].ela?.texto || dados[d].ela?.humor || dados[d].ele?.texto || dados[d].ele?.humor))
        .sort().reverse().slice(0, 14);
    const ul = $("lista-historico");
    ul.replaceChildren();
    if (!dias.length) {
        const li = document.createElement("li");
        li.className = "vazio";
        li.textContent = "Os registros de cada dia vão aparecendo aqui.";
        ul.append(li);
        return;
    }
    dias.forEach((d) => {
        const li = document.createElement("li");
        const [a, m, dd] = d.split("-");
        const data = document.createElement("strong");
        data.textContent = `${dd}/${m}/${a}`;
        li.append(data);
        [["ela", "Ela 🌸"], ["ele", "Ele 🚀"]].forEach(([q, nome]) => {
            const r = dados[d][q];
            if (!r || (!r.texto && !r.humor)) return;
            const p = document.createElement("p");
            p.textContent = `${nome} ${EMOJI[r.humor] || ""} ${r.texto}`.trim();
            li.append(p);
        });
        ul.append(li);
    });
}
function limparHoje() {
    if (!confirm("Limpar o registro de hoje? Os dias anteriores continuam salvos.")) return;
    const dados = ler();
    delete dados[hojeChave()];
    gravar(dados);
    carregarHoje();
    aviso("Registro de hoje limpo.");
}

// ===============================
// GALERIA
// ===============================
let indiceFoto = 0, timerFotos;
function trocarFoto(i) {
    const img = $("foto-exibida");
    indiceFoto = i ?? (indiceFoto + 1) % FOTOS.length;
    const prox = FOTOS[indiceFoto];
    const aplicar = () => { img.src = prox; img.style.opacity = 1; };
    if (reduzMovimento) return aplicar();
    img.style.opacity = 0;
    setTimeout(aplicar, 600);
}
function iniciarGaleria() {
    FOTOS.forEach((src) => { new Image().src = src; }); // pré-carrega para não piscar
    const rodar = () => { clearInterval(timerFotos); timerFotos = setInterval(() => trocarFoto(), 4000); };
    rodar();
    document.addEventListener("visibilitychange", () => document.hidden ? clearInterval(timerFotos) : rodar());
}

// ===============================
// EFEITOS
// ===============================
function criarParticulas() {
    if (reduzMovimento) return;
    for (let i = 0; i < 12; i++) {
        const p = document.createElement("div");
        p.className = "particula";
        p.style.left = Math.random() * 100 + "vw";
        p.style.animationDelay = -Math.random() * 12 + "s"; // já começam espalhadas
        document.body.appendChild(p);
    }
}
function soltarEmojis(lista, qtd, origem) {
    if (reduzMovimento) return;
    for (let i = 0; i < qtd; i++) {
        const e = document.createElement("div");
        e.className = "emoji-voando";
        e.textContent = lista[Math.floor(Math.random() * lista.length)];
        e.style.left = (origem ? origem.x + (Math.random() - .5) * 40 : Math.random() * innerWidth) + "px";
        e.style.top = (origem ? origem.y : -30) + "px";
        e.style.setProperty("--dx", (Math.random() - .5) * 120 + "px");
        e.style.animationName = origem ? "subir" : "cair";
        e.style.animationDelay = Math.random() * (origem ? .3 : 2) + "s";
        document.body.appendChild(e);
        setTimeout(() => e.remove(), 5500);
    }
}
function capivaraLove() {
    const r = $("capivara").getBoundingClientRect();
    soltarEmojis(["💖", "💗", "🦫"], 3, { x: r.left + r.width / 2, y: r.top });
}
function aplicarModoNoturno() {
    const h = new Date().getHours();
    document.body.classList.toggle("noite", h >= 20 || h < 6);
}
function mostrarFraseAmor() {
    const dia = Math.floor(inicioDoDia() / 864e5);
    $("frase-amor").textContent = FRASES[dia % FRASES.length]; // uma frase por dia
}

// ===============================
// DATAS ESPECIAIS
// ===============================
function verificarEspecial() {
    const hoje = new Date(), d = hoje.getDate(), m = hoje.getMonth() + 1;
    const esp = ESPECIAIS.find((e) => e.dia === d && (e.mes === null || e.mes === m));
    if (!esp) return;
    const box = $("aviso-especial");
    box.replaceChildren();
    const t = document.createElement("strong"); t.textContent = esp.titulo;
    const p = document.createElement("span"); p.textContent = esp.texto;
    box.append(t, p);
    box.hidden = false;
    trocarFoto(esp.foto);
    soltarEmojis(["🎉", "💖", "🎂", "✨", "🌸"], 24);
}

// ===============================
// INICIALIZAÇÃO
// ===============================
window.addEventListener("load", () => {
    migrarAntigo();
    atualizarContador();
    setInterval(atualizarContador, 60000);
    $("data-atual").textContent = "Hoje é " + new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
    carregarHoje();
    ligarCards();
    renderHistorico();
    $("btn-limpar").addEventListener("click", limparHoje);
    $("capivara").addEventListener("click", capivaraLove);
    iniciarGaleria();
    criarParticulas();
    aplicarModoNoturno();
    mostrarFraseAmor();
    verificarEspecial();
});
