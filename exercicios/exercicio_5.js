function dinheiro(valor) {
    const redondo = valor.toFixed(2)
    const formatacao = redondo.toLocaleString("pt-BR")
    return `R$ ${formatacao}`
}

console.log(dinheiro(0.3000000004))