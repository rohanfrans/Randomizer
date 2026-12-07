
let startNumber;
let endNumber;

let count = 0;
let totalGenerated = 0;

let historyList = [];
let availableNumbers = [];

let roundCompleted = false;

const modal = document.getElementById("setupModal");
const completeModal = document.getElementById("completeModal");


// INITIALIZE APPLICATION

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


// SAVE NUMBER RANGE

function saveRange() {

    const start = document.getElementById("startInput").value;
    const end = document.getElementById("endInput").value;

    const error = document.getElementById("error");

    if (start.trim() === "" || end.trim() === "") {
        error.textContent = "Please enter both numbers.";
        return;
    }

    const s = Number(start);
    const e = Number(end);

    if (!Number.isSafeInteger(s) || !Number.isSafeInteger(e)) {
        error.textContent = "Enter valid whole numbers.";
        return;
    }

    if (s > e) {
        error.textContent = "Ending number must be greater than or equal to starting number.";
        return;
    }

    if (e - s > 9999) {
        error.textContent = "Maximum range is 10,000 numbers.";
        return;
    }

    startNumber = s;
    endNumber = e;

    sessionStorage.setItem(
        "numberRange",
        JSON.stringify({
            start: s,
            end: e
        })
    );

    modal.style.display = "none";

    historyList = [];
    totalGenerated = 0;

    document.getElementById("result").textContent = "?";
    document.getElementById("count").textContent = "0";
    document.getElementById("last").textContent = "-";

    updateRange();

    startNewRound();

    updateHistory();

}


// UPDATE RANGE DISPLAY

function updateRange() {

    document.getElementById("start").textContent = startNumber;
    document.getElementById("end").textContent = endNumber;

}


// START NEW ROUND

function startNewRound() {

    availableNumbers = [];

    for (let i = startNumber; i <= endNumber; i++) {
        availableNumbers.push(i);
    }

    // Shuffle all numbers randomly

    for (let i = availableNumbers.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [
            availableNumbers[i],
            availableNumbers[j]
        ] = [
            availableNumbers[j],
            availableNumbers[i]
        ];

    }

    count = 0;
    roundCompleted = false;

    document.getElementById("count").textContent = "0";

    document.getElementById("generateBtn").disabled = false;

    document.getElementById("hint").textContent =
        "Each number appears only once per round.";

    updateProgress();

}


// GENERATE NUMBER WITHOUT REPETITION

function generateNumber() {

    if (roundCompleted) {
        return;
    }

    if (availableNumbers.length === 0) {
        finishRound();
        return;
    }

    // Take one random number from shuffled list

    const number = availableNumbers.pop();

    const result = document.getElementById("result");

    result.classList.remove("animate");

    void result.offsetWidth;

    result.textContent = number;

    result.classList.add("animate");

    count++;
    totalGenerated++;

    // Update statistics

    document.getElementById("count").textContent = count;

    document.getElementById("last").textContent = number;

    // Add number to history

    historyList.unshift(number);

    updateHistory();

    updateProgress();

    // Check if all numbers are used

    if (availableNumbers.length === 0) {

        roundCompleted = true;

        document.getElementById("generateBtn").disabled = true;

        document.getElementById("hint").textContent =
            "All numbers used! Round completed.";

        setTimeout(() => {
            completeModal.style.display = "flex";
        }, 500);

    }

}


// UPDATE PROGRESS BAR

function updateProgress() {

    const total = endNumber - startNumber + 1;

    const used = count;

    const remaining = availableNumbers.length;

    const percentage = (used / total) * 100;

    document.getElementById("progressText").textContent =
        used + " / " + total;

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("usedText").textContent =
        "Used: " + used;

    document.getElementById("remainingText").textContent =
        "Remaining: " + remaining;

}


// ROUND COMPLETED

function finishRound() {

    roundCompleted = true;

    completeModal.style.display = "flex";

}


// START NEW ROUND

function newRound() {

    completeModal.style.display = "none";

    document.getElementById("result").textContent = "?";

    document.getElementById("last").textContent = "-";

    startNewRound();

}


// RESTART CURRENT ROUND

function restartRound() {

    const confirmRestart = confirm(
        "Are you sure you want to restart this round?"
    );

    if (!confirmRestart) {
        return;
    }

    completeModal.style.display = "none";

    historyList = [];

    document.getElementById("result").textContent = "?";

    document.getElementById("last").textContent = "-";

    updateHistory();

    startNewRound();

}


// UPDATE HISTORY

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


// CLEAR HISTORY

function clearHistory() {

    const confirmClear = confirm(
        "Do you want to clear the displayed history?"
    );

    if (!confirmClear) {
        return;
    }

    historyList = [];

    updateHistory();

}


// CHANGE RANGE

function changeRange() {

    completeModal.style.display = "none";

    document.getElementById("startInput").value = startNumber;

    document.getElementById("endInput").value = endNumber;

    document.getElementById("error").textContent = "";

    modal.style.display = "flex";

}


// START APPLICATION

initialize();
