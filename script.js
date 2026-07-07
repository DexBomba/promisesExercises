class Animal {
    constructor(name, legscount, habitat, isExtinct) {
        this.name = name;
        this.legscount = legscount;
        this.habitat = habitat;
        this.isExtinct = isExtinct;
    }
}

const dog = new Animal("Dog", 4, "Land", false);
const cat = new Animal("Cat", 4, "Land", false);
const frog = new Animal("Frog", 4, "Water", false);
const tiger = new Animal("Tiger", 4, "Land", false);

const animalArray = [dog, cat, frog, tiger];
const animalListContainer = document.getElementById("animal-list");

function updateListview() {
    animalListContainer.innerHTML = "";
    const list = document.createElement("ul");

    animalArray.forEach((animal, index) => {
        const listItem = document.createElement("li");
        listItem.innerHTML = `
            ${animal.name} - Legs: ${animal.legscount}, Habitat: ${animal.habitat}, Extinct: ${animal.isExtinct}
            <button class="edit-btn" data-index="${index}">Edit</button>
            <button class="delete-btn" data-index="${index}">Delete</button>
        `;
        list.appendChild(listItem);
    });

    animalListContainer.appendChild(list);
    attachActionListeners();
}

function attachActionListeners() {
    document.querySelectorAll(".edit-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            editAnimal(index);
        });
    });

    document.querySelectorAll(".delete-btn").forEach((button) => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            deleteAnimal(index);
        });
    });
}

function editAnimal(index) {
    const animal = animalArray[index];

    const newName = prompt("Edit animal name:", animal.name);
    if (newName === null) return;

    const newLegs = prompt("Edit leg count:", animal.legscount);
    if (newLegs === null) return;

    const newHabitat = prompt("Edit habitat:", animal.habitat);
    if (newHabitat === null) return;

    const newExtinct = prompt("Edit extinct status:", animal.isExtinct);
    if (newExtinct === null) return;

    animalArray[index] = new Animal(
        newName.trim() || animal.name,
        newLegs.trim() || animal.legscount,
        newHabitat.trim() || animal.habitat,
        newExtinct.trim() || animal.isExtinct
    );

    updateListview();
}

function deleteAnimal(index) {
    const confirmed = confirm("Do you want to delete this animal?");
    if (!confirmed) return;

    animalArray.splice(index, 1);
    updateListview();
}

updateListview();

const addbtn = document.getElementById("add-btn");

addbtn.addEventListener("click", () => {
    const animalname = document.getElementById("animal-input").value.trim();
    const legscount = document.getElementById("legscount").value.trim();
    const habitat = document.getElementById("habitat").value.trim();
    const isExtint = document.getElementById("isExtint").value.trim();

    if (!animalname) {
        alert("Please enter an animal name.");
        return;
    }

    const newanimal = new Animal(animalname, legscount || "Unknown", habitat || "Unknown", isExtint || false);
    animalArray.push(newanimal);
    updateListview();

    document.getElementById("animal-input").value = "";
    document.getElementById("legscount").value = "";
    document.getElementById("habitat").value = "";
    document.getElementById("isExtint").value = "";
});