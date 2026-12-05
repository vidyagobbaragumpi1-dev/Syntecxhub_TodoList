const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCounter = document.getElementById("taskCounter");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

const filterButtons = document.querySelectorAll(".filter-btn");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];
let currentFilter = "all";

// Save tasks
function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

// Update task counter
function updateCounter() {
    const remaining = tasks.filter(task => !task.completed).length;
    const total = tasks.length;

    taskCounter.textContent =
        `${remaining} remaining of ${total} tasks`;
}

// Display tasks based on the selected filter
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "empty-message";

        if (currentFilter === "completed") {
            emptyMessage.textContent = "No completed tasks yet.";
        } else if (currentFilter === "pending") {
            emptyMessage.textContent = "You're all caught up! 🎉";
        } else {
            emptyMessage.textContent = "No tasks yet. Add your first task!";
        }

        taskList.appendChild(emptyMessage);
    }

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";

        const span = document.createElement("span");

        span.textContent = task.completed
        ? "✓ " + task.text
        : task.text;

span.title = "Click to mark as completed";

        if (task.completed) {
            span.classList.add("completed");
        }

        // Mark a task as completed or pending
        span.addEventListener("click", function () {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        // Create Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.setAttribute("aria-label", "Delete " + task.text);

        deleteBtn.addEventListener("click", function () {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    updateCounter();
}

// Add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now() + Math.random(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
}

// Add task using the button
addTaskBtn.addEventListener("click", addTask);

// Add task using Enter
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Handle filter button clicks
filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        renderTasks();
    });
});

// Remove all completed tasks
clearCompletedBtn.addEventListener("click", function () {
    const completedCount = tasks.filter(task => task.completed).length;

    if (completedCount === 0) {
        alert("There are no completed tasks to clear.");
        return;
    }

    const confirmClear = confirm(
        `Delete all ${completedCount} completed task(s)?`
    );

    if (confirmClear) {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        renderTasks();
    }
});

// Display saved tasks when the page opens
renderTasks();