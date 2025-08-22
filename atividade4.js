//4. Implemente uma função calculadora(a, b, operação) que realiza as
//operações +, -, * e /.

function calculadora(a, b, operacao){
    if (operacao === "/" && b === 0) {
        return "Erro: divisão por zero não é permitida";
    }

    switch (operacao) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return a / b;
        default:
            return "Operação inválida";
    }
}
console.log(calculadora(10, 5, "+"));
console.log(calculadora(10, 5, "-"));
console.log(calculadora(10, 5, "*"));
console.log(calculadora(10, 5, "/")); 
console.log(calculadora(10, 0, "/"));
console.log(calculadora(10, 5, "%")); 