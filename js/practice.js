export function getQuestionsForModule(modules, moduleId) {
  if (String(moduleId) === "all") {
    return modules.flatMap((module) => module.questions);
  }
  return modules.find((module) => String(module.id) === String(moduleId))?.questions || [];
}

export function adjacentQuestion(questions, currentId, direction) {
  const index = questions.findIndex((question) => question.id === currentId);
  return questions[index + direction] || null;
}
