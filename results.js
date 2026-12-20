import { $, hide, show } from "./dom.js";

export function renderResults({ correct, wrong, score, total }) {
    hide($("quiz"));
    show($("result"));

    const percent = Math.round((correct / total) * 100);
    $("percent").textContent = percent + "%";
    $("fraction").textContent = `${correct} / ${total}`;
    $("correct").textContent = correct;
    $("wrong").textContent = wrong;
    $("points").textContent = score;

    let rank = "Новичок";
    if (percent >= 90) rank = "Легенда Моддинга";
    else if (percent >= 70) rank = "Опытный Моддер";
    else if (percent >= 50) rank = "Ученик";

    $("rank").textContent = rank;
    $("verdict").textContent = `Ты набрал ${score} баллов. Продолжай практиковаться!`;
    $("achievement").textContent = percent === 100
        ? "🏆 Достижение: идеальный результат!"
        : percent >= 70
            ? "⭐ Достижение: уверенный моддер!"
            : "🎮 Продолжай изучать FNF-моддинг!";
}
