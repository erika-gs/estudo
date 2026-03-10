function teste1(num) {
    if(num > 7)
        console.log(num) //sem as chaves o if pega a primeira sentença que vier
    
    console.log("Final")
}

teste1(6)
teste1(8)

function teste2(num) {
    if(num > 7); { //cuidado com ';', não usar com as estruturas de controle
        console.log(num)
    }
}

teste2(6)
teste2(8)