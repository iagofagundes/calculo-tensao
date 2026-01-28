// V = Tensão 
// R = Resistência 
// I = Corrente

function calcularTensao(resistencia, corrente){
    return resistencia * corrente
}

let resposta = document.getElementById('resposta')
let calcular = document.getElementById('calcular')

calcular.addEventListener('click', ()=>{

    let resistencia = Number(document.getElementById('resistencia').value)
    let corrente = Number(document.getElementById('corrente').value)

    let tensao = 0.0


    tensao = calcularTensao(resistencia, corrente)
    console.log(`a tensão é: ${tensao.toFixed(3)}`)

    resposta.innerHTML = ``
    resposta.innerHTML += `O valor da tensão é de: ${tensao.toFixed(3)}`

})


