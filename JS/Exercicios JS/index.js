function media (a, b, c) {
    return (a + b + c)/ 3;
}

let resultado = media(3, 10, 5);
console.log(resultado);

function exibirResultado (resultado) {
    if (resultado >= 7 && resultado <= 10) {
        console.log("Aprovado");
    } else if (resultado >= 5 && resultado <= 6.9) {
        console.log("Recuperação");
    } else if (resultado >= 0 && resultado <= 4.9) {
        console.log("Reprovado");
    } else {
        console.log("Nota Inválida");
    }
}

exibirResultado (resultado);



    