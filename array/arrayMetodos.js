const pilotos = ['Vettel', 'Alonso', 'Raikkonen', 'Massa']
pilotos.pop() // remove o ultimo elemento
console.log(pilotos)

pilotos.push('Verstappen')
console.log(pilotos) // add o ultimo elemento

pilotos.shift() //remove primeiro elemento
console.log(pilotos)

pilotos.unshift('Hamilton') // add primeiro elemento
console.log(pilotos)

// splice pode add e remorer elementos

//add
pilotos.splice(2, 0, 'Bottas', 'Massa')
console.log(pilotos)

//remover
pilotos.splice(3, 1)
console.log(pilotos)

const algunsPilotos1 = pilotos.slice(2) //novo array a partir do indice indicado
console.log(algunsPilotos1)

const algunsPilotos2 = pilotos.slice(1, 4) //novo array a partir do primeiro indice indicado ate o segundo, excluindo o segundo