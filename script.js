
const jogos = [
    {
            nome: "BioShock: The Collection",
                    categoria: "PS4",
                            simbolo: "🎮"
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
                                                                                                                                                                    <p>Arquivo de instalação</p>
                                                                                                                                                                                    <button onclick="history.back()">Voltar</button>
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
                                                                                                                                                                                                                                