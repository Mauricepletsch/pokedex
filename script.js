let offset = 0;
let allPokemons = [];

// Holt die Liste der ersten 40 Pokémon 
// und ruft dann für jedes die Details ab<

async function getPokemons() {
    document.getElementById('loadMoreButton').classList.add('d_none');
    document.getElementById('loadingScreen').classList.remove('d_none');
    let container = document.getElementById('pokemonContainer');
    container.innerHTML = '';
    let response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=40&offset=${offset}`);
    let responseJson = await response.json();
    console.log(responseJson);

    for (let i = 0; i < responseJson.results.length; i++) {
        let pokemonResponse = await fetch(responseJson.results[i].url);
        let pokemonJson = await pokemonResponse.json();
        allPokemons.push(pokemonJson);
        container.innerHTML += getPokemonTemplate(pokemonJson);
    }

    document.getElementById('loadingScreen').classList.add('d_none');
    document.getElementById('loadMoreButton').classList.remove('d_none');
}

// Erhöht den Startwert um 40 und lädt neu
function loadMore() {
    offset = offset + 40;
    getPokemons();
}

// Sucht in allen Pokémon die geladen sind

function searchPokemon() {
    let searchText = document.getElementById('searchInput').value;
    if (searchText.length < 3) {
        showAllPokemons();
        return;
    }
    showSearchResults(searchText);
}

function showAllPokemons() {
    let container = document.getElementById('pokemonContainer');
    container.innerHTML = '';
    for (let i = 0; i < allPokemons.length; i++) {
        container.innerHTML += getPokemonTemplate(allPokemons[i]);
    }
}

function showSearchResults(searchText) {
    let container = document.getElementById('pokemonContainer');
    container.innerHTML = '';
    for (let i = 0; i < allPokemons.length; i++) {
        if (allPokemons[i].name.includes(searchText)) {
            container.innerHTML += getPokemonTemplate(allPokemons[i]);
        }
    }
    if (container.innerHTML == '') {
        container.innerHTML = getNotFoundTemplate();
    }
}