# 🔤 Jogo da Forca no Terminal (CLI)

> Um clássico jogo da forca interativo executado diretamente no terminal, desenvolvido em **Node.js** utilize de recursos modernos como a API `readline/promises` e funções assíncronas (`async/await`).

---

## 📌 Sobre o Projeto

Este projeto consiste em uma implementação simples e eficiente do tradicional **Jogo da Forca** via Interface de Linha de Comando (CLI). O objetivo principal é demonstrar conceitos fundamentais de lógica de programação em JavaScript/Node.js, tais como manipulação de arrays, estruturas de repetição, condicionais, controle de estado e manipulação de entrada e saída de dados de forma assíncrona.

---

## 🚀 Tecnologias Utilizadas

* **[Node.js](https://nodejs.org/):** Ambiente de execução JavaScript no lado do servidor.
* **`readline/promises` (Módulo Nativo do Node.js):** Para captura assíncrona de entradas do usuário no terminal via `async/await`.
* **JavaScript (ES6+):** Utilização de recursos modernos do ecossistema JS.

---

## 🕹️ Como Funciona o Jogo

1. O sistema sorteia aleatoriamente uma palavra secreta a partir de uma lista temática de desenvolvimento (ex: *NODEJS, JAVASCRIPT, BACKEND*).
2. O jogador inicia a partida com **6 vidas**.
3. A cada rodada, a palavra secreta é exibida oculta por traços (`_ _ _ _`).
4. O usuário digita uma letra no terminal:
   * **Acerto:** A letra é revelada nas suas devidas posições na palavra.
   * **Erro:** O jogador perde 1 vida e recebe um alerta.
5. **Condições de término:**
   * **Vitória 🎉:** O jogador descobre todas as letras da palavra secreta.
   * **Derrota ❌:** As vidas chegam a zero.

---

## 🛠️ Como Executar o Projeto

### Pré-requisitos

Antes de começar, certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina (recomendado versão 14 ou superior).

### Passo a Passo

1. **Clone este repositório:**
   ```bash
   git clone [https://github.com/saracmouraa]
   (https://github.com/saracmouraa/Jogo-da-Forca)

   