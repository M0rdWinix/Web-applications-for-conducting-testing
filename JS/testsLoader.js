import { tests } from "./tests.js";

const listOfTests = document.querySelector(".list-of-tests")

tests.forEach(test => {
    listOfTests.insertAdjacentHTML('beforeend', `
  <div class="list-item">
    <h2>${test.title}</h2>
    <p>${test.description}</p>
  </div>
`)
})