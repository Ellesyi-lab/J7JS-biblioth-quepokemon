let pokemons = [];
const pokeList = document.querySelector(".poke-list");
const searchInput = document.querySelector("#search");
searchInput.addEventListener("input", () => )
const search = searchInput.value;



fetch("data/pokemons.json") //J'envoie la demande
    // Je reçois la réponse et je tranforme en JS
    .then((response) => response.json())  // On met un callback et un return implicite 
    .then((data) => {
        pokemons = data;
        pokemons.forEach(pokemon => {
            const pokeArticle = document.createElement("article"); //"article" représente la balise article dans html
            pokeArticle.classList.add("poke-card");

            const pokeTitle = document.createElement("h2"); // le ".createElement" est dans le Cloud n'est pas rattaché au HTML, c'est le "appendChild" qui le relis.
            pokeTitle.textContent = pokemon.name; // pokemon est un élement de mon tableau "pokemons"

            const pokeImage = document.createElement("img");
            pokeImage.src = pokemon.image;
            pokeImage.alt = pokemon.name;
            

            pokeArticle.appendChild(pokeTitle);
            pokeArticle.appendChild(pokeImage);

            pokeList.appendChild(pokeArticle);

const typeList = document.createElement("ul");
const types = pokemon.types;
types.forEach((type)=>{
    const li = document.createElement("li");
    li.textContent = type;
    typeList.appendChild(li);
})
pokeArticle.appendChild(typeList);
        });
    })

    searchInput.addEventListener("input") 
    





