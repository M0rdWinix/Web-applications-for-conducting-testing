/* import { topics } from "../data/tests.js";

const listOfTests = document.querySelector(".list-of-tests")

topics.forEach(test => {
    listOfTests.insertAdjacentHTML('beforeend', `
  <div class="list-item" id="${test.id}">
    <h2 class="list-item_tytle">${test.title}</h2>
    <p class="list-item_description">${test.description}</p>
  </div>
`)
}) */

import { topics } from "../data/index.js";

const listContainer = document.querySelector(".list-of-tests");

listContainer.innerHTML = topics
  .map(
    (t) => `
    <div class="list-item" data-topic-id="${t.id}">
      <h2 class="list-item_tytle">${t.title}</h2>
      <p class="list-item_description">${t.description}</p>
    </div>`
  )
  .join("");