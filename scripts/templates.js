// Gibt das HTML für eine Pokémon-Karte zurück

function getPokemonTemplate(pokemon) {
            let typesHtml = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        typesHtml += getTypeTemplate(pokemon.types[i].type.name);
    }
    return `
            <div class="pokemon_card ${pokemon.types[0].type.name}" onclick="openOverlay(${pokemon.id})">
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

// HTML für große Karte Overlay

function getOverlayTemplate(pokemon) {
    let typesHtml = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        typesHtml += getTypeTemplate(pokemon.types[i].type.name);
    }
    return `
        <div class="overlay_content ${pokemon.types[0].type.name}">
            <button onclick="closeOverlay()">X</button>
            <span class="pokemon_number">#${pokemon.id}</span>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
            <h2>${pokemon.name}</h2>
            <div class="type_list">${typesHtml}</div>
            <p>Height: ${pokemon.height}</p>
            <p>Weight: ${pokemon.weight}</p>
        </div>
    `;
}

function openOverlay(id) {
    document.getElementById('overlayCard').innerHTML = getOverlayTemplate(allPokemons[id - 1]);
    document.getElementById('overlay').classList.remove('d_none');
}

function closeOverlay() {
    document.getElementById('overlay').classList.add('d_none');
}