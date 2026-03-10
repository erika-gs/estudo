// // metodo de encapsulamento
// const sequencia = {
//     _valor: 1, // o "_" é uma convenção para mostrar para outros devs que esta variavel que é pretendida a ser utilizada apenas nesse objeto.
//     get valor() { return this._valor++ },
//     set valor(valor) {
//         if(valor > this._valor) {
//             this._valor = valor
//         }
//     }
// }

// console.log(sequencia.valor, sequencia.valor)
// sequencia.valor = 1000
// console.log(sequencia.valor, sequencia.valor)
// sequencia.valor = 900 // não permite voltar atrás/ numeros menores do que ja foram passados, nesse caso
// console.log(sequencia.valor, sequencia.valor)

const obj = { 
    productPrices: [],    
    get total() {
        return this.productPrices.reduce((acc, curr) => acc + curr, 0)
    }
}


obj.productPrices = [10, 20]
console.log(obj.productPrices, obj.total)

obj.productPrices = [10, 20, 30]
console.log(obj.productPrices, obj.total)


