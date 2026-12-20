import { engines } from "../data/engines.js";
import { questions } from "../data/questions.js";
import { $ } from "./dom.js";

export function buildQuestionSet({ engine, mode, difficulty, version, count }) {
    return questions
        .filter(question =>
            (question.engine === engine || question.engine === "all") &&
            (question.versions.includes(version) || question.versions.includes("all")) &&
            (mode === "random" || question.mode === mode || question.mode === "mixed") &&
            (difficulty === "expert" || question.difficulty === difficulty || question.difficulty === "easy")
        )
        .sort(() => 0.5 - Math.random())
        .slice(0, count);
}

export function renderQuestion({ questions, index, engine, difficulty, score, onAnswer }) {
    const question = questions[index];
    $("qnum").textContent = `Вопрос ${index + 1} из ${questions.length}`;
    $("question").textContent = question.q;
    $("info").textContent = `${engines[engine].name} | ${difficulty}`;
    $("score").textContent = score;
    $("progress").style.width = `${(index / questions.length) * 100}%`;
    $("answers").innerHTML = "";
    $("feedback").style.display = "none";
    $("next").style.display = "none";

    question.a.forEach((answer, answerIndex) => {
        const button = document.createElement("button");
        button.className = "answer";
        button.type = "button";
        button.textContent = answer;
        button.addEventListener("click", () => onAnswer(answerIndex, button));
        $("answers").appendChild(button);
    });
}

export function markAnswer(question, chosenIndex, chosenButton) {
    document.querySelectorAll(".answer").forEach(button => button.disabled = true);

    if (chosenIndex === question.c) {
        chosenButton.classList.add("correct");
        return true;
    }

    chosenButton.classList.add("wrong");
    document.querySelectorAll(".answer")[question.c]?.classList.add("correct");
    return false;
}

export function showFeedback(message) {
    $("feedback").textContent = message;
    $("feedback").style.display = "block";
    $("next").style.display = "block";
}
