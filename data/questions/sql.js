export const sqlTopic = {
    topicId: 8,
    questions: [
        {
            text: "Какая команда используется для выборки данных из таблицы?",
            options: ["GET", "SELECT", "FETCH"],
            correct: 1,
        },
        {
            text: "Какая команда добавляет новые строки в таблицу?",
            options: ["INSERT INTO", "ADD ROW", "CREATE"],
            correct: 0,
        },
        {
            text: "Какая команда обновляет существующие данные?",
            options: ["UPDATE", "MODIFY", "CHANGE"],
            correct: 0,
        },
        {
            text: "Какая команда удаляет строки из таблицы?",
            options: ["REMOVE", "DELETE", "DROP"],
            correct: 1,
        },
        {
            text: "Какой оператор используется для фильтрации строк в SELECT?",
            options: ["WHERE", "HAVING", "FILTER"],
            correct: 0,
        },
        {
            text: "Какой тип JOIN возвращает только совпадающие строки из обеих таблиц?",
            options: ["LEFT JOIN", "INNER JOIN", "FULL JOIN"],
            correct: 1,
        },
        {
            text: "Что такое первичный ключ (PRIMARY KEY)?",
            options: [
                "Поле, уникально идентифицирующее каждую строку таблицы",
                "Первое поле таблицы",
                "Поле с внешним ключом",
            ],
            correct: 0,
        },
        {
            text: "Что такое внешний ключ (FOREIGN KEY)?",
            options: [
                "Поле, ссылающееся на первичный ключ другой таблицы",
                "Уникальное поле текущей таблицы",
                "Индекс таблицы",
            ],
            correct: 0,
        },
        {
            text: "Какая агрегатная функция считает количество строк?",
            options: ["SUM()", "COUNT()", "AVG()"],
            correct: 1,
        },
        {
            text: "Какой оператор используется для сортировки результатов?",
            options: ["ORDER BY", "SORT BY", "GROUP BY"],
            correct: 0,
        },
        {
            text: "Какое ключевое слово используется для группировки строк?",
            options: ["ORDER BY", "GROUP BY", "PARTITION BY"],
            correct: 1,
        },
        {
            text: "Какой оператор используется для поиска по шаблону?",
            options: ["LIKE", "MATCH", "SEARCH"],
            correct: 0,
        },
        {
            text: "Какая команда создаёт новую таблицу?",
            options: ["CREATE TABLE", "MAKE TABLE", "NEW TABLE"],
            correct: 0,
        },
        {
            text: "Что делает оператор DISTINCT?",
            options: [
                "Убирает дублирующиеся строки из результата",
                "Сортирует результат",
                "Объединяет таблицы",
            ],
            correct: 0,
        },
        {
            text: "Какое ключевое слово используется для ограничения количества возвращаемых строк?",
            options: ["LIMIT", "TOP", "MAX"],
            correct: 0,
        },
    ],
}