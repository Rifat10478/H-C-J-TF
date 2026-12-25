
const STORAGE_KEY = "taskflow_tasks";

function getTasks() {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        const tasks = savedTasks ? JSON.parse(savedTasks) : [];

        return Array.isArray(tasks) ? tasks : [];
    } catch (error) {
        console.error("Unable to load tasks:", error);
        return [];
    }
}

function saveTasks(tasks) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );
}
