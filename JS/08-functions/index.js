//Funções nomeadas

// function saudacao(Recebendo parametro de quando a função é chamada) {}
// chamando função: saudacao(passando argumento para o parametro)


// sem parametro
function boaNoite() {
    console.log('Boa noite!');
}

boaNoite();
// -------------------------------------------------------------------------------------

//com parametro
function saudacao(nome) {
  console.log(`Bom dia ${nome}!`);
}

saudacao('João');
// -------------------------------------------------------------------------------------

// com varios parametros 
function soma(num1, num2) {
    console.log(num1 + num2);
}

soma(10, 20);
// -------------------------------------------------------------------------------------

// com retorno
function multiplicar(num1, num2) {
    return num1 * num2; // quando a função é chamada, o valor retornado pode ser armazenado em uma variável se necessário
}

const resultado = multiplicar(10, 20); // armazenando o valor retornado na variável resultado
console.log(resultado);



// Outro exemplo de função com retorno
function éPar (numero) {
    return numero % 2 === 0;
}

const numero = éPar(7);

console.log(numero); // false