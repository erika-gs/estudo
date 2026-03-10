function numerosNegativos(int) {
    return int.filter(i => i < 0 ).length;
}

const resultado = numerosNegativos([10, 5, -7, 3, -1, 3, -11, -20, 6, 9])
console.log(resultado)