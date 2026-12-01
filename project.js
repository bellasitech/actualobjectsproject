

const electronics = [
    { name: "CD Player", category: "music", alt: "CD Player", image: "https://i.postimg.cc/pXZMWjLX/89f9c434-ab50-4d3c-81cd-7940c94d5745-CR0-0-1200-900-PT0-SX600-V1.jpg", cost: 15  },
    { name: "DVD Player", category: "film", alt: "DVD Player", image: "https://i.postimg.cc/g2JQGB7K/40490030.avif",  cost: 12 },
    { name: "Vinyl player", category: "music", alt: "Vinyl player", image: "https://i.postimg.cc/Z5274YpW/1696642790695325020.jpg",  cost: 13 },
    { name: "MP3 player", category: "music", alt: "MP3 player", image: "https://i.postimg.cc/QCYgmSqH/61Cn7yzg6TL.jpg",  cost: 13  },
    { name: "Windows 95", category: "computer", alt: "Windows 95", image: "", cost: 13 },
    { name: "Digital camera", category: "film", alt: "digi cam", image: "https://i.postimg.cc/jj6zmRX2/images.jpg", cost: 12 },
    { name: "Nintendo 3DS", category: "gaming", alt: "nintendo 3Ds", image: "https://i.postimg.cc/mkkCPCG9/images-(1).jpg",   cost: 16 },
    { name: "Wii", category: "gaming", alt: "wii", image: "https://i.postimg.cc/m2x7Lc5B/10113363.jpg",  cost: 84 },
    { name: "Wii U", category: "gaming", alt: "Wii U", image: "https://i.postimg.cc/s20Zt1hN/Nintendo-Wii-U-White-8GB.jpg",  cost: 71 },
    { name: "Nintendo 2DS", category: "gaming", alt: "nintendo 2DS", image: "https://i.postimg.cc/yNTZnv1C/10149270.jpg",   cost: 13 },
    { name: "Headphones", category: "music", alt: "headphones", image: "https://i.postimg.cc/GmXBy9qD/GUEST-51116bc4-ada4-4d88-8330-e160a9e144ad.avif",    cost: 15 },
    { name: "Apple tv", category: "film", alt: "Apple tv", image: "https://i.postimg.cc/T2KZ8sZQ/48ee7c7fc61dc94c5943ea8b9d983569.jpg", cost: 13 },
    { name: "iMac g3", category: "computer", alt: "iMac g3", image: "https://i.postimg.cc/85msT5J6/u2jakryq1l751.jpg", cost: 11 },
    { name: "Tamagotchi", category: "gaming", alt: "tamagotchi", image: "https://i.postimg.cc/DfcbTCLg/Tamagotchi-Connection-Sweet-Charms-Ver-Virtual-Pet-7.jpg",   cost: 13 },
    { name: "Flip Phone", category: "communication", alt: "flip phone", image: "Girl",    cost: 14 },
    { name: "Gamecube", category: "gaming", alt: "gamecube", image: "https://i.postimg.cc/bNBry4Jd/10131397.jpg",   cost: 13 },
    { name: "Nintendo Switch", category: "gaming", alt: "nintendo switch", image: "https://i.postimg.cc/Wp9b8x0Y/Nintendo-Switch-Gaming-Console-with-Neon-Blue-and-Neon-Red-Joy-Con-69c973cc-1051-4940-b367-c717ebff3.avif",   cost: 11 },
    { name: "CD", category: "music", alt: "cd", image: "https://i.postimg.cc/ydd28pWc/DVD-R-bottom-side.jpg", cost: 13 },
    { name: "DVD", category: "film", alt: "dvd", image: "https://i.postimg.cc/ydd28pWc/DVD-R-bottom-side.jpg",  cost: 16 },
    { name: "Gameboy", media: "gaming", alt: "gameboy", image: "https://i.postimg.cc/MKMxDH6x/10131377-b7058c5a.jpg",   cost: 15 },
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