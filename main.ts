let velocidadeAlta = 1023  // Velocidade máxima (PWM)
let velocidadeBaixa = 300  // Velocidade reduzida
let estado = true          // Alterna entre alta e baixa

basic.forever(function () {
    if (estado) {
        pins.analogWritePin(AnalogPin.P0, velocidadeAlta)
        basic.showString("Alta")
    } else {
        pins.analogWritePin(AnalogPin.P0, velocidadeBaixa)
        basic.showString("Baixa")
    }
    estado = !estado
    basic.pause(30000) // Pausa de 30 segundos
})
