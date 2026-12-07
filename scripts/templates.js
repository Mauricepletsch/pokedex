// Gibt das HTML für eine Pokémon-Karte zurück

function getPokemonTemplate(pokemon) {
    let typesHtml = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        typesHtml += getTypeTemplate(pokemon.types[i].type.name);
    }
    return `
            <div class="pokemon_card ${pokemon.types[0].type.name}" onclick="openOverlay(${pokemon.id})">
            <span class="pokemon_number">#${pokemon.id}</span>
            <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}" data-id="card-image">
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

    let previousId = pokemon.id - 1;
    let nextId = pokemon.id + 1;

    return `
        <div class="overlay_content ${pokemon.types[0].type.name}" onclick="event.stopPropagation()">
            <div class="overlay_top">
                <span class="pokemon_number">#${pokemon.id}</span>
                <button onclick="closeOverlay()" aria-label="Close" data-id="close-dialog-button">X</button>
            </div>
            <h2 data-id="overlay-pokemon-name">${pokemon.name}</h2>
            <div class="type_list">${typesHtml}</div>
            <div class="overlay_arrows">
                <button onclick="openOverlay(${previousId})" aria-label="Previous Pokémon" data-id="prev-button">←</button>
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}" data-id="dialog-image">
                <button onclick="openOverlay(${nextId})" aria-label="Next Pokémon" data-id="next-button">→</button>
            </div>
            <p>Height: ${pokemon.height}</p>
            <p>Weight: ${pokemon.weight}</p>
            ${getStatsHtml(pokemon)}
        </div>
    `;
}

// öffnet Overlay Card mit klick und schließt bei X
// versteckt Overlay 

function openOverlay(id) {
    for (let i = 0; i < allPokemons.length; i++) {
        if (allPokemons[i].id == id) {
            document.getElementById('overlayCard').innerHTML = getOverlayTemplate(allPokemons[i]);
        }
    }
    document.getElementById('overlay').classList.remove('d_none');
    document.getElementById('pageBody').classList.add('no_scroll');
}

function closeOverlay() {
    document.getElementById('overlay').classList.add('d_none');
    document.getElementById('pageBody').classList.remove('no_scroll');
}



function getStatsHtml(pokemon) {
    let statsHtml = '';
    for (let i = 0; i < pokemon.stats.length; i++) {
        statsHtml += `<p>${pokemon.stats[i].stat.name}: ${pokemon.stats[i].base_stat}</p>`;
    }
    return statsHtml;
}

function getNotFoundTemplate() {
    return `<p data-id="not-found">No Pokémon found.</p>`;
}