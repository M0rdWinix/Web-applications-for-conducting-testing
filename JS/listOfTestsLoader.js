import { topics } from "../data/index.js"

const listContainer = document.querySelector(".list-of-tests")

listContainer.innerHTML = topics
  .map(
    (t) => `
    <div class="list-item" data-topic-id="${t.id}">
      <h2 class="list-item_tytle">${t.title}</h2>
      <p class="list-item_description">${t.description}</p>
    </div>`
  )
  .join("")