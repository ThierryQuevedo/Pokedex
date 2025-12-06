const pesquisar = document.querySelector(".pesquisar");
const rotate = document.querySelector(".rotate");
const inputPokemon = document.querySelector(".inputPokemon");
const imgP = document.querySelector(".pokemonImg");
const nomeP = document.querySelector(".pokemonName");
const idP = document.querySelector(".pokemonId");
const framesTipos = document.querySelectorAll(".frameType");
const textosTipos = document.querySelectorAll(".type");
const setaDireita = document.querySelector('.fa-angle-right');
const setaEsquerda = document.querySelector('.fa-angle-left');
let dados;
let idAtual;

framesTipos[0].classList.add("off");
framesTipos[1].classList.add("off");

function exibirDados(dados) {
  nomeP.innerText = dados.name;
  idP.innerText = "#"+dados.id;
  idAtual = dados.id;
  imgP.src = dados["sprites"]["versions"]["generation-v"]["black-white"]["animated"]["front_default"];
  framesTipos.forEach(frame => {
    frame.className = 'frameType'; 
    frame.style.display = 'none';  
  });
  textosTipos.forEach(texto => texto.textContent = '');
  const tipo1 = dados.types[0].type.name;
  let tipo2 = null;
  if (dados.types.length > 1) {
    tipo2 = dados.types[1].type.name;
  }

  framesTipos[0].classList.add(tipo1);
  textosTipos[0].textContent = tipo1.charAt(0).toUpperCase() + tipo1.slice(1);
  framesTipos[0].style.display = 'flex'; 


  if (tipo2) {
    framesTipos[1].classList.add(tipo2);
    framesTipos[1].classList.remove("off");
    textosTipos[1].textContent = tipo2.charAt(0).toUpperCase() + tipo2.slice(1);
    framesTipos[1].style.display = 'flex';
     
  } else {
    framesTipos[1].style.display = 'none';
  }
}


inputPokemon.addEventListener("keydown", async function(event) {
  if (event.key === "Enter") {
    const pokemon = inputPokemon.value;
    dados = await buscarDadosDoPokemon(pokemon);
    if (dados) exibirDados(dados);
  }
})

pesquisar.addEventListener("click", async function() {
  const pokemon = inputPokemon.value.toLowerCase();
  dados = await buscarDadosDoPokemon(pokemon);
  if (dados) exibirDados(dados);
});

rotate.addEventListener("click", function() {
  if (!dados) return;
  const front = dados["sprites"]["versions"]["generation-v"]["black-white"]["animated"]["front_default"];
  const back = dados["sprites"]["versions"]["generation-v"]["black-white"]["animated"]["back_default"];
  
  if (imgP.src === back) {
    imgP.src = front;
  } else {
    imgP.src = back;
  }
});
setaEsquerda.addEventListener("click", async () => {
 if (!idAtual) return; 

 let novoId = idAtual - 1;
 if(novoId <= 0){
  console.log("Primeiro Pokémon.");
  return; 
 }

 const novosDados = await buscarDadosDoPokemon(novoId);

 if (novosDados) {
   
    dados = novosDados;

  exibirDados(dados); 
    
 } else {
    
    console.log(`Não foi possível buscar o Pokémon com ID ${novoId}.`);
  }
});
setaDireita.addEventListener("click", async () => {
 if (!idAtual) return;

 let novoId = idAtual + 1;

 const novosDados = await buscarDadosDoPokemon(novoId);
 if (novosDados) {
    dados = novosDados;
  exibirDados(dados);

 } else {
    console.log(`Não foi possível buscar o Pokémon com ID ${novoId}.`);
  }
});

async function buscarDadosDoPokemon(pokemon) {
  let termoBusca;
   if (typeof pokemon === 'string') {
  termoBusca = pokemon.toLowerCase();
 } else if (typeof pokemon === 'number') {
  termoBusca = pokemon; 
 } else {
      console.error("Tipo de dado inválido para busca.");
      return null;
  } 
 let url = "https://pokeapi.co/api/v2/pokemon/" + termoBusca;
 try {
  const resposta = await fetch(url);
  if (!resposta.ok) {
   console.error("Pokémon não encontrado ou erro no HTTP.");
   return null;
  }
  return await resposta.json();
 } catch (erro) {
  console.error("Ocorreu um erro ao buscar os dados:", erro);
 }
}