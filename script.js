let taskListData = JSON.parse(localStorage.getItem("taskListData")) || [];
let selectedFilter = "all";

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const noTaskMsg = document.getElementById("noTaskMsg");
const taskCount = document.getElementById("taskCount");
const filterBtns = document.querySelectorAll(".filter-btn");

function saveData() {
    localStorage.setItem("taskListData", JSON.stringify(taskListData));
}

function displayTasks() {
    taskList.innerHTML = "";

    let showData = taskListData;

    if (selectedFilter === "active") {
        showData = taskListData.filter(function (task) {
            return task.completed === false;
        });
    }

    if (selectedFilter === "completed") {
        showData = taskListData.filter(function (task) {
            return task.completed === true;
        });
    }

    taskCount.textContent = "Total Tasks: " + showData.length;

    if (showData.length === 0) {
        noTaskMsg.style.display = "block";
    } else {
        noTaskMsg.style.display = "none";
    }

    showData.forEach(function (task) {
        const li = document.createElement("li");
        li.className = task.completed ? "task-row done" : "task-row";
        li.setAttribute("data-id", task.id);

        li.innerHTML = `
            <span class="task-name">${task.name}</span>
            <div class="action-buttons">
                <button class="done-btn">Done</button>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please write a task first.");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        completed: false
    };

    taskListData.push(newTask);
    saveData();
    displayTasks();

    taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

taskList.addEventListener("click", function (e) {
    const selectedTask = e.target.closest(".task-row");

    if (!selectedTask) {
        return;
    }

    const taskId = Number(selectedTask.getAttribute("data-id"));

    if (e.target.classList.contains("done-btn")) {
        taskListData.forEach(function (task) {
            if (task.id === taskId) {
                task.completed = !task.completed;
            }
        });
    }

    if (e.target.classList.contains("edit-btn")) {
        const task = taskListData.find(function (task) {
            return task.id === taskId;
        });

        const newName = prompt("Update your task:", task.name);

        if (newName !== null && newName.trim() !== "") {
            task.name = newName.trim();
        }
    }

    if (e.target.classList.contains("delete-btn")) {
        const confirmDelete = confirm("Are you sure you want to delete this task?");

        if (confirmDelete) {
            taskListData = taskListData.filter(function (task) {
                return task.id !== taskId;
            });
        }
    }

    saveData();
    displayTasks();
});

filterBtns.forEach(function (button) {
    button.addEventListener("click", function () {
        filterBtns.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedFilter = button.getAttribute("data-type");

        displayTasks();
    });
});

displayTasks();