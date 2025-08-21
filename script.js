const btnLista = document.getElementById("btn-criar-lista")
const btnMenor = document.getElementById("btn-menor")
const btnMaior = document.getElementById("btn-maior")
const btnAcertou = document.getElementById("btn-acertou")
const saida = document.getElementById('saida')

let arr = []
let esquerda = 0
let direita = 0
let meio = 0

btnLista.addEventListener('click', () => {
    const input = document.getElementById("numero-input")
    const limite = parseInt(input.value)

    if(isNaN(limite) || limite <= 0){
        alert("Digite um número maior que 0")
        input.focus()
        return
    }

    arr = []
    for(let i = 1; i <= limite; i++){
        arr.push(i)
    }
    esquerda = 0
    direita = arr.length - 1
    fazerChute()
    
})

function fazerChute(){
    if(esquerda > direita){
        return
    }
    meio = Math.floor((esquerda + direita) / 2)
    const chute = arr[meio]
    saida.innerHTML = `Meu chute é: <strong>${chute}</strong>`
}


btnMenor.addEventListener("click", () => {
    direita = meio - 1
    fazerChute()
})

btnMaior.addEventListener("click", () => {
    esquerda = meio + 1
    fazerChute()
})

btnAcertou.addEventListener("click", () => {
    saida.innerHTML = `🎉 Acertei! O número é <strong>${arr[meio]}</strong>`
})