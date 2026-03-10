function mediaAritmetica(int) {
    const soma = int.reduce((acc, act) => acc + act, 0);
    return soma / int.length
}

console.log(mediaAritmetica([1, 2, 3, 4, 5]))