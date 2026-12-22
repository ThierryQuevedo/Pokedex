# Pokédex | JavaScript + PokéAPI

Uma aplicação web educacional que recria a experiência de consultar uma Pokédex, consumindo uma API REST pública. O objetivo é praticar JavaScript assíncrono, manipulação do DOM e apresentação de dados em uma interface interativa.

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![API REST](https://img.shields.io/badge/API-REST-283640?style=flat-square)

## Funcionalidades

- Pesquisa por nome ou ID de um Pokémon.
- Exibição de nome, número, tipos e sprite animado, quando disponível.
- Navegação entre os registros pelos botões anterior e próximo.
- Alternância entre os sprites de frente e de costas, quando disponíveis.

## Como executar

Não é necessário instalar dependências JavaScript ou configurar um banco de dados.

```bash
git clone https://github.com/ThierryQuevedo/Pokedex.git
cd Pokedex
```

Abra `index.html` no navegador ou sirva o projeto localmente com o Live Server do VS Code. Se tiver Python instalado, também pode executar:

```bash
python -m http.server 8000
```

Acesse http://localhost:8000, pesquise por `pikachu` ou `25` e explore a interface. A consulta à API necessita de conexão com a internet.

## Organização

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Estrutura e elementos da interface |
| `style/style.css` | Estilização visual |
| `script/script.js` | Consulta à API, eventos e atualização do DOM |
| `image/` | Recursos visuais e sonoros |
| `script/api.js` | Experimento anterior, não carregado pela página |

## Próximas melhorias

- Exibir estados de carregamento e mensagens de busca inválida na interface.
- Tratar Pokémon que não possuem sprite animado e oferecer imagem alternativa.
- Melhorar acessibilidade dos controles e adicionar testes.

## Créditos

Projeto de aprendizado, não oficial e sem afiliação com a franquia Pokémon. Os dados e sprites consultados são fornecidos pela [PokéAPI](https://pokeapi.co/). Pokémon e seus personagens pertencem aos respectivos titulares. Ícones da interface: Font Awesome.
