/* const listItems = document.querySelectorAll(".list-item")

const testMenu = document.querySelector(".settingOfTest")
const closeButton = testMenu.querySelector(".settingOfTest_closeButton")
const overlay = document.querySelector('.overlay')

listItems.forEach((test) => {
    test.addEventListener("click", () => {
        testMenu.style.display = "flex"
        overlay.style.display = "flex"

        const nameOfTest = test.querySelector(".list-item_tytle")
        const newNameOfTest = testMenu.querySelector(".settingOfTest_name")
        
        newNameOfTest.textContent = nameOfTest.textContent

        const descriptionOfTest = test.querySelector(".list-item_description")
        const newDescriptionOfTest = testMenu.querySelector(".settingOfTest_description")

        newDescriptionOfTest.textContent = descriptionOfTest.textContent
    })
})

closeButton.addEventListener('click', () => {
    testMenu.style.display = 'none'
    overlay.style.display = "none"
})

const startButton = testMenu.querySelector(".settingOfTest_startButton") 

startButton.addEventListener('click', () => {
    window.location.href = 'test.html'
}) */

const listContainer = document.querySelector(".list-of-tests");
const testMenu = document.querySelector(".settingOfTest");
const closeButton = testMenu.querySelector(".settingOfTest_closeButton");
const overlay = document.querySelector(".overlay");
const newNameOfTest = testMenu.querySelector(".settingOfTest_name");
const newDescriptionOfTest = testMenu.querySelector(".settingOfTest_description");
const startButton = testMenu.querySelector(".settingOfTest_startButton");

let selectedTopicId = null;

// Делегирование — работает даже если список отрендерился позже
listContainer.addEventListener("click", (e) => {
    const item = e.target.closest(".list-item");
    if (!item) return;

    selectedTopicId = Number(item.dataset.topicId);

    testMenu.style.display = "flex";
    overlay.style.display = "flex";

    newNameOfTest.textContent = item.querySelector(".list-item_tytle").textContent;
    newDescriptionOfTest.textContent = item.querySelector(".list-item_description").textContent;
});

closeButton.addEventListener("click", () => {
    testMenu.style.display = "none";
    overlay.style.display = "none";
    selectedTopicId = null;
});

startButton.addEventListener("click", () => {
    if (!selectedTopicId) return;

    sessionStorage.setItem("selectedTopicId", selectedTopicId);
    window.location.href = "test.html";
});