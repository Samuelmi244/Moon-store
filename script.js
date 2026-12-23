const jogos = [
    {
        nome: "BioShock: The Collection",
        categoria: "PS4",
        simbolo: "🎮",
        link: "https://stor11.mochaproxy.app/EERj3ryEawLnESSyXFFSy/[SPSX]-BioShock.Remastered-CUSA13049-USA-GAME-v1.00-12.00%2B.pkg?token=s96_fflGwxwOJbcPok44_evVZQb2Uz1Vrm2iwp6GWmU&expires=1798068555"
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
    `;

    card.onclick = () => {
        document.body.innerHTML = `
            <main style="padding:30px;color:white;background:#111;min-height:100vh">
                <h1>${jogo.nome}</h1>
                <p>PlayStation 4</p>
                <h2>Download</h2>
                <p><a href="${jogo.link}" class="download-btn" style="color:#4da3ff">DOWNLOAD</a></p>
                <button onclick="location.reload()">Voltar</button>
            </main>
        `;
    };

    container.appendChild(card);
});

document.getElementById("explore").onclick = () => {
    document.getElementById("catalog").scrollIntoView({
        behavior: "smooth"
    });
};

console.log("MOON STORE V1 INICIADA!");                                                                                                                                                                                                                             