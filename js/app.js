import { modules } from "./data/modules.js";
import {
  adjacentQuestion,
  calculateProgress,
  getQuestionsForModule,
  loadRatings,
  saveRatings,
  shuffleQuestions,
} from "./practice.js";

const allQuestions = modules.flatMap((module) => module.questions);
const STORAGE_KEY = "fincea-interview-practice-v1";
const elements = {
  moduleGrid: document.querySelector("#module-grid"),
  moduleSelect: document.querySelector("#module-select"),
  shuffleToggle: document.querySelector("#shuffle-toggle"),
  globalProgress: document.querySelector("#global-progress"),
  moduleProgress: document.querySelector("#module-progress"),
  saveStatus: document.querySelector("#save-status"),
  card: document.querySelector("#flashcard"),
  moduleName: document.querySelector("#question-module"),
  questionNumber: document.querySelector("#question-number"),
  questionText: document.querySelector("#question-text"),
  answer: document.querySelector("#answer"),
  revealButton: document.querySelector("#reveal-button"),
  previousButton: document.querySelector("#previous-button"),
  nextButton: document.querySelector("#next-button"),
  position: document.querySelector("#question-position"),
};

let selectedModule = "all";
let currentId = 1;
let answerVisible = false;
let shuffleEnabled = false;
let questionOrder = [];
let ratings = {};

try {
  ratings = loadRatings(
    window.localStorage,
    allQuestions.map(({ id }) => id),
    STORAGE_KEY,
  );
} catch {
  ratings = {};
}

function persistRatings() {
  try {
    const saved = saveRatings(window.localStorage, ratings, STORAGE_KEY);
    elements.saveStatus.textContent = saved
      ? "Progreso guardado en este dispositivo"
      : "No se pudo guardar el progreso localmente";
  } catch {
    elements.saveStatus.textContent = "No se pudo guardar el progreso localmente";
  }
}

function renderModulePicker() {
  elements.moduleGrid.replaceChildren();
  elements.moduleSelect.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Todos los módulos";
  elements.moduleSelect.append(allOption);

  for (const module of modules) {
    const progress = calculateProgress(module.questions, ratings);
    const option = document.createElement("option");
    option.value = String(module.id);
    option.textContent = `M${module.id} · ${module.title}`;
    elements.moduleSelect.append(option);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "module-card";
    button.setAttribute("aria-pressed", String(selectedModule === String(module.id)));
    button.innerHTML = `
      <span class="module-card__index">M${module.id}</span>
      <span class="module-card__title"></span>
      <span class="module-card__range">P${module.firstQuestion}–P${module.lastQuestion}</span>
      <span class="module-card__progress">${progress.rated}/25 · ${progress.completion}%</span>
    `;
    button.querySelector(".module-card__title").textContent = module.title;
    button.addEventListener("click", () => selectModule(module.id));
    elements.moduleGrid.append(button);
  }
  elements.moduleSelect.value = selectedModule;
  elements.shuffleToggle.checked = shuffleEnabled;
}

function selectedQuestions() {
  const questions = getQuestionsForModule(modules, selectedModule);
  if (!shuffleEnabled || questionOrder.length !== questions.length) return questions;
  const byId = new Map(questions.map((question) => [question.id, question]));
  const ordered = questionOrder.map((id) => byId.get(id)).filter(Boolean);
  return ordered.length === questions.length ? ordered : questions;
}

function progressMarkup(progress, label) {
  return `
    <div class="progress-heading">
      <strong>${label}</strong>
      <span>${progress.rated}/${progress.total} · ${progress.completion}%</span>
    </div>
    <div class="progress-track" role="progressbar" aria-valuenow="${progress.completion}" aria-valuemin="0" aria-valuemax="100" aria-label="Progreso ${label}">
      <span style="width: ${progress.completion}%"></span>
    </div>
    <div class="score-row">
      <span class="score score--know">Sí sé <b>${progress.know}</b></span>
      <span class="score score--unclear">No tengo muy claro <b>${progress.unclear}</b></span>
      <span class="score score--unknown">No sé <b>${progress.unknown}</b></span>
    </div>
  `;
}

