//Criar uma função que exibe "Olá, mundo!" no console.
function helloWorld(){
    console.log("Olá, Mundo!")
}
helloWorld()
//Criar uma função que recebe um nome como parâmetro e exibe "Olá, [nome]!" no console.
function olaNome (nome){
    console.log(`Olá, ${nome}`)
}
let nome = prompt("Diga seu nome\n-> ")
olaNome(nome)
//Criar uma função que recebe um número como parâmetro e retorna o dobro desse número.
function dobro (num){
    return num * 2
}
//Criar uma função que recebe três números como parâmetros e retorna a média deles.
function media (a,b,c){
    return (a+b+c)/3 
}
//Criar uma função que recebe dois números como parâmetros e retorna o maior deles.
function numeroMaior(a,b){
    let maior = a
    if(maior < b){
        maior = b
    }
    return maior
}
//Criar uma função que recebe um número como parâmetro e retorna o resultado da multiplicação desse número por ele mesmo
function quadrado(num){
    return num * num
}