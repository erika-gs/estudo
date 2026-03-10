function tipoDoTriangulo(a, b, c) {
    if (a === b && b === c && a === c) {
        return "É Equilátero!"
    } else if (a !== b && b !== c && a !== c) {
        return "É Escaleno!"
    } else if ((a !== b || b !== c || a !== c)) {
        return "É Isósceles!"
    } 
}

console.log(tipoDoTriangulo(5, 5, 5))
console.log(tipoDoTriangulo(3, 4, 4))
console.log(tipoDoTriangulo(7, 9, 13))