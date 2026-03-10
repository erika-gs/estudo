//minha resposta:
Number.prototype.entre = function (inicio, fim) {
    return this >= inicio && this <= fim
}

function resultado(notas) {
    if( notas.entre(0.0, 4.9)) {
        console.log('D')
    } else if( notas.entre(5.0, 6.9)) {
        console.log('C')
    } else if( notas.entre(7.0, 8.9)) {
        console.log('B')
    } else if (notas.entre(9.0, 10.0)) {
        console.log('A')
    } else {' Nota inválida'}
}

resultado(9)

/*function conceituarNotas(notas) {
    let conceitos = []
    for(let i = 0; i < notas.length; i++) {
        if(notas[i]>=0 && notas[i]<=4.9){
            conceitos.push('D')
        } else if(notas[i]>=5 && notas[i]<=6.9) {
            conceitos.push('C')            
        } else if(notas[i]>=7 && notas[i]<=8.9) {
            conceitos.push('B')
        } else if(notas[i]>=9 && notas[i]<=10){
            conceitos.push('A')
        } else {
            conceitos.push('Nota inválida')       
       }
    }
    return conceitos
}

let notas = [10, 13, 9, 8.2, 2.5, 7.7, 6.8]
let vetorConceitos = conceituarNotas(notas)

console.log(vetorConceitos)*/




