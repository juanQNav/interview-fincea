import { modules } from "./data/modules.js";
import { adjacentQuestion, getQuestionsForModule } from "./practice.js";

const elements = {
  moduleGrid: document.querySelector("#module-grid"),
  moduleSelect: document.querySelector("#module-select"),
  shuffleToggle: document.querySelector("#shuffle-toggle"),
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

function renderModulePicker() {
  elements.moduleGrid.replaceChildren();
  elements.moduleSelect.replaceChildren();

  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "Todos los módulos";
  elements.moduleSelect.append(allOption);

  for (const module of modules) {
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
    `;
    button.querySelector(".module-card__title").textContent = module.title;
    button.addEventListener("click", () => selectModule(module.id));
    elements.moduleGrid.append(button);
  }
  elements.moduleSelect.value = selectedModule;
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
  const questions = getQuestionsForModule(modules, selectedModule);
  const question = questions.find((item) => item.id === currentId) || questions[0];
  if (!question) return;
  currentId = question.id;

  const index = questions.findIndex((item) => item.id === currentId);
  elements.moduleName.textContent = question.moduleTitle;
  elements.questionNumber.textContent = `P${question.id}`;
  elements.questionText.textContent = question.prompt;
  elements.position.textContent = `${index + 1} de ${questions.length}`;
  elements.previousButton.disabled = !adjacentQuestion(questions, currentId, -1);
  elements.nextButton.disabled = !adjacentQuestion(questions, currentId, 1);
  elements.shuffleToggle.disabled = true;

  for (const button of elements.card.querySelectorAll("[data-rating]")) {
    button.disabled = true;
  }
  renderAnswer(question);
}

function selectModule(moduleId) {
  selectedModule = String(moduleId);
  currentId = getQuestionsForModule(modules, selectedModule)[0]?.id || 1;
  answerVisible = false;
  render();
}

function render() {
  renderModulePicker();
  renderQuestion();
}

function moveQuestion(direction) {
  const questions = getQuestionsForModule(modules, selectedModule);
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

render();
