export const gitTopic = {
    topicId: 4,
    questions: [
        {
            text: "Какая команда создаёт новый локальный репозиторий?",
            options: ["git clone", "git init", "git start"],
            correct: 1,
        },
        {
            text: "Какая команда добавляет изменения в индекс (staging area)?",
            options: ["git commit", "git add", "git push"],
            correct: 1,
        },
        {
            text: "Какая команда фиксирует изменения с сообщением?",
            options: ["git commit -m \"...\"", "git save", "git log"],
            correct: 0,
        },
        {
            text: "Какая команда создаёт новую ветку?",
            options: ["git branch new-branch", "git new new-branch", "git checkout new-branch"],
            correct: 0,
        },
        {
            text: "Какая команда переключает на другую ветку?",
            options: ["git switch branch", "git move branch", "git goto branch"],
            correct: 0,
        },
        {
            text: "Какая команда отправляет локальные коммиты в удалённый репозиторий?",
            options: ["git pull", "git push", "git fetch"],
            correct: 1,
        },
        {
            text: "Какая команда получает изменения из удалённого репозитория и сливает их?",
            options: ["git push", "git pull", "git commit"],
            correct: 1,
        },
        {
            text: "Что такое merge conflict?",
            options: [
                "Ситуация, когда Git не может автоматически слить изменения",
                "Ошибка при отправке коммитов",
                "Удаление ветки",
            ],
            correct: 0,
        },
        {
            text: "Какая команда показывает историю коммитов?",
            options: ["git log", "git history", "git show"],
            correct: 0,
        },
        {
            text: "Какая команда клонирует удалённый репозиторий?",
            options: ["git init", "git clone", "git fetch"],
            correct: 1,
        },
        {
            text: "Что делает команда git status?",
            options: [
                "Показывает состояние рабочей директории и индекса",
                "Отправляет изменения на сервер",
                "Создаёт коммит",
            ],
            correct: 0,
        },
        {
            text: "Какая команда отменяет изменения в рабочей директории до последнего коммита?",
            options: ["git restore file", "git delete file", "git reset --hard file"],
            correct: 0,
        },
        {
            text: "Что такое pull request (merge request)?",
            options: [
                "Запрос на слияние изменений из одной ветки в другую",
                "Команда Git для загрузки файлов",
                "Тип коммита",
            ],
            correct: 0,
        },
        {
            text: "Какая команда перебазирует текущую ветку на другую?",
            options: ["git rebase", "git merge", "git cherry-pick"],
            correct: 0,
        },
        {
            text: "Что делает файл .gitignore?",
            options: [
                "Указывает файлы и папки, которые Git должен игнорировать",
                "Хранит список веток",
                "Содержит настройки удалённых репозиториев",
            ],
            correct: 0,
        },
    ],
}