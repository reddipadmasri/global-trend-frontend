// Get DOM elements
const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const taskIdInput = document.getElementById("taskId");
const submitBtn = document.getElementById("submitBtn");
const formTitle = document.getElementById("formTitle");

// These were missing in your previous code
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const statusInput = document.getElementById("status");

const API_URL = "https://global-trend-backend.onrender.com/api/tasks";

let tasks = [];

// Load tasks from backend on page load
async function loadTasks() {
  try {
    const res = await fetch(API_URL);
    tasks = await res.json();
    renderTasks();
  } catch (err) {
    console.error("Error fetching tasks:", err);
  }
}
loadTasks();

// Handle add / update task
taskForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const task = {
    title: titleInput.value,
    description: descriptionInput.value,
    status: statusInput.value
  };

  try {
    if (taskIdInput.value) {
      // UPDATE task
      await fetch(`${API_URL}/${taskIdInput.value}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
      });
    } else {
      // ADD task
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task)
      });
    }

    resetForm();
    loadTasks(); // refresh tasks from backend
  } catch (err) {
    console.error("Error saving task:", err);
  }
});

// Map task status to CSS class
function getBadgeClass(status) {
  switch (status) {
    case "Pending":
      return "badge-pending";
    case "In Progress":
      return "badge-progress";
    case "Completed":
      return "badge-completed";
    default:
      return "badge-pending";
  }
}

// Render tasks dynamically
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task-card";

    div.innerHTML = `
      <div class="task-header">
        <h4>${task.title}</h4>
        <span class="badge ${getBadgeClass(task.status)}">
          ${task.status}
        </span>
      </div>
      <p>${task.description}</p>
      <div class="task-actions">
        <button class="btn-outline" onclick="editTask('${task._id}')">Edit</button>
        <button class="btn-danger" onclick="deleteTask('${task._id}')">Delete</button>
      </div>
    `;

    taskList.appendChild(div);
  });
}

// Edit task
function editTask(id) {
  const task = tasks.find(t => t._id === id);
  titleInput.value = task.title;
  descriptionInput.value = task.description;
  statusInput.value = task.status;
  taskIdInput.value = task._id;
  submitBtn.innerText = "Update Task";
  formTitle.innerText = "Edit Task";
}

// Delete task
async function deleteTask(id) {
  if (!confirm("Are you sure you want to delete this task?")) return;

  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadTasks();
  } catch (err) {
    console.error("Error deleting task:", err);
  }
}

// Reset form
function resetForm() {
  taskForm.reset();
  taskIdInput.value = "";
  submitBtn.innerText = "Add Task";
  formTitle.innerText = "Add New Task";
}
