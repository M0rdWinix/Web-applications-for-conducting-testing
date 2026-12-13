/* // --- ПЕРЕМЕННЫЕ СОСТОЯНИЯ ---
let currentQuestionIndex = 0;
let correctAnswersCount = 0;

// --- DOM ЭЛЕМЕНТЫ ---
const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options-container');
const progressTextEl = document.getElementById('progress-text');
const testScreen = document.getElementById('test-screen');
const resultScreen = document.getElementById('result-screen');
const finalScoreEl = document.getElementById('final-score');

// --- ЛОГИКА ---

// Функция загрузки вопроса
function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    // Обновляем текст вопроса
    questionTextEl.textContent = currentQuestion.text;

    // Обновляем текст прогресса
    progressTextEl.textContent = `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;

    // Очищаем старые варианты
    optionsContainerEl.innerHTML = '';

    // Генерируем новые варианты
    currentQuestion.options.forEach((option, index) => {
        const label = document.createElement('label');
        label.className = 'option-label';

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.value = index;

        radio.onclick = () => {
            checkAnswer(index, currentQuestion.correct, optionsContainerEl);
        };

        // Вот это добавили - обертка для текста
        const textSpan = document.createElement('span');
        textSpan.textContent = option;

        label.appendChild(radio);
        label.appendChild(textSpan); // Добавляем span вместо голого текста
        optionsContainerEl.appendChild(label);
    });
}

// Функция проверки ответа
function checkAnswer(selectedIndex, correctIndex, container) {
    // Блокируем все варианты
    const allLabels = container.querySelectorAll('.option-label');
    allLabels.forEach(label => label.classList.add('disabled'));

    // Подсвечиваем только выбранный ответ (синим)
    allLabels[selectedIndex].classList.add('selected');

    // Проверяем правильность
    if (selectedIndex === correctIndex) {
        correctAnswersCount++;
    }

    // Задержка перед переходом
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 800);
}

// Функция показа результатов
function showResults() {
    testScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    finalScoreEl.textContent = `${correctAnswersCount} / ${questions.length}`;
}

// Запуск теста при загрузке
loadQuestion(); */

import { getQuestionsByTopic, getTopicById } from "../data/index.js";

// --- ПЕРЕМЕННЫЕ СОСТОЯНИЯ ---
let currentQuestionIndex = 0;
let correctAnswersCount = 0;
let questions = []; // <-- Вот здесь мы объявляем переменную

// --- DOM ЭЛЕМЕНТЫ ---
const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options-container');
const progressTextEl = document.getElementById('progress-text');
const testScreen = document.getElementById('test-screen');
const resultScreen = document.getElementById('result-screen');
const finalScoreEl = document.getElementById('final-score');
const titleEl = document.querySelector("#test-screen h1");

// --- ИНИЦИАЛИЗАЦИЯ ---
function initQuiz() {
    // Получаем ID темы из sessionStorage (если нет, берем 1 по умолчанию)
    const topicId = Number(sessionStorage.getItem("selectedTopicId")) || 1;

    const topic = getTopicById(topicId);
    
    // Загружаем вопросы для этой темы
    questions = getQuestionsByTopic(topicId);

    if (!topic || questions.length === 0) {
        testScreen.innerHTML = "<p>Вопросы для этого теста не найдены.</p>";
        return;
    }

    titleEl.textContent = `Тест: ${topic.title}`;
    loadQuestion();
}

// --- ЛОГИКА ---

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];

    questionTextEl.textContent = currentQuestion.text;
    progressTextEl.textContent = `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;

    optionsContainerEl.innerHTML = '';

    currentQuestion.options.forEach((option, index) => {
        const label = document.createElement('label');
        label.className = 'option-label';

        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.value = index;

        radio.onclick = () => {
            checkAnswer(index, currentQuestion.correct, optionsContainerEl);
        };

        const textSpan = document.createElement('span');
        textSpan.textContent = option;

        label.appendChild(radio);
        label.appendChild(textSpan);
        optionsContainerEl.appendChild(label);
    });
}

function checkAnswer(selectedIndex, correctIndex, container) {
    const allLabels = container.querySelectorAll('.option-label');
    allLabels.forEach(label => label.classList.add('disabled'));

    allLabels[selectedIndex].classList.add('selected');

    if (selectedIndex === correctIndex) {
        correctAnswersCount++;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 800);
}

function showResults() {
    testScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    finalScoreEl.textContent = `${correctAnswersCount} / ${questions.length}`;
}

// ЗАПУСКАЕМ ТЕСТ
initQuiz();/*  */