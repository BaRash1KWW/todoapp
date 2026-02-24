// состояние и логика задач

let tasks = []; // приватный массив задач

// Инициализация списка задач
export function initializeTasks(initialTasks) {
    tasks = [...initialTasks];
}

// Получить копию списка задач
export function getTasks() {
    return [...tasks];
}

// Добавить новую задачу
export function addTask(text, priority = 'medium') {
    const newTask = {
        id: Date.now() + Math.random(), // уникальный id
        text: text.trim(),
        completed: false,
        priority,
        createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    return newTask;
}

// Обновить приоритет задачи
export function updateTaskPriority(id, newPriority) {
    const task = tasks.find(t => t.id == id);
    if (task) task.priority = newPriority;
}

// Переключить статус выполнения
export function toggleTask(id) {
    const task = tasks.find(t => t.id == id);
    if (task) task.completed = !task.completed;
}

// Удалить задачу по id
export function deleteTask(id) {
    tasks = tasks.filter(t => t.id != id);
}

// Удалить все выполненные задачи
export function clearCompleted() {
    tasks = tasks.filter(t => !t.completed);
}

// Получить задачи с учётом фильтра
export function getFilteredTasks(filter) {
    switch (filter) {
        case 'active': return tasks.filter(t => !t.completed);
        case 'completed': return tasks.filter(t => t.completed);
        default: return [...tasks];
    }
}