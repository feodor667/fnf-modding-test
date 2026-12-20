import { engines } from "./data/engines.js";
import { $, hide, show } from "./modules/dom.js";
import { renderEngines, fillVersions, updateEngineSelection } from "./modules/engine-selection.js";
import { buildQuestionSet, renderQuestion, markAnswer, showFeedback } from "./modules/quiz.js";
import { renderResults } from "./modules/results.js";

let selectedEngine = "psych";
let selectedMode = "modding";
let currentQuestions = [];
let currentQuestion = 0;
let score = 0;
let correct = 0;
let wrong = 0;

function selectEngine(key) {
    selectedEngine = key;
    updateEngineSelection(key);
    fillVersions(key);
}

function startQuiz() {
    currentQuestions = buildQuestionSet({
        engine: selectedEngine,
        mode: selectedMode,
        difficulty: $("difficulty").value,
        version: $("version").value,
        count: Number.parseInt($("count").value, 10)
    });

    if (currentQuestions.length === 0) {
        alert("Нет вопросов под эти настройки. Выбери другой движок/сложность");
        return;
    }

    currentQuestion = 0;
    score = 0;
    correct = 0;
    wrong = 0;

    hide($("setup"));
    hide($("result"));
    show($("quiz"));
    showCurrentQuestion();
}

function showCurrentQuestion() {
    renderQuestion({
        questions: currentQuestions,
        index: currentQuestion,
        engine: selectedEngine,
        difficulty: $("difficulty").value,
        score,
        onAnswer: answerQuestion
    });
}

function answerQuestion(answerIndex, button) {
    const question = currentQuestions[currentQuestion];
    const isCorrect = markAnswer(question, answerIndex, button);

    if (isCorrect) {
        score += 10;
        correct++;
    } else {
        wrong++;
    }

    $("score").textContent = score;
    showFeedback(question.e);
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion >= currentQuestions.length) {
        renderResults({ correct, wrong, score, total: currentQuestions.length });
        return;
    }

    showCurrentQuestion();
}

function backToSetup() {
    hide($("result"));
    hide($("quiz"));
    show($("setup"));
}

function restart() {
    startQuiz();
}

function init() {
    renderEngines(selectedEngine, selectEngine);
    fillVersions(selectedEngine);

    document.querySelectorAll(".mode").forEach(modeCard => {
        modeCard.addEventListener("click", () => {
            document.querySelectorAll(".mode").forEach(card => card.classList.remove("active"));
            modeCard.classList.add("active");
            selectedMode = modeCard.dataset.mode;
        });
    });

    $("start").addEventListener("click", startQuiz);
    $("next").addEventListener("click", nextQuestion);
    $("restart").addEventListener("click", restart);
    $("backToSetup").addEventListener("click", backToSetup);
}

init();
