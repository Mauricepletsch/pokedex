
// Holt die Liste der ersten 40 Pokémon 
// und ruft dann für jedes die Details ab<

async function getPokemons() {
    let container = document.getElementById('pokemonContainer');
    container.innerHTML = '';

    // Fragt die PokeAPI nach 40 Pokémon 
    // (limit = wie viele, offset = ab welchem)
    // und wandelt in Javascript Objekt um

    let response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=40&offset=0");
    let responseJson = await response.json();
    console.log(responseJson);

    // geht alle einträge (40) aus de results durch

    for (let i = 0; i < responseJson.results.length; i++) {
        let pokemonResponse = await fetch(responseJson.results[i].url);
        let pokemonJson = await pokemonResponse.json();
        console.log(pokemonJson);
        container.innerHTML += getPokemonTemplate(pokemonJson);
    }
}

