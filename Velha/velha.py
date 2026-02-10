import os
import random

def limpar_tela():
    os.system('cls' if os.name == 'nt' else 'clear')

def exibir_menu():
    print("==========================")
    print("      JOGO DA VELHA")
    print("==========================")
    print("escolha a opção:")
    print("1 - Humano vs Humano")
    print("2 - Humano vs Computador")
    print("3 - Regras")
    print("==========================")

def exibir_regras():
    limpar_tela()
    print("--- REGRAS DO JOGO ---")
    print("1. O objetivo é alinhar três símbolos iguais (X ou O).")
    print("2. O jogador 'X' sempre começa.")
    print("3. Em partidas contra a máquina, você é o 'X'.")
    input("\nPressione Enter para voltar ao menu...")

def inicializar_tabuleiro():
    return [[" " for _ in range(3)] for _ in range(3)]

def exibir_tabuleiro(tabuleiro, mostrar_guia=False):
    if mostrar_guia:
        print("\nCOORDENADAS DE REFERÊNCIA:")
        print(" 0,0 | 0,1 | 0,2 ")
        print("---------------")
        print(" 1,0 | 1,1 | 1,2 ")
        print("---------------")
        print(" 2,0 | 2,1 | 2,2 \n")
    
    print(f" {tabuleiro[0][0]} | {tabuleiro[0][1]} | {tabuleiro[0][2]} ")
    print("-----------")
    print(f" {tabuleiro[1][0]} | {tabuleiro[1][1]} | {tabuleiro[1][2]} ")
    print("-----------")
    print(f" {tabuleiro[2][0]} | {tabuleiro[2][1]} | {tabuleiro[2][2]} ")

def verificar_vitoria(t, p):
    # Linhas, Colunas e Diagonais
    for i in range(3):
        if all([t[i][j] == p for j in range(3)]) or all([t[j][i] == p for j in range(3)]):
            return True
    if (t[0][0] == t[1][1] == t[2][2] == p) or (t[0][2] == t[1][1] == t[2][0] == p):
        return True
    return False

def listar_coordenadas_livres(tabuleiro):
    livres = []
    for r in range(3):
        for c in range(3):
            if tabuleiro[r][c] == " ":
                livres.append(f"{r},{c}")
    return livres

def jogar(modo):
    tabuleiro = inicializar_tabuleiro()
    turno = "X"
    jogadas = 0
    guia = True # Mostra as coordenadas apenas no início

    while jogadas < 9:
        limpar_tela()
        exibir_tabuleiro(tabuleiro, guia)
        guia = False # Desativa após a primeira exibição
        
        livres = listar_coordenadas_livres(tabuleiro)
        print(f"\nJogador {turno}, sua vez!")
        print(f"Coordenadas disponíveis: {', '.join(livres)}")

        if modo == 2 and turno == "O":
            # Turno do computador
            coord = random.choice(livres)
            r, c = map(int, coord.split(','))
            print(f"Computador escolheu: {coord}")
        else:
            # Turno humano
            try:
                entrada = input("Digite a coordenada (ex: 0,1): ")
                if entrada not in livres:
                    input("Coordenada inválida! Tente novamente...")
                    continue
                r, c = map(int, entrada.split(','))
            except ValueError:
                continue

        tabuleiro[r][c] = turno
        if verificar_vitoria(tabuleiro, turno):
            limpar_tela()
            exibir_tabuleiro(tabuleiro)
            print(f"\nFIM DE JOGO! O jogador '{turno}' venceu!")
            input("\nPressione Enter para voltar ao menu...")
            return

        turno = "O" if turno == "X" else "X"
        jogadas += 1

    limpar_tela()
    exibir_tabuleiro(tabuleiro)
    print("\nEMPATE! Deu velha.")
    input("\nPressione Enter para voltar ao menu...")

# Loop Principal
while True:
    limpar_tela()
    exibir_menu()
    opcao = input("Opção: ")

    if opcao == "1":
        jogar(modo=1)
    elif opcao == "2":
        jogar(modo=2)
    elif opcao == "3":
        exibir_regras()
    else:
        print("Opção inválida!")