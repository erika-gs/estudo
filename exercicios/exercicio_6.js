// resposta do gabarito:
function jurosSimples (capitalInicial, taxa, tempo) {
    return capitalInicial + (capitalInicial * taxa * tempo)
}

function jurosCompostos (capitalInicial, taxa, tempo) {
    return capitalInicial * (1 + taxa) ** tempo
}

console.log(jurosSimples(100, 10/100, 2));
console.log(jurosCompostos(100, 10/100, 2));

// minha resposta:
/*const jurosSimples = function (capInicial, taxa) {
    resultado = capInicial + taxa
    return console.log(resultado)
}

jurosSimples(500, 20)

function jurosComp(capInicial, taxa, temp) {
    resultado = capInicial + (taxa * temp)
    return console.log(resultado)
}

jurosComp(500, 20, 4)*/
