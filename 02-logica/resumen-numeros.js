function contarParImpar (numeros) {
    let pares = 0;
    let impares = 0;

    for (const numero of numeros){
        if (numero % 2 === 0) {
            pares++
        } else {
            impares++
        }
    }

    return {pares, impares}
}

const datos = [18, 203, 13, 23, 45, 60, 34, 24, 90];
const resultado = contarParImpar(datos);

console.log(resultado);