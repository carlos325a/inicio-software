function revisarNumero(numero) {
    if (numero % 2 === 0) {
        return (`${numero} es par`)
    } else {
        return (`${numero} es impar`)
    }
}

console.log(revisarNumero(18));
console.log(revisarNumero(11));
console.log(revisarNumero(209));
console.log(revisarNumero(892));