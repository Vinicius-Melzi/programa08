let resposta = document.getElementById('resposta')

function principal(){


let cel = Number(document.getElementById('cel').value)

let fah = (cel * 1.8) + 32

    console.log(`O valor de Graus Celcius é: ${cel.toFixed(2)}`)
    console.log(`O valor de Fahrenheit convertido de Celcius é: ${fah.toFixed(2)}`)

resposta.innerHTML = ``
resposta.innerHTML += `O valor de Graus celcius é: ${cel.toFixed(2)} °C <br>`
resposta.innerHTML += `O valor de Fahrenheit convertido é: ${fah.toFixed(2)} °F <br>`
}


function converter(){

    let respost = document.getElementById('respost')

    let fah1 = Number(document.getElementById('fah1').value)

let cel1 = (fah1 - 32) * 0.5555555555555556

    console.log(`O valor de Fahrenheit é: ${fah1}`)
    console.log(`O valor de Fahrenheit convertido para Celcius é: ${cel1}`)

respost.innerHTML = ``
respost.innerHTML += `O valor de Fahrenheit é: ${fah1} °F <br>`
respost.innerHTML += `O valor de Celcius convertido é: ${cel1} °C <br>`
}