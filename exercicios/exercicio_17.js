function planoDeTrabalho(plano, salarioAtual) {
    switch(plano) {
        case 'plano A':
            console.log(((salarioAtual * 10) / 100) + salarioAtual );
            break;
        case 'plano B':
            console.log(((salarioAtual * 15) / 100) + salarioAtual);
            break;
        case 'plano C':
            console.log(((salarioAtual * 20) / 100) + salarioAtual);
            break;
        default: 
            console.log("Plano inválido");
    }
}
planoDeTrabalho('plano C', 1500)