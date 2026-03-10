function ehDivisivel(numero) {
    const divisao = numero / 3
    return Number.isInteger(divisao)
}
console.log(ehDivisivel(3))