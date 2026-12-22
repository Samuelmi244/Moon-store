
const jogos = [
    {
            nome: "Minecraft",
                    categoria: "Aventura / Sandbox",
                            simbolo: "⛏️"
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

                                                                                container.appendChild(card);
                                                                                });

                                                                                document.getElementById("explore").onclick = () => {
                                                                                    document.getElementById("catalog").scrollIntoView({
                                                                                            behavior: "smooth"
                                                                                                });
                                                                                                };

                                                                                                console.log("MOON STORE V1 INICIADA!");
                                                                                                