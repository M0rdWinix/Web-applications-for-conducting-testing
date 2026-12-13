import { getQuestionsByTopic, getTopicById } from "../data/index.js"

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


function initQuiz() {
    const topicId = Number(sessionStorage.getItem("selectedTopicId")) || 1

    const topic = getTopicById(topicId)
    
    questions = getQuestionsByTopic(topicId)

    if (!topic || questions.length === 0) {
        testScreen.innerHTML = "<p>Вопросы для этого теста не найдены.</p>"
        return
    }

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
}

initQuiz()