// Gibt das HTML für eine Pokémon-Karte zurück

function getPokemonTemplate(pokemon) {
    return `
            <div class="pokemon_card ${pokemon.types[0].type.name}">
            <span class="pokemon_number">#${pokemon.id}</span>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
        </div>
    `;
}