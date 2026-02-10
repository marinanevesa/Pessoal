# 🕹️ Jogo da Velha

Este repositório contém o protótipo do **Jogo da Velha** desenvolvido para rodar via terminal. O projeto foi criado em duas versões (Python e JavaScript).

## 📁 Estrutura de Arquivos

* **`velha.py`**: Versão em Python (execução direta).
* **`velha.js`**: Versão em Node.js (necessita de dependência).

---

## 🚀 Como Executar

### 🐍 Usando Python

A versão em Python é independente e não precisa de instalações extras.

1. Abra o terminal na pasta onde os arquivos estão salvos.
2. Execute o comando:
```bash
python velha.py

```



### 🟢 Usando JavaScript (Node.js)

A versão em JavaScript requer o ambiente Node.js e a biblioteca `readline-sync` para ler o que é digitado no terminal.

1. No terminal, instale a dependência necessária:
```bash
npm install readline-sync

```


2. Inicie o jogo:
```bash
node velha.js

```



---

## 🎮 Opções do Menu

Ao iniciar qualquer uma das versões, você terá as seguintes opções:

1. **Humano vs Humano**: Dois jogadores jogando no mesmo teclado.
2. **Humano vs Computador**: O jogador (X) enfrenta a máquina (O).
3. **Regras**: Breve explicação de como o jogo funciona.

---

## 📍 Sistema de Coordenadas

Para manter a tela limpa, as coordenadas de referência aparecem apenas na primeira rodada:

| 0,0 | 0,1 | 0,2 |
| --- | --- | --- |
| **1,0** | **1,1** | **1,2** |
| **2,0** | **2,1** | **2,2** |

**Como jogar:** Quando solicitado, digite a coordenada no formato `linha,coluna` (exemplo: `1,1` para o centro do tabuleiro).

---

## 📝 Regras Fixas

* O jogador **X** sempre inicia a partida.
* No modo contra o computador, o **Humano** é sempre o **X**.
* O jogo exibe o vencedor ou empate (velha) ao final da partida.
