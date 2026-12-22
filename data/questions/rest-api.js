export const restApiTopic = {
    topicId: 9,
    questions: [
        {
            text: "Какой HTTP-метод используется для получения данных?",
            options: ["POST", "GET", "PUT"],
            correct: 1,
        },
        {
            text: "Какой HTTP-метод используется для создания ресурса?",
            options: ["GET", "POST", "PATCH"],
            correct: 1,
        },
        {
            text: "Какой HTTP-метод используется для полного обновления ресурса?",
            options: ["PUT", "PATCH", "POST"],
            correct: 0,
        },
        {
            text: "Какой HTTP-метод используется для частичного обновления ресурса?",
            options: ["PUT", "PATCH", "UPDATE"],
            correct: 1,
        },
        {
            text: "Какой HTTP-метод используется для удаления ресурса?",
            options: ["REMOVE", "DELETE", "DROP"],
            correct: 1,
        },
        {
            text: "Какой статус-код означает успешный запрос?",
            options: ["200 OK", "404 Not Found", "500 Internal Server Error"],
            correct: 0,
        },
        {
            text: "Какой статус-код означает, что ресурс не найден?",
            options: ["400 Bad Request", "404 Not Found", "403 Forbidden"],
            correct: 1,
        },
        {
            text: "Какой статус-код означает, что ресурс успешно создан?",
            options: ["200 OK", "201 Created", "204 No Content"],
            correct: 1,
        },
        {
            text: "Что означает принцип stateless в REST?",
            options: [
                "Сервер не хранит состояние клиента между запросами",
                "Клиент не хранит данные",
                "Все запросы кэшируются",
            ],
            correct: 0,
        },
        {
            text: "Что такое идемпотентность HTTP-метода?",
            options: [
                "Повторный запрос даёт тот же результат, что и первый",
                "Запрос всегда возвращает 200",
                "Метод работает только с GET",
            ],
            correct: 0,
        },
        {
            text: "Какой статус-код означает ошибку на стороне клиента?",
            options: ["4xx", "5xx", "3xx"],
            correct: 0,
        },
        {
            text: "Какой статус-код означает ошибку на стороне сервера?",
            options: ["4xx", "5xx", "2xx"],
            correct: 1,
        },
        {
            text: "Что обычно содержится в теле ответа с кодом 204 No Content?",
            options: ["Пустое тело", "JSON с данными", "HTML-страница"],
            correct: 0,
        },
        {
            text: "Какой заголовок указывает тип передаваемых данных?",
            options: ["Content-Type", "Accept", "Authorization"],
            correct: 0,
        },
        {
            text: "Какой принцип REST предполагает единообразный интерфейс и использование ресурсов по URI?",
            options: ["Uniform Interface", "Stateless", "Cacheable"],
            correct: 0,
        },
    ],
}