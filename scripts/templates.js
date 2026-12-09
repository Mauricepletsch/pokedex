// Gibt das HTML für eine Pokémon-Karte zurück
function getPokemonTemplate(pokemon) {
    let typesHtml = '';
    for (let i = 0; i < pokemon.types.length; i++) {
        typesHtml += getTypeTemplate(pokemon.types[i].type.name);
    }
    return `
        <li>
            <div class="pokemon_card ${pokemon.types[0].type.name}" onclick="openOverlay(${pokemon.id})" role="button" aria-label="Open ${pokemon.name}" data-id="card">
                <span class="pokemon_number">#${pokemon.id}</span>
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}" data-id="card-image">
                <h2>${pokemon.name}</h2>
                <div class="type_list">${typesHtml}</div>
            </div>
        </li>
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
        <div class="overlay_content ${pokemon.types[0].type.name}" onclick="event.stopPropagation()" data-id="overlay-pokemon-name">
            <div class="overlay_top">
                <span class="pokemon_number">#${pokemon.id}</span>
                <button onclick="closeOverlay()" aria-label="Close" data-id="close-dialog-button">X</button>
            </div>
            <h2>${pokemon.name}</h2>
            <div class="type_list">${typesHtml}</div>
            <div class="overlay_arrows">
                <button onclick="openOverlay(${previousId})" aria-label="Previous Pokémon" data-id="prev-button">←</button>
                <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}" data-id="dialog-image">
                <button onclick="openOverlay(${nextId})" aria-label="Next Pokémon" data-id="next-button">→</button>
            </div>
            <div class="tab_buttons">
                <button id="aboutButton" class="tab_active" onclick="showTab('aboutTab', 'aboutButton')" aria-label="Show about">About</button>
                <button id="statsButton" onclick="showTab('statsTab', 'statsButton')" aria-label="Show stats">Stats</button>
            </div>
            <div id="aboutTab">${getAboutHtml(pokemon)}</div>
            <div id="statsTab" class="d_none">${getStatsHtml(pokemon)}</div>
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
        statsHtml += getStatTemplate(pokemon.stats[i].stat.name, pokemon.stats[i].base_stat);
    }
    return statsHtml;
}

function getNotFoundTemplate() {
    return `<p data-id="not-found">No Pokémon found.</p>`;
}

function getStatTemplate(statName, statValue) {
    return `
        <div class="stat_row">
            <span class="stat_name">${statName}</span>
            <span class="stat_value">${statValue}</span>
            <div class="stat_track">
                <div class="stat_fill" style="width: ${statValue}px"></div>
            </div>
        </div>
    `;
}

function showTab(tabId, buttonId) {
    document.getElementById('aboutTab').classList.add('d_none');
    document.getElementById('statsTab').classList.add('d_none');
    document.getElementById('aboutButton').classList.remove('tab_active');
    document.getElementById('statsButton').classList.remove('tab_active');
    document.getElementById(tabId).classList.remove('d_none');
    document.getElementById(buttonId).classList.add('tab_active');
}

function getAboutHtml(pokemon) {
    return `
        <div class="about_list">
            <div class="about_box"><span>Height</span><p>${pokemon.height}</p></div>
            <div class="about_box"><span>Weight</span><p>${pokemon.weight}</p></div>
            <div class="about_box"><span>Base XP</span><p>${pokemon.base_experience}</p></div>
        </div>
        <h3>Abilities</h3>
        <div class="type_list">${getAbilitiesHtml(pokemon)}</div>
    `;
}

function getAbilitiesHtml(pokemon) {
    let abilitiesHtml = '';
    for (let i = 0; i < pokemon.abilities.length; i++) {
        abilitiesHtml += `<span class="ability_chip">${pokemon.abilities[i].ability.name}</span>`;
    }
    return abilitiesHtml;
}
