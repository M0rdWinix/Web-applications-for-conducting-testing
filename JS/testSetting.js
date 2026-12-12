const listItems = document.querySelectorAll(".list-item")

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

