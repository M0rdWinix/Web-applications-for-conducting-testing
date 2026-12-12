import { tests } from "../data/tests.js";

const listOfTests = document.querySelector(".list-of-tests")

tests.forEach(test => {
    listOfTests.insertAdjacentHTML('beforeend', `
  <div class="list-item">
    <h2 class="list-item_tytle">${test.title}</h2>
    <p class="list-item_description">${test.description}</p>
  </div>
`)
})