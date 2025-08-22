//Crie uma função que receba um objeto com nome e idade, e diga se a pessoa é
//maior de idade ou não.

function verificarIdade(nome, idade){
    if (idade >= 18) {
        return `${nome} é maior de idade`
    } else {
        return `${nome} é menor de idade`
    }
}
console.log(verificarIdade("Natalia", 21));