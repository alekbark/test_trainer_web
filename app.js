// Базовый скелет 

let questions = [];
let selectedQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswer = null;

const progressEl = document.getElementById("progress");
const questionEl = document.getElementById("questions");
const optionsEl = document.getElementById("options");
const resultEl = document.getElementById("result");

const answerBtn = document.getElementById("answerBtn");
const nextBtn = document.getElementById("nextBtn");
const fileInput = document.getElementById("fileInput");
const exportBtn = document.getElementById("exportBtn");

// Импорт JSON

fileInput.addEventListener("change", function (event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        const data = JSON.parse(e.target.result);
        questions = data.questions;
        localStorage.setItem("questions", JSON.stringify(questions));
        startTest();
    };

    reader.readAsText(file);
});

// Экспорт JSON

exportBtn.addEventListener("click", function () {
    const data = {
        title: "My Base",
        questions: questions
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "questions.json";
    a.click();
});

// Запуск теста

function startTest() {
    selectedQuestions = shuffleArray(questions).slice(0, 50);
    currentIndex = 0;
    score = 0;
    loadQuestion();
}

// Загрузка вопроса 

function loadQuestion() {
    const q = selectedQuestions[currentIndex];

    progressEl.textContent = `Вопрос ${currentIndex + 1} из ${selectedQuestions.length}`;
    questionEl.textContent = q.question;

    optionsEl.innerHTML = "";
    selectedAnswer = null;

    q.options.forEach((option, index) => {
    const btn = document.createElement("div");
    btn.classList.add("option-btn");
    btn.textContent = option;

    btn.onclick = () => {
        selectedAnswer = index;

        document.querySelectorAll(".option-btn").forEach(b => 
            b.classList.remove("selected")
        );

        btn.classList.add("selected");
    };

    optionsEl.appendChild(btn);
});


    resultEl.textContent = "";
    nextBtn.style.display = "none";
}

// Проверка ответа

answerBtn.addEventListener("click", function () {
    if (selectedAnswer === null) {
        resultEl.textContent = "Выберите вариант.";
        return;
    }

    const correct = selectedQuestions[currentIndex].correct;

    if (selectedAnswer === correct) {
        score++;
    }

    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach((btn, i) => {
        if (i === correct) {
            btn.classList.add("correct");
        }
        if (i === selectedAnswer && selectedAnswer !== correct) {
            btn.classList.add("wrong");
        }
});

    nextBtn.style.display = "block";
});

// Переход к следующему

nextBtn.addEventListener("click", function () {
    currentIndex++;

    if (currentIndex >= selectedQuestions.length) {
        showResult();
    } else {
        loadQuestion();
    }
});

// Финал

function showResult() {
    questionEl.textContent = "Тест завершён";
    optionsEl.innerHTML = "";
    progressEl.textContent = "";
    resultEl.textContent = `Результат: ${score} из ${selectedQuestions.length}`;
}

// Перемешивание

function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}
