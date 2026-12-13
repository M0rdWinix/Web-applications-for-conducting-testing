const listContainer = document.querySelector(".list-of-tests")
const testMenu = document.querySelector(".settingOfTest")
const closeButton = testMenu.querySelector(".settingOfTest_closeButton")
const overlay = document.querySelector(".overlay")
const newNameOfTest = testMenu.querySelector(".settingOfTest_name")
const newDescriptionOfTest = testMenu.querySelector(".settingOfTest_description")
const startButton = testMenu.querySelector(".settingOfTest_startButton")

let selectedTopicId = null

listContainer.addEventListener("click", (e) => {
    const item = e.target.closest(".list-item")
    if (!item) return

    selectedTopicId = Number(item.dataset.topicId)

    testMenu.style.display = "flex"
    overlay.style.display = "flex"

    newNameOfTest.textContent = item.querySelector(".list-item_tytle").textContent
    newDescriptionOfTest.textContent = item.querySelector(".list-item_description").textContent
})

closeButton.addEventListener("click", () => {
    testMenu.style.display = "none"
    overlay.style.display = "none"
    selectedTopicId = null
})

startButton.addEventListener("click", () => {
    if (!selectedTopicId) return

    sessionStorage.setItem("selectedTopicId", selectedTopicId)
    window.location.href = "test.html"
})