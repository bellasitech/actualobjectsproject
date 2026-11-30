

const electronics = [
    { name: "CD Player", category: "music", alt: "CD Player", image: "", cost: 15  },
    { name: "DVD Player", category: "film", alt: "DVD Player", image: "",  cost: 12 },
    { name: "Vinyl player", category: "music", alt: "Vinyl player", image: "",  cost: 13 },
    { name: "MP3 player", category: "music", alt: "MP3 player", image: "",  cost: 13  },
    { name: "Windows 95", category: "computer", alt: "Windows 95", image: "Guy", cost: 13 },
    { name: "Digital camera", category: "film", alt: "digi cam", image: "Girl", cost: 12 },
    { name: "Nintendo 3DS", category: "gaming", alt: "nintendo 3Ds", image: "Girl",   cost: 16 },
    { name: "Wii", category: "gaming", alt: "wii", image: "Girl",  cost: 84 },
    { name: "Wii U", category: "gaming", alt: "Wii U", image: "Guy",  cost: 71 },
    { name: "Nintendo 2DS", category: "gaming", alt: "nintendo 2DS", image: "Girl",   cost: 13 },
    { name: "Headphones", category: "music", alt: "headphones", image: "Girl",    cost: 15 },
    { name: "Apple tv", category: "film", alt: "Apple tv", image: "Guy", cost: 13 },
    { name: "iMac g3", category: "computer", alt: "iMac g3", image: "Girl", cost: 11 },
    { name: "Tamagotchi", category: "gaming", alt: "tamagotchi", image: "Guy",   cost: 13 },
    { name: "Flip Phone", category: "Vocal Synth", alt: "teto drawing", image: "Girl",    cost: 14 },
    { name: "Prototype", category: "Regretevator", alt: "prototype drawing", image: "Non-binary",   cost: 13 },
    { name: "Queen", category: "Deltarune", alt: "queen drawing", image: "Girl",   cost: 11 },
    { name: "Alice", category: "Astrolina", alt: "alice drawing", image: "Girl", cost: 13 },
    { name: "Infected", category: "Regretevator", alt: "infected drawing", image: "Guy",  cost: 16 },
    { name: "Kagamine Rin", media: "Vocal Synth", alt: "rin drawing", image: "Girl",   cost: 15 },
];


const container = document.querySelector(".flex");
  electronics.forEach((item) => {
    container.insertAdjacentHTML(
      "afterbegin",
      ` 
        <div class ="card">
          <h2 class ="card-title">${item.name}</h2>
          <figure>
            <img class="image" src="${item.image}" alt="${item.alt}">
          </figure>
          <button class="button"> add to cart </button>
          <p class ="card-price">$${item.cost}</p>
        </div>
      `
    );
  });













function findName(characters, targetname) {
  const foundCharacter = characters.find((character) => character.name = targetname )
  return foundCharacter.name;
  }
function FiltersMedia(characters, search) {
  const filterCharacter = characters.filter((character)=> character.media === search);
  return filterCharacter; 
}
function FiltersSpecies(characters, search) {
  const filterCharacter = characters.filter((character)=> character.species === search);
  return filterCharacter; 
}
function FiltersGender(characters, search) {
  const filterCharacter = characters.filter((character)=> character.gender === search);
  return filterCharacter; 
}
function FiltersAge(characters, search) {
  const filterCharacter = characters.filter((character)=> character.age === search);
  return filterCharacter; 
}
function isOC(characters, search) {
  const filterCharacter = characters.filter((character)=> character.isOC === search);
  return filterCharacter; 
}

/* console.log(FiltersMedia(characters, "X-men"));
 */

const cart = [{}];

function AddCart (characters,item) {
  const findCharacter = characters.find((character) => character.name === item)
  cart.push(findCharacter);
  return((item) + " added to cart");
}
console.log(AddCart(characters, "Melanie"))
console.log(AddCart(characters,"Kris"))


function RemoveCart (item) {
  const findCharacter = characters.find((character) => character.name === item)
  cart.pop(findCharacter);
  return((item) + " removed from cart");
}

//Create a list of at least 20 items to sell
//Filter what products are shown with button clicks (clicks added later!)
//Allow users to add to a cart
//Remove Items from cart
//Provide users a total for their purchase

function sumTotal(cart) {
  let total = 0;
  cart.forEach((item) => {
    if (item && typeof item.cost === "number") {
      total += item.cost;
    }
  });
  return total;
}

console.log(sumTotal(cart));


function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (cardCat === category || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
    });
}