// Gibt das HTML für eine Pokémon-Karte zurück

function getPokemonTemplate(pokemon) {
            let typesHtml = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        typesHtml += getTypeTemplate(pokemon.types[i].type.name);
    }
    return `
            <div class="pokemon_card ${pokemon.types[0].type.name}">
            <span class="pokemon_number">#${pokemon.id}</span>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
            <div class="type_list">${typesHtml}</div>
        </div>
    `;
}

// HTML für´n Typ-Schild 

function getTypeTemplate(typeName) {
    return `
        <span class="type_chip ${typeName}">
            <span class="type_dot"></span>
            ${typeName}
        </span>
    `;
}