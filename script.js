
// ADD HABIT FUNCTIONALITY

function addHabit() {

    let input = document.getElementById("habitInput");

    let habitName = input.value.trim();


    if (habitName === "") {
        alert("Please Enter a habit!");
        return;
    }
    habits.push({
        name: habitName,
        completed: false
    });
    let habit = document.createElement("div");

    habit.className = "habit-card";

    habit.innerHTML = `
        <span></span>
        <button class="done-btn">Done</button>
        <button class="edit-btn" onclick="editHabit(this)">Edit</button>
       <button class="delete-btn" onclick="deleteHabit(this)">Delete</button>
    `;

    habit.querySelector("span").textContent = habitName;

    document.querySelector(".habits").appendChild(habit);

    input.value = "";
    updateTotalHabits();
    saveHabits();
}


// DONE BUTTON FUNCTIONALITY

document.querySelector(".habits").addEventListener("click", function (event) {

    if (!event.target.classList.contains("done-btn")) {
        return;
    }

    let habit = event.target.closest(".habit-card");

    if (!habit) {
        return;
    }

    habit.classList.toggle("completed");
    let index = [...document.querySelectorAll(".habit-card")].indexOf(habit);

    habits[index].completed = habit.classList.contains("completed");

    if (habit.classList.contains("completed")) {

        event.target.textContent = "Completed";


    } else {

        event.target.textContent = "Done";

    }
    updatecompleteHabit();
    saveHabits();

});


// EDIT HABIT FUNCTIONALITY

function editHabit(button) {

    let habit = button.closest(".habit-card");

    let habitName = habit.querySelector("span");

    let newName = prompt(
        "Enter new habit name:",
        habitName.textContent
    );

    if (newName === null || newName.trim() === "") {
        return;
    }

    habitName.textContent = newName.trim();
    let index = [...document.querySelectorAll(".habit-card")].indexOf(habit);

    habits[index].name = newName.trim();
    saveHabits();

}

// delete button functionality

function deleteHabit(button) {

    let habit = button.closest(".habit-card");

    let index = [...document.querySelectorAll(".habit-card")].indexOf(habit);

    habits.splice(index, 1);

    habit.remove();

    updateTotalHabits();
    updatecompleteHabit();

    saveHabits();
}

// total habit

function updateTotalHabits() {

    let total = document.querySelectorAll(".habit-card").length;

    document.getElementById("totalHabits").textContent = total;

}

// complete

function updatecompleteHabit() {
    let complete = document.querySelectorAll(".habit-card.completed");
    document.getElementById("completedHabits").innerText = complete.length;
}

// LOCAL STORAGE

let habits = [];

function saveHabits() {

    localStorage.setItem("habits", JSON.stringify(habits));

}


// load habit

function loadHabits() {

    let data = localStorage.getItem("habits");

    if (data) {
        habits = JSON.parse(data);
    }

    document.getElementById("habitList").innerHTML = "";

    habits.forEach(function (item) {

        let habit = document.createElement("div");

        habit.className = "habit-card";

        if (item.completed) {
            habit.classList.add("completed");
        }

        habit.innerHTML = `
            <span></span>
            <button class="done-btn"></button>
            <button class="edit-btn" onclick="editHabit(this)">Edit</button>
            <button class="delete-btn" onclick="deleteHabit(this)">Delete</button>
        `;

        habit.querySelector("span").textContent = item.name;

        habit.querySelector(".done-btn").textContent =
            item.completed ? "Completed" : "Done";

        document.getElementById("habitList").appendChild(habit);

    });

    updateTotalHabits();
    updatecompleteHabit();

}

loadHabits();