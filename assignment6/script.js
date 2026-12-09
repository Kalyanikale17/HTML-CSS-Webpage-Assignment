
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

// Function to add task
function addTask() {

    let task = taskInput.value.trim();

    // Check empty input
    if (task === "") {
        alert("Please enter a task");
        return;
    }

    // Create new list item
    let li = document.createElement("li");

    // Create task text
    let span = document.createElement("span");
    span.textContent = task;

    // Create delete button
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    // Delete task
    deleteButton.addEventListener("click", function () {
        li.remove();
    });

    // Add elements to list item
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Add task to list
    taskList.appendChild(li);

    // Sort tasks in ascending order
    sortTasks();

    // Clear input field
    taskInput.value = "";

    // Focus input field
    taskInput.focus();
}

// Function to sort tasks alphabetically
function sortTasks() {

    let tasks = Array.from(taskList.children);

    tasks.sort((a, b) => {
        let taskA = a.querySelector("span").textContent.toLowerCase();
        let taskB = b.querySelector("span").textContent.toLowerCase();

        return taskA.localeCompare(taskB);
    });

    tasks.forEach(task => {
        taskList.appendChild(task);
    });
}

// Add button click event
addButton.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});
