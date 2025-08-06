let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAletorio();
let tentativas = 1;

function mudarNome(seletor, texto){
    let nome = document.querySelector(seletor);
    nome.innerHTML = texto;
    responsiveVoice.speak(texto, "Brazilian Portuguese Female", {rate: 1.2});
}
function exibirMensagemInicial(){
    mudarNome('h1', 'Jogo do número secreto');
    mudarNome('p', 'Escolha um número entre 1 e 10');
}
exibirMensagemInicial()


function verificarChute(){
    let chute = document.querySelector('input').value
    if(chute == numeroSecreto){
        mudarNome('h1', "Você Acertou!")
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`
        mudarNome('p', mensagemTentativas)
        document.getElementById('reiniciar').removeAttribute('disabled')
    }else{
        if(chute < numeroSecreto){
            mudarNome('p','O número secreto é maior que o chute')
        } else{
            mudarNome('p','O número secreto é menor que o chute')
        }
        tentativas++;
        limparCampo()
        
    }
}
function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAletorio();
    limparCampo();
    tentativas = 1

    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true )
}

function gerarNumeroAletorio(){
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1)
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if(quantidadeDeElementosNaLista == numeroLimite){
        listaDeNumerosSorteados = [];
    }
    if(listaDeNumerosSorteados.includes(numeroEscolhido)){
        return gerarNumeroAletorio()
    }else{
        listaDeNumerosSorteados.push(numeroEscolhido);
            console.log(listaDeNumerosSorteados);
        
        return numeroEscolhido;
    }
}