function renderProgress() {
  const overall = calculateProgress(allQuestions, ratings);
  elements.globalProgress.innerHTML = progressMarkup(overall, "Global");

  if (selectedModule !== "all") {
    const module = modules.find(({ id }) => String(id) === selectedModule);
    elements.moduleProgress.innerHTML = progressMarkup(
      calculateProgress(module.questions, ratings),
      `M${module.id}`,
    );
    return;
  }

  elements.moduleProgress.innerHTML = `
    <div class="progress-heading">
      <strong>Avance por módulo</strong>
      <span>Preguntas calificadas</span>
    </div>
    <div class="module-breakdown">
      ${modules
        .map((module) => {
          const progress = calculateProgress(module.questions, ratings);
          return `<span><b>M${module.id}</b> ${progress.rated}/25</span>`;
        })
        .join("")}
    </div>
  `;
}

function appendAnswerBlock(title, text) {
  const section = document.createElement("section");
  section.className = "answer-section";
  const heading = document.createElement("h3");
  heading.textContent = title;
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  section.append(heading, paragraph);
  elements.answer.append(section);
}

function renderAnswer(question) {
  elements.answer.replaceChildren();
  elements.answer.hidden = !answerVisible;
  elements.revealButton.textContent = answerVisible ? "Ocultar respuesta" : "Mostrar respuesta";
  if (!answerVisible) return;

  appendAnswerBlock("Respuesta breve", question.pitch);
  appendAnswerBlock("Explicación técnica", question.explanation);

  if (question.diagram) {
    const figure = document.createElement("figure");
    figure.className = "diagram";
    const image = document.createElement("img");
    image.src = `assets/diagrams/${question.diagram[0]}`;
    image.alt = question.diagram[1];
    const caption = document.createElement("figcaption");
    caption.textContent = question.diagram[1];
    figure.append(image, caption);
    elements.answer.append(figure);
  }
}

function renderQuestion() {
  const questions = selectedQuestions();
  const question = questions.find((item) => item.id === currentId) || questions[0];
  if (!question) return;
  currentId = question.id;

  const index = questions.findIndex((item) => item.id === currentId);
  elements.moduleName.textContent = question.moduleTitle;
  elements.questionNumber.textContent = `P${question.id}`;
  elements.questionText.textContent = question.prompt;
  elements.position.textContent = `${index + 1} de ${questions.length}`;
  elements.card.dataset.rating = ratings[currentId] || "unrated";
  elements.previousButton.disabled = !adjacentQuestion(questions, currentId, -1);
  elements.nextButton.disabled = !adjacentQuestion(questions, currentId, 1);
  elements.shuffleToggle.disabled = false;

  for (const button of elements.card.querySelectorAll("[data-rating]")) {
    button.setAttribute("aria-pressed", String(ratings[currentId] === button.dataset.rating));
  }
  renderAnswer(question);
}

function selectModule(moduleId) {
  selectedModule = String(moduleId);
  const questions = getQuestionsForModule(modules, selectedModule);
  questionOrder = shuffleEnabled
    ? shuffleQuestions(questions).map(({ id }) => id)
    : [];
  currentId = selectedQuestions()[0]?.id || 1;
  answerVisible = false;
  render();
}

function render() {
  renderModulePicker();
  renderProgress();
  renderQuestion();
}

function moveQuestion(direction) {
  const questions = selectedQuestions();
  const next = adjacentQuestion(questions, currentId, direction);
  if (!next) return;
  currentId = next.id;
  answerVisible = false;
  renderQuestion();
}

elements.moduleSelect.addEventListener("change", (event) => selectModule(event.target.value));
elements.revealButton.addEventListener("click", () => {
  answerVisible = !answerVisible;
  renderQuestion();
});
elements.previousButton.addEventListener("click", () => moveQuestion(-1));
elements.nextButton.addEventListener("click", () => moveQuestion(1));
elements.shuffleToggle.addEventListener("change", (event) => {
  shuffleEnabled = event.target.checked;
  const questions = getQuestionsForModule(modules, selectedModule);
  questionOrder = shuffleEnabled
    ? shuffleQuestions(questions).map(({ id }) => id)
    : [];
  currentId = selectedQuestions()[0]?.id || 1;
  answerVisible = false;
  render();
});

for (const button of elements.card.querySelectorAll("[data-rating]")) {
  button.addEventListener("click", () => {
    const rating = button.dataset.rating;
    if (ratings[currentId] === rating) {
      delete ratings[currentId];
    } else {
      ratings[currentId] = rating;
    }
    persistRatings();
    render();
    elements.card.querySelector(`[data-rating="${rating}"]`)?.focus({ preventScroll: true });
  });
}

render();
