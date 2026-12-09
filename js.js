const characters = [
  { name: "Hermione Granger", actor: "Emma Watson", gender: "female", house: "Gryffindor", school: "Hogwarts", wand: "dragon heartstring", alive: "yes", image: "images/гермиона.jpg" },
  { name: "Draco Malfoy", actor: "Tom Felton", gender: "male", house: "Slytherin", school: "Hogwarts", wand: "unicorn tail-hair", alive: "yes", image: "images/драко.jpg" },
  { name: "Harry Potter", actor: "Daniel Radcliffe", gender: "male", house: "Gryffindor", school: "Hogwarts", wand: "phoenix feather", alive: "yes", image: "images/harrypotter.jpg" },
  { name: "Ron Weasley", actor: "Rupert Grint", gender: "male", house: "Gryffindor", school: "Hogwarts", wand: "unicorn tail-hair", alive: "yes", image: "images/ron.jpg" },
  { name: "Cedric Diggory", actor: "Robert Pattinson", gender: "male", house: "Hufflepuff", school: "Hogwarts", wand: "unicorn tail-hair", alive: "no", image: "images/cedric.jpg" },
  { name: "Albus Dumbledore", actor: "Michael Gambon", gender: "male", house: "Gryffindor", school: "Hogwarts", wand: "elder", alive: "no", image: "images/ww.jpg" }
];
const main = document.querySelector("main");
const input = document.querySelector(".search");
const select = document.querySelector(".school");

fillSchools(); 
renderCharacters(characters); 

function fillSchools() {
  const schools = [];

  for (let i = 0; i < characters.length; i++) {
    const currentSchool = characters[i].school;
    
    if (!schools.includes(currentSchool)) {
      schools.push(currentSchool);
    }
  }

  for (let i = 0; i < schools.length; i++) {
    select.innerHTML += `<option value="${schools[i]}">${schools[i]}</option>`;
  }
}

function getImage(character) {
  if (character.image) {
    return character.image;
  }  

}

function renderCharacters(list) {
  main.innerHTML = "";

  if (list.length === 0) {
    main.innerHTML = `<p class="empty">Nothing found</p>`;
    return; 
  }

  for (let i = 0; i < list.length; i++) {
    const character = list[i]; 
    main.innerHTML += `
      <div class="card">
        <img src="${getImage(character)}" alt="${character.name}">
        <div class="card-body">
          <h2 class="name-h2">${character.name}</h2>
          <p>Actor: ${character.actor}</p>
          <p>Gender: ${character.gender}</p>
          <p>House: ${character.house}</p>
          <p>Wand core: ${character.wand}</p>
          <p>Alive: ${character.alive}</p>
        </div>
      </div>
    `;
  }
}

function filterCharacters() {
  const newCharacters = []; 

  for (let i = 0; i < characters.length; i++) {
    const character = characters[i];

    const inputText = input.value.toLowerCase();
    const characterName = character.name.toLowerCase();
    const matchName = characterName.includes(inputText);

    let matchSchool = false;
    if (select.value === "") {
      matchSchool = true;
    } else if (character.school === select.value) {
      matchSchool = true;
    }

    if (matchName && matchSchool) {
      newCharacters.push(character);
    }
  }

  renderCharacters(newCharacters);
}

input.oninput = filterCharacters; 
select.onchange = filterCharacters; 
