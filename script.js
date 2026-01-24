
// State Management
let historyStack = [];
let currentStepId = null;
let appState = {};

// DOM Elements
const views = {
    splash: document.getElementById('view-splash'),
    question: document.getElementById('view-question'),
    result: document.getElementById('view-result')
};

const ui = {
    questionText: document.getElementById('question-text'),
    questionDesc: document.getElementById('question-desc'),
    optionsContainer: document.getElementById('options-container'),
    progressFill: document.getElementById('progress-fill'),
    resultScore: document.getElementById('result-score'),
    resultRisk: document.getElementById('result-risk'),
    resultManagement: document.getElementById('result-management')
};

// Navigation Functions
function switchView(viewName) {
    Object.values(views).forEach(el => el.classList.remove('active'));
    views[viewName].classList.add('active');
}

function startApp() {
    historyStack = [];
    appState = {};
    loadStep(oradsData.start);
    switchView('question');
}

function restartApp() {
    startApp();
}

function goBack() {
    if (historyStack.length > 0) {
        const prevStep = historyStack.pop();
        loadStep(prevStep, true);
    } else {
        switchView('splash');
    }
}

function loadStep(stepId, isBack = false) {
    const step = oradsData.steps[stepId];
    if (!step) {
        console.error("Step not found:", stepId);
        return;
    }

    currentStepId = stepId;

    // Update UI
    ui.questionText.textContent = step.question;
    ui.questionDesc.textContent = step.description || "";
    ui.optionsContainer.innerHTML = "";

    step.options.forEach(opt => {
        const btn = document.createElement('div');
        btn.className = 'option-btn';
        btn.textContent = opt.label;
        btn.onclick = () => handleOptionClick(opt);
        ui.optionsContainer.appendChild(btn);
    });

    // Progress Bar
    const depth = historyStack.length;
    // Adjust progress based on expected depth (~5 steps)
    const progress = Math.min((depth + 1) * 20, 95);
    ui.progressFill.style.width = `${progress}%`;
}

function handleOptionClick(option) {
    // Store variable if present
    if (option.setVar) {
        Object.assign(appState, option.setVar);
    }

    // If logic exists, show result
    if (option.logic) {
        showResult(option.logic);
    } else if (option.next) {
        // Navigate
        historyStack.push(currentStepId);
        loadStep(option.next);
    } else {
        console.error("Option has no target:", option);
    }
}

function showResult(logic) {
    ui.resultScore.textContent = logic.score;
    ui.resultRisk.textContent = logic.risk;
    ui.resultManagement.textContent = logic.management;

    // Color coding
    const scoreRaw = logic.score.replace("O-RADS ", "");
    const score = parseInt(scoreRaw);

    if (score >= 4 || scoreRaw === "5") {
        ui.resultScore.style.color = "#dc2626"; // Red
    } else if (score == 3) {
        ui.resultScore.style.color = "#d97706"; // Amber
    } else if (score == 1 || score == 2) {
        ui.resultScore.style.color = "#059669"; // Green
    } else {
        ui.resultScore.style.color = "#6b7280"; // Gray (0)
    }

    switchView('result');
}
