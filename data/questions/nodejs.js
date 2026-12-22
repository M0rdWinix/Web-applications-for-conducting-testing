export const nodejsTopic = {
    topicId: 7,
    questions: [
        {
            text: "Что такое Node.js?",
            options: [
                "Среда выполнения JavaScript на сервере на основе движка V8",
                "Браузерный фреймворк",
                "База данных",
            ],
            correct: 0,
        },
        {
            text: "Какая функция используется для подключения встроенного модуля в Node.js (CommonJS)?",
            options: ["import", "require", "include"],
            correct: 1,
        },
        {
            text: "Какой встроенный модуль используется для работы с файловой системой?",
            options: ["fs", "file", "path"],
            correct: 0,
        },
        {
            text: "Какой встроенный модуль используется для работы с путями файлов?",
            options: ["fs", "path", "url"],
            correct: 1,
        },
        {
            text: "Что такое npm?",
            options: [
                "Менеджер пакетов для Node.js",
                "Среда выполнения JavaScript",
                "Встроенный модуль для работы с сетью",
            ],
            correct: 0,
        },
        {
            text: "Какой файл содержит метаданные проекта и список зависимостей?",
            options: ["package.json", "node_modules.json", "config.json"],
            correct: 0,
        },
        {
            text: "Что делает команда npm install?",
            options: [
                "Устанавливает зависимости из package.json",
                "Запускает сервер",
                "Создаёт новый проект",
            ],
            correct: 0,
        },
        {
            text: "Что такое callback-функция в контексте Node.js?",
            options: [
                "Функция, передаваемая в другую функцию и вызываемая по завершении",
                "Функция для обработки HTTP-запросов",
                "Метод модуля fs",
            ],
            correct: 0,
        },
        {
            text: "Какой объект предоставляет доступ к переменным окружения?",
            options: ["process.env", "global.env", "env.vars"],
            correct: 0,
        },
        {
            text: "Какой встроенный модуль используется для создания HTTP-сервера?",
            options: ["http", "server", "net"],
            correct: 0,
        },
        {
            text: "Что такое event loop в Node.js?",
            options: [
                "Механизм, позволяющий выполнять неблокирующие асинхронные операции",
                "Цикл for для перебора событий",
                "Модуль для работы с событиями",
            ],
            correct: 0,
        },
        {
            text: "Какой объект в Node.js является глобальным (аналог window в браузере)?",
            options: ["global", "window", "document"],
            correct: 0,
        },
        {
            text: "Что такое middleware в контексте Express?",
            options: [
                "Функция, обрабатывающая запрос до достижения маршрута",
                "Шаблонизатор",
                "База данных",
            ],
            correct: 0,
        },
        {
            text: "Какой метод модуля fs читает файл асинхронно?",
            options: ["fs.readFile", "fs.readFileSync", "fs.open"],
            correct: 0,
        },
        {
            text: "Что делает ключевое слово module.exports?",
            options: [
                "Экспортирует значения из модуля (CommonJS)",
                "Импортирует модуль",
                "Создаёт новый модуль",
            ],
            correct: 0,
        },
    ],
}