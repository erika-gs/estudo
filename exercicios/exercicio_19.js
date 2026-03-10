function cardapio(codigo, quantidade) {
    switch(codigo) {
        case 100: 
            console.log(`Cachorro Quente, R$${ (3.00 * quantidade).toLocaleString("pt-BR")}`)
            break;
        case 200:
            console.log(`Hambúrguer Simples, R$${ (4.00 * quantidade).toLocaleString("pt-BR")}`)
            break;
        case 300: 
            console.log(`Cheeseburguer, R$${ (5.50 * quantidade).toLocaleString("pt-BR")}`)
            break;
        case 400: 
            console.log(`Bauru, R$${ (7.50 * quantidade).toLocaleString("pt-BR")}`)
            break;
        case 500: 
            console.log(`Refrigerante, R$${ (3.50 * quantidade).toLocaleString("pt-BR")}`)
            break;
        case 600: 
            console.log(`Suco, R$${ (2.80 * quantidade).toLocaleString("pt-BR")}`)
            break;
    }
}

cardapio(100, 1)
cardapio(200, 1)
cardapio(300, 1)
cardapio(400, 1)
cardapio(500, 1)
cardapio(600, 1)