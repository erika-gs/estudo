// de 4 em 4 é ano bissexto
// de 100 em 100 não é ano bissexto
// de 400 em 400 é ano bissexto
// prevalecem as ultimas regras sobre as primeiras

function anoBi(ano) {
    let multiploDe4 = Number.isInteger(ano / 4);
    let multiploDe100 = Number.isInteger(ano / 100);
    let multiploDe400 = Number.isInteger(ano / 400);
    if(multiploDe400 && multiploDe100 || multiploDe4 === true) {
        return true
    } else {
        return false
    }

}

console.log(anoBi(2000))
console.log(anoBi(2024))
console.log(anoBi(2026))
console.log(anoBi(2002))