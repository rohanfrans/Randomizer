
let startNumber;
let endNumber;
let count = 0;
let historyList = [];
let availableNumbers = [];

// Initialize
function initialize() {
    const savedRange = sessionStorage.getItem("numberRange");

    if (savedRange) {
        const range = JSON.parse(savedRange);
        startNumber = range.start;
        endNumber = range.end;

        modal.style.display = "none";
        updateRange();
        startNewRound();
    } else {
        modal.style.display = "flex";
    }
}

// Save range
function saveRange() {
    const start = document.getElementById("startInput").value;
    const end = document.getElementById("endInput").value;
    const error = document.getElementById("error");

    if (start.trim() === "" || end.trim() === "") {
        error.textContent = "Enter both numbers.";
        return;
    }

    const s = Number(start);
    const e = Number(end);

    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(e)) {
        error.textContent = "Enter valid whole numbers.";
        return;
    }

    if (s > e) {
        error.textContent = "End must be greater than or equal to start.";
        return;
    }

    if (e - s > 9999) {
        error.textContent = "Maximum range is 10,000 numbers.";
        return;
    }

    startNumber = s;
    endNumber = e;

    sessionStorage.setItem("numberRange", JSON.stringify({
        start: s,
        end: e
    }));

    modal.style.display = "none";

    count = 0;
    historyList = [];

    document.getElementById("result").textContent = "?";
    document.getElementById("count").textContent = "0";
    document.getElementById("last").textContent = "-";

    updateRange();
    startNewRound();
    updateHistory();
}

// Start a new round
function startNewRound() {
    availableNumbers = [];

    for (let i = startNumber; i <= endNumber; i++) {
        availableNumbers.push(i);
    }

    // Shuffle numbers
    for (let i = availableNumbers.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [availableNumbers[i], availableNumbers[j]] =
        [availableNumbers[j], availableNumbers[i]];
    }

    count = 0;
}

// Display range
function updateRange() {
    document.getElementById("start").textContent = startNumber;
    document.getElementById("end").textContent = endNumber;
}

// Generate without repetition
function generateNumber() {

    if (availableNumbers.length === 0) {
        document.getElementById("message")?.remove();

        alert("All numbers have been generated! Starting a new round.");

        startNewRound();
        return;
    }

    const number = availableNumbers.pop();

    const result = document.getElementById("result");

    result.classList.remove("animate");
    void result.offsetWidth;

    result.textContent = number;
    result.classList.add("animate");

    count++;

    document.getElementById("count").textContent = count;
    document.getElementById("last").textContent = number;

    historyList.unshift(number);

    updateHistory();

    if (availableNumbers.length === 0) {
        setTimeout(() => {
            alert("Round completed! All numbers have been generated.");
        }, 300);
    }
}

// Update history
function updateHistory() {
    const history = document.getElementById("history");

    if (historyList.length === 0) {
        history.innerHTML =
            '<p class="empty">Your generated numbers will appear here.</p>';
        return;
    }

    history.innerHTML = historyList
        .map(num => `<span>${num}</span>`)
        .join("");
}

// Clear history
function clearHistory() {
    historyList = [];
    count = 0;

    document.getElementById("count").textContent = 0;
    document.getElementById("last").textContent = "-";

    updateHistory();
}

// Change range
function changeRange() {
    document.getElementById("startInput").value = startNumber;
    document.getElementById("endInput").value = endNumber;
    document.getElementById("error").textContent = "";

    modal.style.display = "flex";
}

initialize();
