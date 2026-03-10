// minha resposta:
function vetores(a, b) {
    a[0] = a[0] + b[0]
    b[0] = a[0] - b[0]
    a[0] = a[0] - b[0]
    return console.log(a , b)
}
vetores([1, 2, 3], [4, 5, 6])

//resposta gabarito
/*function trocaValores(vetorA, vetorB) {
    if (vetorA.length == vetorB.length) {
        for(let i = 0; i < vetorA.length; i++){
            vetorA[i] = vetorA[i] + vetorB[i]
            vetorB[i] = vetorA[i] - vetorB[i]
            vetorA[i] = vetorA[i] - vetorB[i]
        }
    } else {
        return 'Vetores de tamanhos diferentes.'
    }

    console.log('Novo vetor A: ' + vetorA)
    console.log('Novo vetor B: ' + vetorB)
}

let vetorA = [1, 2, 3]
let vetorB = [4, 5, 6]

trocaValores(vetorA, vetorB)*/
