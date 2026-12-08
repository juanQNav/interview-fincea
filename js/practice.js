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

export function shuffleQuestions(questions, random = Math.random) {
  const shuffled = [...questions];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[target]] = [shuffled[target], shuffled[index]];
  }
  if (
    shuffled.length > 1 &&
    shuffled.every((question, index) => question === questions[index])
  ) {
    shuffled.push(shuffled.shift());
  }
  return shuffled;
}

const validRatings = new Set(["know", "unclear", "unknown"]);

export function calculateProgress(questions, ratings) {
  const progress = {
    total: questions.length,
    rated: 0,
    know: 0,
    unclear: 0,
    unknown: 0,
    unrated: 0,
    completion: 0,
  };

  for (const question of questions) {
    const rating = ratings[question.id];
    if (validRatings.has(rating)) {
      progress.rated += 1;
      progress[rating] += 1;
    } else {
      progress.unrated += 1;
    }
  }

  progress.completion = progress.total
    ? Math.round((progress.rated / progress.total) * 100)
    : 0;
  return progress;
}

export function loadRatings(storage, validQuestionIds, key = "fincea-interview-practice-v1") {
  try {
    const value = JSON.parse(storage.getItem(key) || "{}");
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    const validIds = new Set(validQuestionIds.map(String));
    return Object.fromEntries(
      Object.entries(value).filter(
        ([id, rating]) => validIds.has(id) && validRatings.has(rating),
      ),
    );
  } catch {
    return {};
  }
}

export function saveRatings(
  storage,
  ratings,
  key = "fincea-interview-practice-v1",
) {
  try {
    storage.setItem(key, JSON.stringify(ratings));
    return true;
  } catch {
    return false;
  }
}
