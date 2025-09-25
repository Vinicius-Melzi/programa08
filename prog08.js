// um sistema de controle e temperatura está sendo monitorado pelo arduino.
// A escala do sensor de temperatura vai de 0°C até 100°C
// A escala no arduino vai de 0 V até 5V.
// Qual i valor que o programa mostra se o sensor medir 37°C ?

let resposta = document.getElementById('resposta')

function principal(){
    //let tempMaxima = 100, tensaoArduino = 5, tempSensor = 37
    let tempMaxima = Number(document.getElementById('tempMaxima').value)
    let tensaoArduino =Number(document.getElementById('tensaoArduino').value)
    let tempSensor = Number(document.getElementById('tempSensor').value)

    let resArduino = (tensaoArduino * tempSensor) / tempMaxima

    console.log(`O valor da tensão no Arduino é: ${resArduino.toFixed(2)} V`)
    console.log(`Para uma temperatura de ${tempSensor} °C`)


    resposta.innerHTML = ``
    resposta.innerHTML += `O valor da tensão no Arduino é: ${resArduino.toFixed(2)} V <br>`
    resposta.innerHTML += `Para uma temperatura de ${tempSensor} °C <br>`
}

