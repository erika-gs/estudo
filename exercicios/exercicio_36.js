function multiplicacao(num, int) {
    resultado = num.map((acc) => acc * int)
    return resultado
}

function soMaior(numeros, inteiro) {
    filtro = numeros.filter(num => num > 5).map(num => num * inteiro)
    return filtro
} 

console.log(multiplicacao([5, 3, 2, 13], 10))
console.log(soMaior([2, 3, 7, 9], 2))