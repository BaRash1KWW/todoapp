//работа с хранилищем браузера

const TASKS_KEY = 'todo_tasks';
const FILTER_KEY = 'todo_filter';

// Загрузить задачи из localStorage
export function loadTasks() {
    const stored = localStorage.getItem(TASKS_KEY);
    if (!stored) return [];
    try {
        return JSON.parse(stored);
    } catch {
        return [];
    }
}

// Сохранить задачи в localStorage
export function saveTasks(tasks) {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

// Загрузить текущий фильтр из sessionStorage
export function loadFilter() {
    return sessionStorage.getItem(FILTER_KEY) || 'all';
}

// Сохранить текущий фильтр в sessionStorage
export function saveFilter(filter) {
    sessionStorage.setItem(FILTER_KEY, filter);
}