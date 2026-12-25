
const taskForm = document.getElementById("taskForm");

const taskTitle = document.getElementById("taskTitle");
const taskPriority = document.getElementById("taskPriority");
const taskDate = document.getElementById("taskDate");

const searchTask = document.getElementById("searchTask");

let currentFilter = "all";

// Add new task
taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const title = taskTitle.value.trim();
    const priority = taskPriority.value;
    const date = taskDate.value;

    if (!title) {
        alert("Please enter a task title.");
        return;
    }

    addTask(title, priority, date);

    taskForm.reset();

    taskPriority.value = "Medium";

});

// Search tasks
searchTask.addEventListener("input", function () {

    renderTasks(
        currentFilter,
        searchTask.value
    );

});

// Navigation filters
document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        document.querySelectorAll(".nav-link")
            .forEach(item => item.classList.remove("active"));

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        renderTasks(
            currentFilter,
            searchTask.value
        );

    });

});

// Initial application render
renderTasks();
