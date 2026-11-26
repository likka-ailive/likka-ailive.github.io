const STORAGE_KEY = "virtualDogParkPetV1";

const breedPictures = {
  Beagle: "assets/beagle.svg",
  "Golden Retriever": "assets/golden-retriever.svg",
  Poodle: "assets/poodle.svg",
};

const adoptForm = document.querySelector("#adopt-form");
const breedInput = document.querySelector("#breed");
const nameInput = document.querySelector("#dog-name");
const nameMessage = document.querySelector("#name-message");
const dogPanel = document.querySelector("#dog-panel");
const dogIllustration = document.querySelector("#dog-illustration");
const growthCaption = document.querySelector("#growth-caption");
const growthBar = document.querySelector("#growth-bar");
const statName = document.querySelector("#stat-name");
const statBreed = document.querySelector("#stat-breed");
const statDay = document.querySelector("#stat-day");
const statStage = document.querySelector("#stat-stage");
const statHappiness = document.querySelector("#stat-happiness");

let dog = null;

function stageFor(day) {
  if (day <= 1) {
    return "Puppy";
  }
  if (day <= 3) {
    return "Young Dog";
  }
  return "Adult Dog";
}

function growthSize(stage) {
  if (stage === "Puppy") {
    return "size-puppy";
  }
  if (stage === "Young Dog") {
    return "size-young";
  }
  return "size-adult";
}

function growthWidth(stage) {
  if (stage === "Puppy") {
    return "33%";
  }
  if (stage === "Young Dog") {
    return "66%";
  }
  return "100%";
}

function saveDog() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dog));
}

function showDog() {
  const stage = stageFor(dog.day);
  statName.textContent = dog.name;
  statBreed.textContent = dog.breed;
  statDay.textContent = String(dog.day);
  statStage.textContent = stage;
  statHappiness.textContent = String(dog.happiness);
  growthCaption.textContent = "Growth: " + stage;
  growthBar.style.width = growthWidth(stage);
  dogIllustration.src = breedPictures[dog.breed];
  dogIllustration.alt = "Illustration of a " + dog.breed + ".";
  dogIllustration.className = growthSize(stage);
  adoptForm.hidden = true;
  dogPanel.hidden = false;
}

function showAdoptionForm() {
  dog = null;
  dogPanel.hidden = true;
  adoptForm.hidden = false;
  nameInput.value = "";
  nameMessage.textContent = "";
}

function raiseHappiness() {
  dog.happiness = Math.min(100, dog.happiness + 10);
  saveDog();
  showDog();
}

function nextDay() {
  dog.day += 1;
  dog.happiness = Math.max(0, dog.happiness - 5);
  saveDog();
  showDog();
}

function loadDog() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return;
  }
  try {
    dog = JSON.parse(raw);
  } catch (error) {
    return;
  }
  showDog();
}

adoptForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (name === "") {
    nameMessage.textContent = "Enter a name. Spaces alone do not count.";
    return;
  }
  dog = {
    name: name,
    breed: breedInput.value,
    day: 1,
    happiness: 50,
  };
  nameMessage.textContent = "";
  saveDog();
  showDog();
});

document.querySelector("#feed-button").addEventListener("click", raiseHappiness);
document.querySelector("#play-button").addEventListener("click", raiseHappiness);
document.querySelector("#next-day-button").addEventListener("click", nextDay);
document.querySelector("#start-over-button").addEventListener("click", function () {
  const confirmed = confirm("Delete this dog and return to the adoption form?");
  if (!confirmed) {
    return;
  }
  localStorage.removeItem(STORAGE_KEY);
  showAdoptionForm();
});

loadDog();
