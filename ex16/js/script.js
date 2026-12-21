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