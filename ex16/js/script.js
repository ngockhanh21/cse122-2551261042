const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");

let todos = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
];

let nextId = 4;

function updateCounter() {
    const remaining = todos.filter(function (item) {
        return !item.done;
    }).length;

    todoCount.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function createTodoElement(todo) {
    const li = document.createElement("li");
    li.className = todo.done ? "todo-item done" : "todo-item";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "todo-toggle";
    toggleBtn.setAttribute("role", "checkbox");
    toggleBtn.setAttribute("aria-checked", String(todo.done));

    const checkboxBox = document.createElement("span");
    checkboxBox.className = "checkbox-box";
    checkboxBox.setAttribute("aria-hidden", "true");

    const textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    textSpan.textContent = todo.text;

    toggleBtn.appendChild(checkboxBox);
    toggleBtn.appendChild(textSpan);
    toggleBtn.addEventListener("click", function () {
        toggleTodo(todo.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Xoá";
    deleteBtn.setAttribute("aria-label", `Xoá công việc: ${todo.text}`);
    deleteBtn.addEventListener("click", function () {
        deleteTodo(todo.id);
    });

    li.appendChild(toggleBtn);
    li.appendChild(deleteBtn);

    return li;
}

function renderTodos() {
    const fragment = document.createDocumentFragment();
    todos.forEach(function (todo) {
        fragment.appendChild(createTodoElement(todo));
    });

    todoList.innerHTML = "";
    todoList.appendChild(fragment);
    updateCounter();
}

function addTodo(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    todos.push({
        id: nextId++,
        text: trimmed,
        done: false
    });

    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(function (todo) {
        if (todo.id === id) {
            return { ...todo, done: !todo.done };
        }
        return todo;
    });

    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(function (todo) {
        return todo.id !== id;
    });

    renderTodos();
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    addTodo(todoInput.value);
    todoInput.value = "";
    todoInput.focus();
});

renderTodos();