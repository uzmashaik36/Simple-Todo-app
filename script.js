const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from LocalStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskValue = taskInput.value.trim();
    if (taskValue === "") return alert("Please enter a task");

    createTaskElement(taskValue);
    saveToLocalStorage(taskValue);

    taskInput.value = "";
}

function createTaskElement(taskValue) {
    const li = document.createElement("li");
    li.innerHTML = `
    <span>${taskValue}</span>
    <div>
      <button onclick="editTask(this)">✏️</button>
      <button onclick="deleteTask(this)">🗑️</button>
    </div>
  `;
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });
    taskList.appendChild(li);
}

function deleteTask(button) {
    const li = button.parentElement.parentElement;
    removeFromLocalStorage(li.children[0].innerText);
    li.remove();
}

function editTask(button) {
    const li = button.parentElement.parentElement;
    const newTask = prompt("Edit your task:", li.children[0].innerText);
    if (newTask) {
        updateLocalStorage(li.children[0].innerText, newTask);
        li.children[0].innerText = newTask;
    }
}

// LocalStorage Functions
function saveToLocalStorage(task) {
    let tasks = JSON.parse(localStorage.getItem("todos")) || [];
    tasks.push(task);
    localStorage.setItem("todos", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("todos")) || [];
    tasks.forEach((task) => createTaskElement(task));
}

function removeFromLocalStorage(task) {
    let tasks = JSON.parse(localStorage.getItem("todos")) || [];
    tasks = tasks.filter((t) => t !== task);
    localStorage.setItem("todos", JSON.stringify(tasks));
}

function updateLocalStorage(oldTask, newTask) {
    let tasks = JSON.parse(localStorage.getItem("todos")) || [];
    const index = tasks.indexOf(oldTask);
    if (index !== -1) {
        tasks[index] = newTask;
        localStorage.setItem("todos", JSON.stringify(tasks));
    }
}
