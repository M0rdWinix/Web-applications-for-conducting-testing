import { topics } from "./topics.js";
import { questions } from "./questions/index.js";

export { topics, questions };

export const getTopicById = (id) =>
  topics.find((t) => t.id === id);

export const getQuestionsByTopic = (topicId) =>
  questions.filter((q) => q.topicId === topicId);

export const getQuiz = (topicId) => {
  const topic = getTopicById(topicId);
  if (!topic) return null;
  return { topic, questions: getQuestionsByTopic(topicId) };
};