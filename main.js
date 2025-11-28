// =========================
// BÀI 01 - TODO MATRIX
// =========================

document.addEventListener("DOMContentLoaded", () => {

    const studentID = "12345678";
    const lastDigit = parseInt(studentID.slice(-1));

    // DOM
    const taskInput = document.getElementById("task-name");
    const priorityInput = document.getElementById("task-priority");
    const addBtn = document.getElementById("add-task");

    if (addBtn) {
        addBtn.addEventListener("click", () => {
            const name = taskInput.value.trim();
            const priority = parseInt(priorityInput.value);

            if (!name || priority < 1 || priority > 4) {
                alert("Nhập tên công việc và độ ưu tiên hợp lệ!");
                return;
            }

            addTask(name, priority);
            saveTasks();

            taskInput.value = "";
            priorityInput.value = "";
        });

        loadTasks();
    }

    function addTask(name, priority) {
        const item = document.createElement("li");
        item.textContent = name;
        item.dataset.priority = priority;

        if (name.length > 10) {
            item.style.color = lastDigit % 2 === 0 ? "red" : "blue";
        }

        const boxes = {
            1: "urgent-important",
            2: "important-not-urgent",
            3: "not-important-urgent",
            4: "not-important-not-urgent"
        };

        document.querySelector(`#${boxes[priority]} ul`).appendChild(item);
    }

    function saveTasks() {
        const tasks = [];

        document.querySelectorAll(".task-box ul li").forEach(li => {
            tasks.push({
                name: li.textContent,
                priority: parseInt(li.dataset.priority)
            });
        });

        localStorage.setItem("tasks_" + studentID, JSON.stringify(tasks));
    }

    function loadTasks() {
        const tasks = JSON.parse(localStorage.getItem("tasks_" + studentID)) || [];
        tasks.forEach(t => addTask(t.name, t.priority));
    }

});

// =========================
// BÀI 02 - GAME ĐOÁN SỐ
// =========================

let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessBtn = document.getElementById("guess-btn");

if (guessBtn) {
    guessBtn.addEventListener("click", () => {
        const input = document.getElementById("guess-input");
        const message = document.getElementById("message");
        const attemptsTxt = document.getElementById("attempts");

        let guess = parseInt(input.value);

        if (isNaN(guess) || guess < 1 || guess > 100) {
            message.textContent = "Vui lòng nhập số từ 1 đến 100!";
            return;
        }

        attempts++;

        if (guess > randomNumber) message.textContent = "Quá cao!";
        else if (guess < randomNumber) message.textContent = "Quá thấp!";
        else {
            message.textContent = "Chính xác!";
            showConfetti();
        }

        attemptsTxt.textContent = "Số lần thử: " + attempts;
    });
}

function showConfetti() {
    const container = document.getElementById("confetti");

    for (let i = 0; i < 50; i++) {
        let piece = document.createElement("div");
        piece.classList.add("confetti-piece");
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.background = randomColor();
        piece.style.animationDuration = (Math.random() * 2 + 1) + "s";
        container.appendChild(piece);

        setTimeout(() => piece.remove(), 3000);
    }
}

function randomColor() {
    return `hsl(${Math.random() * 360}, 90%, 60%)`;
}