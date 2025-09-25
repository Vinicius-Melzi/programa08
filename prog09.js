// Criar um programa para converter psi para kgf/m²

let resposta = document.getElementById('resposta')

function principal(){
//let psi = 1, kiloforca = 703.07

let psi = 1
let kgf = 703.07
let psival = Number(document.getElementById('psival').value)

let conversao = (psival * kgf)

    console.log(`O valor de psi é: ${conversao.toFixed(2)}`)
    console.log(`O valor Kgf convertido de psi é: ${psival.toFixed(2)}`)

resposta.innerHTML = ``
resposta.innerHTML += `O valor de psi é: ${psival.toFixed(2)} psi <br>`
resposta.innerHTML += `O valor de kfg convertido é: ${conversao.toFixed(2)} kgf/m²<br>`
}