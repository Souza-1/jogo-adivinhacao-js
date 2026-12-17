function lerInteiro(mensagem) {
    while(true) {
        const entrada = prompt(mensagem);
        if (entrada === null) {
            return null;
        }
        
        const limpo = entrada.trim();
        if (/^-?\d+$/.test(limpo)) {
            return Number(limpo);
        }
        alert("Entrada inválida! Digite um número inteiro (ex: 1, 10, 50)");
    }    
}

function sortearNumero(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function jogarAdvinhacao() {
    let min = lerInteiro("Digite o valor MÍNIMO do intervalo:");
    if (min === null) {
        return;
    }
    
    let max = lerInteiro("Digite o valor MÁXIMO do intervalo:");
    if (max === null) {
        return;
    }
    
    if (min > max) {
        [min, max] = [max, min];
        alert(`Valores invertidos! Ajustei o intervalor para entre ${min} e ${max}.`);
    } else if (min === max) {
        alert(`Mínimo e máximo são iguais (${min}). O número secreto está ${min}!`);
    }

    const numeroSecreto = sortearNumero(min, max);
    let tentativas = 0;

    while(true) {
        const palpite = lerInteiro(`Adivinhe o número entre ${min} e ${max}:`);
        if (palpite === null) {
            alert("Jogo encerrado.")
            return;
        }

        tentativas++

        if (palpite === numeroSecreto) {
            const palavraTentativa = tentativas === 1 ? "tentativa" : "tentativas";
            alert(`Acertou! O número secreto era ${numeroSecreto}. Você precisou de ${tentativas} ${palavraTentativa}`);
            break;
        } else if (palpite < numeroSecreto) {
            alert(`O número secreto é MAIOR que ${palpite}. (Tentativa ${tentativas})`);
        } else {
            alert(`O número secreto é MENOR que ${palpite}. (Tentativa ${tentativas})`);
        }
    }
}

const btnJogar = document.getElementById("btn-jogar");
btnJogar.addEventListener("click", jogarAdvinhacao);