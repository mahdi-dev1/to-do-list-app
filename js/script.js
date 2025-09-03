// =======================
// SELECTORS
// =======================
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const taskCounter = document.getElementById("task-counter");

// =======================
// FUNCTIONS
// =======================

// Load tasks from localStorage
function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => createTaskElement(task.text, task.completed));
  updateCounter();
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll(".task-list li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").innerText,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create new task element
function createTaskElement(text, completed = false) {
  if (!text.trim()) return;

  const li = document.createElement("li");
  if (completed) li.classList.add("completed");

  const span = document.createElement("span");
  span.innerText = text;

  // ✏️ Edit button
  const editBtn = document.createElement("button");
  editBtn.innerText = "✏️";
  editBtn.classList.add("edit-btn");

  // ❌ Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "❌";
  deleteBtn.classList.add("delete-btn");

  // ✅ Toggle completed
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    saveTasks();
    updateCounter();
  });

  // ✏️ Edit task
  editBtn.addEventListener("click", () => {
    const input = document.createElement("input");
    input.type = "text";
    input.value = span.innerText;
    input.classList.add("edit-input");

    li.replaceChild(input, span);
    input.focus();

    const saveEdit = () => {
      const newText = input.value.trim();
      if (newText) {
        span.innerText = newText;
      }
      li.replaceChild(span, input);
      saveTasks();
    };

    input.addEventListener("keypress", e => {
      if (e.key === "Enter") saveEdit();
    });
    input.addEventListener("blur", saveEdit);
  });

  // ❌ Delete task
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
    updateCounter();
  });

  li.appendChild(span);

  const actions = document.createElement("div");
  actions.classList.add("actions");
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(actions);

  taskList.appendChild(li);

  // Show hint if this is the first task
  if (taskList.children.length === 1) {
    document.getElementById("hint").style.display = "block";
  }

  saveTasks();
  updateCounter();
}



// Update counter
function updateCounter() {
  const total = document.querySelectorAll(".task-list li").length;
  const completed = document.querySelectorAll(".task-list li.completed").length;
  const active = total - completed;
  taskCounter.innerText = `${active} task${active !== 1 ? "s" : ""} left`;

  // Show/hide hint
  const hint = document.getElementById("hint");
  if (total === 0) {
    hint.style.display = "none";
  } else if (total === 1) {
    hint.style.display = "block"; // shows for the first task
  }
}


// Filter tasks
function filterTasks(filter) {
  const tasks = document.querySelectorAll(".task-list li");
  tasks.forEach(task => {
    switch (filter) {
      case "all":
        task.style.display = "flex";
        break;
      case "active":
        task.style.display = task.classList.contains("completed") ? "none" : "flex";
        break;
      case "completed":
        task.style.display = task.classList.contains("completed") ? "flex" : "none";
        break;
    }
  });
}

// =======================
// EVENT LISTENERS
// =======================

// Add task (button)
addTaskBtn.addEventListener("click", () => {
  createTaskElement(taskInput.value);
  taskInput.value = "";
});

// Add task (Enter key)
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    createTaskElement(taskInput.value);
    taskInput.value = "";
  }
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filterTasks(btn.dataset.filter);
  });
});

// =======================
// INIT
// =======================
loadTasks();

// Dark Mode
const darkModeToggle = document.getElementById("dark-mode-toggle");

// Always start with light mode if nothing saved
if (!localStorage.getItem("darkMode")) {
  document.body.classList.add("light-mode");
}

// Load saved mode
if (localStorage.getItem("darkMode") === "enabled") {
  document.body.classList.add("dark-mode");
  document.body.classList.remove("light-mode");
} else {
  document.body.classList.add("light-mode");
  document.body.classList.remove("dark-mode");
}

// Toggle on click
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

