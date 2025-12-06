const pokemon = "pikachu";
async function buscarDadosDoPokemon() {
    const url = 'https://pokeapi.co/api/v2/pokemon/'+pokemon;

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error(`Erro HTTP! Status: ${resposta.status}`);
        }
        const dados = await resposta.json();
        //consulta API

        //pokedex
        const rotate = document.querySelector(".rotate");
        const imgP = document.querySelector(".pokemonImg");
        const nomeP = document.querySelector(".pokemonName");
        nomeP.innerText = dados.name+" - "+dados.id;
        imgP.src = dados["sprites"]["versions"]['generation-v']["black-white"]["animated"]["front_default"];
        
        rotate.addEventListener("click", ({
            imgP.src = dados["sprites"]["versions"]['generation-v']["black-white"]["animated"]["back_default"];

        }))

    } catch (erro) {
        console.error("Ocorreu um erro ao buscar os dados:", erro);
    }
}

buscarDadosDoPokemon();