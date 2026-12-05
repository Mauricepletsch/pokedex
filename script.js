let offset = 0;

// Holt die Liste der ersten 40 Pokémon 
// und ruft dann für jedes die Details ab<

async function getPokemons() {
    document.getElementById('loadMoreButton').classList.add('d_none');
    document.getElementById('loadingScreen').classList.remove('d_none');
    let container = document.getElementById('pokemonContainer');
    container.innerHTML = '';

    // Fragt die PokeAPI nach 40 Pokémon 
    // (limit = wie viele, offset = ab welchem)
    // und wandelt in Javascript Objekt um

    let response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=40&offset=${offset}`);
    let responseJson = await response.json();
    console.log(responseJson);

    // geht alle einträge (40) aus de results durch

    for (let i = 0; i < responseJson.results.length; i++) {
        let pokemonResponse = await fetch(responseJson.results[i].url);
        let pokemonJson = await pokemonResponse.json();
        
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

