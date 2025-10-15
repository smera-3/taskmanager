const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];

// ✅ Load tasks on startup
window.addEventListener("DOMContentLoaded", async () => {
  const storedTasks = JSON.parse(localStorage.getItem("tasks"));
  if (storedTasks && storedTasks.length > 0) {
    tasks = storedTasks;
  } else {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
    const data = await response.json();
    tasks = data.map(t => ({ id: t.id, title: t.title, completed: t.completed }));
    saveTasks();
  }
  renderTasks();
});

// ✅ Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ✅ Render tasks in DOM
function renderTasks(filter = "all") {
  taskList.innerHTML = "";

  let filteredTasks = tasks;
  if (filter === "completed") filteredTasks = tasks.filter(t => t.completed);
  if (filter === "pending") filteredTasks = tasks.filter(t => !t.completed);

  filteredTasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "col-md-4";
    div.innerHTML = `
      <div class="card ${task.completed ? "bg-light" : ""}">
        <h5 class="${task.completed ? "completed" : ""}">${task.title}</h5>
        <p>Status: <strong>${task.completed ? "Completed" : "Pending"}</strong></p>
        <button class="btn btn-success btn-sm me-2" onclick="toggleComplete(${task.id})">
          ${task.completed ? "Undo" : "Mark Complete"}
        </button>
        <button class="btn btn-danger btn-sm" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;
    taskList.appendChild(div);
  });
}

// ✅ Add new task
taskForm.addEventListener("submit", e => {
  e.preventDefault();
  const title = taskTitle.value.trim();

  if (!title) {
    taskTitle.classList.add("is-invalid");
    return;
  }
  taskTitle.classList.remove("is-invalid");

  const newTask = {
    id: Date.now(),
    title,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  taskTitle.value = "";
});

// ✅ Toggle Complete
function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

// ✅ Delete Task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

// ✅ Filter Buttons
filterButtons.forEach(btn => {
  btn.addEventListener("click", e => {
    const filter = e.target.dataset.filter;
    renderTasks(filter);
  });
});
