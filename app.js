// Données
let tasks = [];
let currentFilter = "all"; 

// DOM
const taskInput = document.querySelector("#new-task");
const addBtn = document.querySelector("#add-task-btn");
const taskList = document.querySelector("#task-list");
const counter = document.querySelector("#counter");

const filterAllBtn = document.querySelector("#Toutes");
const filterActiveBtn = document.querySelector("#Actives");
const filterCompletedBtn = document.querySelector("#Terminées");

const clearDoneBtn = document.querySelector("#clear-done-btn");
const clearAllBtn = document.querySelector("#clear-all-btn");

// LocalStorage
const STORAGE_KEY = "todo_tasks_v1";

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function load() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    tasks = data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Erreur JSON:", e);
    tasks = [];
  }
}

function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter(t => !t.done);
  } else if (currentFilter === "completed") {
    return tasks.filter(t => t.done);
  }
  return tasks;
}

function updateCounter() {
  const activeCount = tasks.filter(t => !t.done).length;
  counter.textContent = activeCount + " restantes";
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "item";
  if (task.done) li.classList.add("done");

  // Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.addEventListener("change", () => toggleTask(task.id));

  // Texte
  const span = document.createElement("span");
  span.className = "text";
  span.textContent = task.text;

  // Bouton supprimer
  const delBtn = document.createElement("button");
  delBtn.textContent = "Supprimer";
  delBtn.addEventListener("click", () => deleteTask(task.id));

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);

  return li;
}

function render() {
  taskList.innerHTML = "";
  const visibleTasks = getVisibleTasks();
  visibleTasks.forEach(task => {
    taskList.appendChild(createTaskElement(task));
  });
  updateCounter();
}

function addTask(text) {
  const trimmed = text.trim();
  if (trimmed === "") return;

  const newTask = {
    id: Date.now().toString(),
    text: trimmed,
    done: false
  };
  tasks.push(newTask);
  save();
  render();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.done = !task.done;
    save();
    render();
  }
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

function setActiveFilterButton(activeBtn) {
  [filterAllBtn, filterActiveBtn, filterCompletedBtn].forEach(btn => btn.classList.remove("is-active"));
  activeBtn.classList.add("is-active");
}

// Events
addBtn.addEventListener("click", () => {
  addTask(taskInput.value);
  taskInput.value = "";
  taskInput.focus();
});

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
  }
});

filterAllBtn.addEventListener("click", () => {
  currentFilter = "all";
  setActiveFilterButton(filterAllBtn);
  render();
});

filterActiveBtn.addEventListener("click", () => {
  currentFilter = "active";
  setActiveFilterButton(filterActiveBtn);
  render();
});

filterCompletedBtn.addEventListener("click", () => {
  currentFilter = "completed";
  setActiveFilterButton(filterCompletedBtn);
  render();
});

clearDoneBtn.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

clearAllBtn.addEventListener("click", () => {
  tasks = [];
  save();
  render();
});

// Init
load();
render();