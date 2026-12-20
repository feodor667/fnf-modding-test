import { engines } from "../data/engines.js";
import { $ } from "./dom.js";

export function renderEngines(selectedEngine, onSelect) {
    const grid = $("engines");
    grid.innerHTML = "";

    Object.entries(engines).forEach(([key, engine]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "engine" + (key === selectedEngine ? " active" : "");
        button.innerHTML = `
            <div class="engine-icon">${engine.icon}</div>
            <div class="engine-name">${engine.name}</div>
            <div class="engine-desc">${engine.desc}</div>
        `;
        button.addEventListener("click", () => onSelect(key));
        grid.appendChild(button);
    });
}

export function updateEngineSelection(selectedEngine) {
    document.querySelectorAll(".engine").forEach(button => {
        button.classList.toggle("active", button.querySelector(".engine-name")?.textContent === engines[selectedEngine].name);
    });
}

export function fillVersions(engineKey) {
    const select = $("version");
    select.innerHTML = "";

    engines[engineKey].versions.forEach(version => {
        const option = document.createElement("option");
        option.value = version;
        option.textContent = version;
        select.appendChild(option);
    });
}
