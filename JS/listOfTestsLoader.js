import { topics } from "../data/index.js"
import { storage } from "./storage.js"

const listContainer = document.querySelector(".list-of-tests")

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function getBestResult(topicId) {
  const history = storage.get("testHistory", {})
  const attempts = history[String(topicId)] || []
  if (attempts.length === 0) return null

  const best = Math.max(...attempts.map((a) => a.correct))
  const bestAttempt = attempts.find((a) => a.correct === best)
  return {
    correct: best,
    total: bestAttempt.total,
    attempts: attempts.length,
  }
}

listContainer.innerHTML = topics
  .map((t) => {
    const best = getBestResult(t.id)
    const bestLine = best
      ? `<p class="list-item_best">Лучший результат: ${best.correct} / ${best.total} , Попыток: ${best.attempts}</p>`
      : ""

    return `
    <div class="list-item" data-topic-id="${t.id}">
      <h2 class="list-item_tytle">${escapeHtml(t.title)}</h2>
      <p class="list-item_description">${escapeHtml(t.description)}</p>
      ${bestLine}
    </div>`
  })
  .join("")