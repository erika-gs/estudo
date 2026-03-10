//resposta gabarito:
function calcularValor(mes, valor){
    if(mes > 0 && mes < 13) {
        atraso = mes - 1
        return (valor * ((1 + (5/100))**atraso)).toFixed(2)
    } else {
        return 'Mês inválido.'
    }
}

console.log(calcularValor(4, 100))

/* minha resposta:
   function anuidade(int) {
    const valor = 150
    switch (int) {
        case 1:
            console.log('Janeiro:', valor);
            break;
        case 2: 
            console.log('Fevereiro:', valor + (0.5 * valor));
            break;
        case 3: 
            console.log('Março:', valor + (1.0 * valor));
            break;
        case 4: 
            console.log('Abril:', valor + (1.5 * valor));
            break;      
        case 5: 
            console.log('Maio:', valor + (2.0 * valor));
            break;                  
        case 6: 
            console.log('Junho:', valor + (2.5 * valor));
            break;
        case 7: 
            console.log('Julho:', valor + (3.0 * valor));
            break;
        case 8: 
            console.log('Agosto:', valor + (3.5 * valor));
            break;
        case 9: 
            console.log('Setembro:', valor + (4.0 * valor));
            break;
        case 10: 
            console.log('Outubro:', valor + (4.5 * valor));
            break;
        case 11: 
            console.log('Novembro:', valor + (5.0 * valor));
            break;
        case 12: 
            console.log('Dezembro:', valor + (5.5 * valor));
            break;
    }
}
anuidade(9)*/