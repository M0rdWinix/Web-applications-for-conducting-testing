export const javascriptQuestions = [
  {
    topicId: 1,
    text: "Какой оператор используется для строгого сравнения (с учётом типа) в JavaScript?",
    options: ["==", "===", "="],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Какой тип данных возвращает оператор typeof null?",
    options: ["'null'", "'object'", "'undefined'"],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Как объявить переменную, которую нельзя переприсвоить?",
    options: ["var", "let", "const"],
    correct: 2,
  },
  {
    topicId: 1,
    text: "Что выведет console.log(0.1 + 0.2 === 0.3)?",
    options: ["true", "false", "NaN"],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Какой метод массива создаёт новый массив, применяя функцию к каждому элементу?",
    options: ["forEach", "map", "filter"],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Что такое «замыкание» (closure) в JavaScript?",
    options: [
      "Функция, которая вызывается немедленно после объявления",
      "Функция, которая имеет доступ к переменным из своей внешней области видимости даже после завершения внешней функции",
      "Способ блокировки изменения объекта",
    ],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Какой результат у выражения '5' + 3 в JavaScript?",
    options: ["8", "'53'", "NaN"],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Что делает метод JSON.parse()?",
    options: [
      "Преобразует объект JavaScript в строку JSON",
      "Преобразует строку JSON в объект JavaScript",
      "Проверяет валидность JSON",
    ],
    correct: 1,
  },
  {

    topicId: 1,
    text: "Какое значение имеет this внутри обычной функции, вызванной без контекста в нестрогом режиме?",
    options: ["undefined", "глобальный объект (window в браузере)", "null"],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Какой из способов объявления функции поддерживает «поднятие» (hoisting) в полной мере?",
    options: [
      "Функциональное выражение (const fn = function() {})",
      "Объявление функции (function fn() {})",
      "Стрелочная функция (const fn = () => {})",
    ],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Что выведет console.log(typeof undefined)?",
    options: ["'null'", "'undefined'", "'object'"],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Какой оператор используется для проверки наличия свойства в объекте, включая унаследованные свойства?",
    options: ["in", "hasOwnProperty", "instanceof"],
    correct: 0,
  },
  {
    topicId: 1,
    text: "Что делает метод Array.prototype.reduce()?",
    options: [
      "Возвращает новый массив с отфильтрованными элементами",
      "Сводит массив к одному значению, применяя функцию-аккумулятор",
      "Сортирует массив на месте",
    ],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Какой результат у выражения [] + [] в JavaScript?",
    options: ["[]", "'' (пустая строка)", "undefined"],
    correct: 1,
  },
  {
    topicId: 1,
    text: "Что такое «асинхронная функция» (async function) в JavaScript?",
    options: [
      "Функция, которая выполняется в отдельном потоке",
      "Функция, которая всегда возвращает Promise и позволяет использовать await внутри",
      "Функция, которая вызывается только через setTimeout",
    ],
    correct: 1,
  },
]