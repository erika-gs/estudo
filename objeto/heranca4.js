function MeuObjeto() {} // fabrica de object vazio
// console.log(MeuObjeto.prototype)

const obj1 = new MeuObjeto // criando novo object do tipo MeuObjeto 
const obj2 = new MeuObjeto // criando novo object do tipo MeuObjeto
// console.log(obj1.__proto__ === obj2.__proto__)
// console.log(MeuObjeto.prototype === obj1.__proto)


MeuObjeto.prototype.nome = 'Anônimo' // agora todas instancias de MeuObjeto tem uma propriedade nome com valor anonimo
MeuObjeto.prototype.falar = function() { // agora todas instancias de MeuObjeto tem uma função falar
    console.log(`Bom dia! Meu nome é ${this.nome}!`)
}

console.log(obj1.nome)
obj1.falar()
console.log(obj2.nome)
obj2.falar()

// obj1.falar()

// obj2.nome = 'Rafael'
// obj2.falar()

// const obj3 = {}
// obj3.__proto__ = MeuObjeto.prototype
// obj3.nome = 'Obj3'
// obj3.falar()

// Resumindo a loucura...
// console.log((new MeuObjeto).__proto__ == MeuObjeto.prototype)
// console.log(MeuObjeto.__proto__ === Function.prototype)
// console.log(Function.prototype.__proto__ === Object.prototype)
// console.log(Object.prototype.__proto__ === null)
