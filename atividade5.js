//Crie uma função que converta temperaturas de Celsius para Fahrenheit e
//vice-versa, com base em um objeto de entrada.

function converterTemperatura(temp) {
    if (temp.escala === "C") {
        let convertido = temp.valor * 1.8 + 32;
        return `${convertido} °F`;
    } else if (temp.escala === "F") {
        let convertido = (temp.valor - 32) / 1.8;
        return `${convertido} °C`;
    } else {
        return "Escala inválida. Use 'C' para Celsius ou 'F' para Fahrenheit.";
    }
}
console.log(converterTemperatura({ valor: 0, escala: "C" }));
