const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');

const rl = readline.createInterface({ input, output});

async function iniciarJogo() {
    const  palavras = ["BACKEND", "NODEJS", "JAVASCRIPT", "EXPRESS", "SERVIDOR", "TERMINAL"];

    const indiceAleatorio = Math.floor(Math.random() * palavras.length);
    const palavraSecreta = palavras[indiceAleatorio];

    let letrasDescobertas = Array(palavraSecreta.length).fill("_");
    let jogoRodando = true;

    let vidas = 6;

    console.log("=== Bem-vindo ao Jogo da Forca ===");

    while (jogoRodando) { 
//for = a qtde de vezes da repetição
//while = executa o codigo se a condição for verdadeira 
//do while = executa ao menos uma vez antes de checar
        console.log(`\nPalavra atual: ${letrasDescobertas.join(" ")}`);//a crase `` serve para misturar o texto com comando
        
        const chute = (await rl.question("Digite uma letra: ")).toUpperCase();//toUpper converte a letra para maiuscula
        let acertou = false;

        for (let i= 0; i < palavraSecreta.length; i++) {
            if (palavraSecreta[i] === chute){ 
// = atribuição
// == verificar se são iguais no valor
// === verificar se são iguais em valor e tipo
                letrasDescobertas[i] = chute;
                acertou = true;                    
            }
        }

        if (!acertou){
                console.log("[X] Letra incorreta!");
                vidas--;
    }

        if (!letrasDescobertas.includes("_")) {
            console.log(`\n[VITORIA] Parabéns! Você descobriu a palavra: ${palavraSecreta}`);
            jogoRodando = false;
        }

        if (vidas === 0) {
            console.log(`\n[FIM DE JOGO] A palavra correta era: ${palavraSecreta}`);
            jogoRodando = false;
        }
      }
    rl.close();
}
iniciarJogo(); 
