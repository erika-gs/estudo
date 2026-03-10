const convenio = function (age) {
    let todosPagam = 100
    if(age <= 10) {
        console.log(todosPagam + 80) 
    } else if( age >= 11 && age <= 30 ) {
        console.log(todosPagam + 50)
    } else if(age >= 31 && age <= 60) {
        console.log(todosPagam + 95)
    } else if(age >= 61) {
        console.log(todosPagam + 130)
    } else {
        console.log('Ops... não foi possível calcular seu plano, tente novamente mais tarde.')
    }
}

convenio(10)
convenio(30)
convenio(35)
convenio(64)
convenio('numero')