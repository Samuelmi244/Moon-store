const jogos = [
    {
        nome: "BioShock: The Collection",
        categoria: "PS4",
        simbolo: "🎮",
        link: ""
    }
];

const container = document.getElementById("games");

container.innerHTML = "";

jogos.forEach(jogo => {
    const card = document.createElement("div");

    card.className = "game-card";
    card.tabIndex = 0;

    card.innerHTML = `
        <div class="game-cover">${jogo.simbolo}</div>
        <h3>${jogo.nome}</h3>
        <p>${jogo.categoria}</p>
        <button type="button">Ver detalhes</button>
    `;

    card.querySelector("button").onclick = () => {
        alert("Jogo selecionado: " + jogo.nome);
    };

    container.appendChild(card);
});

document.getElementById("explore").onclick = () => {
    document.getElementById("catalog").scrollIntoView();
};

// Navegação por teclado e controle compatível
document.addEventListener("keydown", event => {
    const cards = [...document.querySelectorAll(".game-card")];

    if (!cards.length) return;

    const atual = cards.indexOf(document.activeElement);

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        cards[(atual + 1 + cards.length) % cards.length].focus();
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        cards[(atual - 1 + cards.length) % cards.length].focus();
    }
});

console.log("MOON STORE V2 INICIADA!");
