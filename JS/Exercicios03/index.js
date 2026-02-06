const campoInput = document.getElementById('pokemon'); // O input onde o usuário digita
const botao = document.getElementById('btn');
const divResultado = document.getElementById('resultado'); // A div para mostrar o texto
const fotoPokemon = document.getElementById('foto-pokemon'); // A img para mostrar a foto

botao.addEventListener('click', async () => { // Criando um evento de clique para o botão

    const nomeBusca = campoInput?.value?.toLowerCase(); // Pegando o valor do input e convertendo para minúsculas, o ponto de interrogação é usado para ter certeza se os valores adicionados realmente existem, impedindo que trave o código.

    if (!nomeBusca) { // Exclamação "!" antes do "nomeBusca" é usado para verificar se o valor é vazio, se estiver vazio, ele deteca um erro junto do alert, isso é usado para impedir que o código "funcione" sem ter funções aplicadas.
        alert("Digite um nome!");
        return;
    }

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nomeBusca}`); // Fazendo a requisição para a API do Pokémon usando o nome digitado
        if (!response.ok) throw new Error('Não encontrado'); // Mesma coisa da linha 10, o propósito é o mesmo.

        const data = await response.json(); // Convertendo a resposta para JSON, o "await" é só o tempo de espera para a resposta da API, sem ele, o código continuaria mesmo sem ter a resposta, o que causaria erros como o valor não ser carregado a tempo.

        divResultado.innerText = `Nome: ${data.name}`; // Isso coloca o nome do Pokémon na div de resultado
        fotoPokemon.src = data.sprites.front_default; // Isso coloca a foto no <img>
        fotoPokemon.alt = data.name;

    } catch (error) { // esse catch é  usado para pegar qualquer erro que possa acontecer durante a requisição, como o Pokémon não ser encontrado ou problemas de conexão, e mostrar uma mensagem amigável para o usuário. (Também evita que o usuario escreva qualquer coisa sem sentido)
        divResultado.innerText = "Pokémon não encontrado!";
        fotoPokemon.src = ""; 
    }
});