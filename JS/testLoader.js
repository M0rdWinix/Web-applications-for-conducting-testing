import { getQuestionsByTopic, getTopicById } from "../data/index.js"
import { storage } from "./storage.js"

let currentQuestionIndex = 0
let correctAnswersCount = 0
let questions = []

const questionTextEl = document.getElementById('question-text')
const optionsContainerEl = document.getElementById('options-container')
const progressTextEl = document.getElementById('progress-text')
const testScreen = document.getElementById('test-screen')
const resultScreen = document.getElementById('result-screen')
const finalScoreEl = document.getElementById('final-score')
const titleEl = document.querySelector("#test-screen h1")
const btnRestart = document.getElementById('btn-restart')
const btnHome = document.getElementById('btn-home')


function initQuiz() {
    const rawTopicId = sessionStorage.getItem("selectedTopicId")

    if (!rawTopicId) {
        window.location.href = "index.html"
        return
    }

    const topicId = Number(rawTopicId)
    const topic = getTopicById(topicId)
    questions = getQuestionsByTopic(topicId)

    if (!topic || questions.length === 0) {
        testScreen.innerHTML = "<p>Вопросы для этого теста не найдены.</p>"
        return
    }

    currentQuestionIndex = 0
    correctAnswersCount = 0

    titleEl.textContent = `Тест: ${topic.title}`
    loadQuestion()
}

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex]

    questionTextEl.textContent = currentQuestion.text
    progressTextEl.textContent = `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`

    optionsContainerEl.innerHTML = ''

    currentQuestion.options.forEach((option, index) => {
        const label = document.createElement('label')
        label.className = 'option-label'

        const radio = document.createElement('input')
        radio.type = 'radio'
        radio.name = 'answer'
        radio.value = index
        radio.onclick = () => {
            checkAnswer(index, currentQuestion.correct, optionsContainerEl)
        }

        const textSpan = document.createElement('span')
        textSpan.textContent = option

        label.appendChild(radio)
        label.appendChild(textSpan)
        optionsContainerEl.appendChild(label)
    })
}

function checkAnswer(selectedIndex, correctIndex, container) {
    const allLabels = container.querySelectorAll('.option-label')
    allLabels.forEach(label => label.classList.add('disabled'))

    allLabels[selectedIndex].classList.add('selected')

    if (selectedIndex === correctIndex) {
        correctAnswersCount++
    }

    setTimeout(() => {
        currentQuestionIndex++
        if (currentQuestionIndex < questions.length) {
            loadQuestion()
        } else {
            showResults()
        }
    }, 800)
}

function showResults() {
    testScreen.style.display = 'none'
    resultScreen.style.display = 'block'
    finalScoreEl.textContent = `${correctAnswersCount} / ${questions.length}`

    saveAttempt()
}

function saveAttempt() {
    const topicId = String(sessionStorage.getItem("selectedTopicId"))

    const history = storage.get("testHistory", {})
    const attempts = history[topicId] || []

    attempts.push({
        correct: correctAnswersCount,
        total: questions.length,
        date: new Date().toISOString(),
    })

    history[topicId] = attempts
    storage.set("testHistory", history)
}

btnRestart?.addEventListener('click', () => location.reload())

btnHome?.addEventListener('click', () => {
    sessionStorage.removeItem("selectedTopicId")
    window.location.href = "index.html"
})

initQuiz()