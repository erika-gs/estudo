function maiorEMenor(array) {
    const max = Math.max(...array)
    const min = Math.min(...array)
    return console.log(`Número máximo: ${max}, Número mínimo: ${min}`)
}
maiorEMenor([10, 5, 7, 3, 1, 3, 11, 20, 6, 9])