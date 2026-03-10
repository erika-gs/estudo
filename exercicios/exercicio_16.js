function operacao(a, sinal, b) {
    switch(sinal) {
        case '+':
        console.log(a + b);
        break;
        case '-':
        console.log(a - b);
        break;
        case '*':
        console.log(a * b);
        break;
        case '/':
        console.log(a / b);
        break;
        default:
        console.log("Inválido");
    }
}
operacao(35, "+", 45)
