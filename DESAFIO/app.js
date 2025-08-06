let titulo = document.querySelector('h1')
titulo.innerHTML = "Hora do Desafio"

function clicarBotaoConsole(){
    console.log("O botão foi clicado!")
}
function clicarBotaoAlert(){
    console.log("Eu amo JS")
}
function clicarBotaoPrompt(){
    let cidade = prompt("Digite o nome de uma cidade\n")
    alert(`Estive em ${cidade} e lembrei de você`)
}
function clicarBotaoSoma(){
    let num1 = prompt("Digite um número\n")
    let num2 = prompt("Digite outro número\n")
    num1 = Number(num1)
    num2 = Number(num2)
    soma = num1 + num2
    alert(`O número escolhido é ${soma}`)
}