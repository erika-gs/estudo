// familia de animais, tipo cachorro, lobo, raposa
function Canine(type, noise) {
    this.type = type     
    this.talk = () => console.log(`${noise}`)
}

Canine.prototype.poop = function() {
    console.log('💩')
}

const dog = new Canine('dog', 'woof')
const wolf = new Canine('wolf', 'auuuuu')
const fox = new Canine('fox', 'aosiuhasuhaskjhas')

console.log(dog)
dog.talk()
dog.poop()

console.log(wolf)
wolf.talk()
wolf.poop()

console.log(fox)
fox.talk()
fox.poop()

