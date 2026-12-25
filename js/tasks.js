
let tasks = getTasks();

function addTask(title, priority, date) {

    const task = {
        id: crypto.randomUUID(),
        title: title,
        priority: priority,
        date: date,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(task);

    saveTasks(tasks);

    renderTasks();
}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks(tasks);

    renderTasks();
}

function toggleTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks(tasks);

    renderTasks();
}

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const newTitle = prompt("Edit task:", task.title);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
        alert("Task title cannot be empty.");
        return;
    }

    task.title = newTitle.trim();

    saveTasks(tasks);

    renderTasks();
}

function renderTasks(filter = "all", search = "") {

    const taskList = document.getElementById("taskList");

    let filteredTasks = tasks;

    if (filter === "pending") {
        filteredTasks = filteredTasks.filter(
            task => !task.completed
        );
    }

    if (filter === "completed") {
        filteredTasks = filteredTasks.filter(
            task => task.completed
        );
    }

    filteredTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(search.toLowerCase())
    );

    taskList.replaceChildren();

    if (filteredTasks.length === 0) {

        const empty = document.createElement("div");
        empty.className = "empty-state";

        const heading = document.createElement("h3");
        heading.textContent = "No tasks found";

        const message = document.createElement("p");
        message.textContent = "Try adding a new task.";

        empty.append(heading, message);
        taskList.appendChild(empty);

        updateStatistics();

        return;
    }

    filteredTasks.forEach(task => {

        const item = document.createElement("div");

        item.className = "task-item";

        const info = document.createElement("div");
        info.className = "task-info";

        if (task.completed) {
            info.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            toggleTask(task.id);
        });

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = task.title;

        const meta = document.createElement("p");
        meta.className = "task-meta";

        meta.textContent = task.date
            ? `Due: ${task.date}`
            : "No deadline";

        const priority = document.createElement("span");
        priority.className = `priority ${task.priority}`;
        priority.textContent = task.priority;

        details.append(title, meta, priority);

        info.append(checkbox, details);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "action-btn";
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "action-btn delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            if (confirm("Delete this task?")) {
                deleteTask(task.id);
            }
        });

        actions.append(editButton, deleteButton);

        item.append(info, actions);

        taskList.appendChild(item);

    });

    updateStatistics();
}

function updateStatistics() {

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => !task.completed).length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;
}


