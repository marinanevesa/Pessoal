const readline = require('readline-sync');

function limparTela() {
    console.clear();
}

function exibirMenu() {
    console.log("==========================");
    console.log("      JOGO DA VELHA");
    console.log("==========================");
    console.log("escolha a opção:");
    console.log("1 - Humano vs Humana");
    console.log("2 - Humano vs Computador");
    console.log("3 - Regras");
    console.log("==========================");
}

function exibirRegras() {
    limparTela();
    console.log("--- REGRAS DO JOGO ---");
    console.log("1. O objetivo é alinhar três símbolos iguais (X ou O).");
    console.log("2. O jogador 'X' sempre começa e é o Humano.");
    console.log("3. Digite as coordenadas como: 0,0 ou 1,2.");
    readline.question("\nPressione Enter para voltar ao menu...");
}

function exibirTabuleiro(tabuleiro, mostrarGuia = false) {
    if (mostrarGuia) {
        console.log("\nCOORDENADAS DE REFERÊNCIA:");
        console.log(" 0,0 | 0,1 | 0,2 ");
        console.log("---------------");
        console.log(" 1,0 | 1,1 | 1,2 ");
        console.log("---------------");
        console.log(" 2,0 | 2,1 | 2,2 \n");
    }
    
    console.log(` ${tabuleiro[0][0]} | ${tabuleiro[0][1]} | ${tabuleiro[0][2]} `);
    console.log("-----------");
    console.log(` ${tabuleiro[1][0]} | ${tabuleiro[1][1]} | ${tabuleiro[1][2]} `);
    console.log("-----------");
    console.log(` ${tabuleiro[2][0]} | ${tabuleiro[2][1]} | ${tabuleiro[2][2]} `);
}

function verificarVitoria(t, p) {
    // Linhas e Colunas
    for (let i = 0; i < 3; i++) {
        if ((t[i][0] === p && t[i][1] === p && t[i][2] === p) ||
            (t[0][i] === p && t[1][i] === p && t[2][i] === p)) return true;
    }
    // Diagonais
    if ((t[0][0] === p && t[1][1] === p && t[2][2] === p) ||
        (t[0][2] === p && t[1][1] === p && t[2][0] === p)) return true;
    
    return false;
}

function listarCoordenadasLivres(tabuleiro) {
    let livres = [];
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            if (tabuleiro[r][c] === " ") livres.push(`${r},${c}`);
        }
    }
    return livres;
}

function jogar(modo) {
    let tabuleiro = [[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]];
    let turno = "X";
    let jogadas = 0;
    let guia = true;

    while (jogadas < 9) {
        limparTela();
        exibirTabuleiro(tabuleiro, guia);
        guia = false;

        let livres = listarCoordenadasLivres(tabuleiro);
        console.log(`\nJogador ${turno}, sua vez!`);
        console.log(`Coordenadas disponíveis: (${livres.join(" ")})`);

        let r, c;
        if (modo === 2 && turno === "O") {
            let escolha = livres[Math.floor(Math.random() * livres.length)];
            [r, c] = escolha.split(',').map(Number);
            console.log(`Computador escolheu: ${r},${c}`);
            readline.keyInPause('', {guide: false}); // Pausa curta para ver a jogada da IA
        } else {
            let entrada = readline.question("Digite a coordenada: ");
            if (!livres.includes(entrada)) {
                readline.question("Coordenada inválida! Pressione Enter...");
                continue;
            }
            [r, c] = entrada.split(',').map(Number);
        }

        tabuleiro[r][c] = turno;
        if (verificarVitoria(tabuleiro, turno)) {
            limparTela();
            exibirTabuleiro(tabuleiro);
            console.log(`\nFIM DE JOGO! O vencedor é o Jogador ${turno}!`);
            readline.question("\nPressione Enter para voltar...");
            return;
        }

        turno = (turno === "X") ? "O" : "X";
        jogadas++;
    }
    console.log("\nEMPATE! Deu velha.");
    readline.question("\nPressione Enter para voltar...");
}

// Loop Principal
while (true) {
    limparTela();
    exibirMenu();
    let opcao = readline.question("Opção: ");

    if (opcao === "1") jogar(1);
    else if (opcao === "2") jogar(2);
    else if (opcao === "3") exibirRegras();
    else if (opcao.toLowerCase() === 'sair') break;
}