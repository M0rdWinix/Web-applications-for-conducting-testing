import { topics } from "./topics.js"
import { questionTopics } from "./questions/index.js"

export const getTopicById = (id) =>
  topics.find((t) => t.id === id)

export const getQuestionsByTopic = (topicId) => {
  const group = questionTopics.find((t) => t.topicId === topicId)
  return group ? group.questions : []
}

export const getQuiz = (topicId) => {
  const topic = getTopicById(topicId)
  if (!topic) return null
  return { topic, questions: getQuestionsByTopic(topicId) }
}

export { topics }