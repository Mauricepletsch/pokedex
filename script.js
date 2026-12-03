
async function getPokemons() {
    let response = await fetch("https://pokeapi.co/api/v2/pokemon/1")
  let responseJson = await response.json();
  console.log(responseJson);
  
}