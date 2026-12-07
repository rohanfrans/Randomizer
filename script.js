
let startNumber;
let endNumber;

let count = 0;
let historyList = [];
let availableNumbers = [];
let roundCompleted = false;

const modal = document.getElementById("setupModal");
const completeModal = document.getElementById("completeModal");


// =================================
// INITIALIZE APPLICATION
// =================================

function initialize() {

    // Always hide both popups on startup
    modal.style.display = "none";
    completeModal.style.display = "none";

    const savedRange = sessionStorage.getItem("numberRange");

    if (savedRange) {

        const range = JSON.parse(savedRange);

        startNumber = range.start;
        endNumber = range.end;

        updateRange();

        startNewRound();

    } else {

        // Ask for range only when not configured
        modal.style.display = "flex";

    }

}


// =================================
// SAVE NUMBER RANGE
// =================================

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
    completeModal.style.display = "none";

    historyList = [];

    document.getElementById("result").textContent = "?";
    document.getElementById("last").textContent = "-";

    updateRange();
    updateHistory();

    startNewRound();

}


// =================================
// UPDATE RANGE DISPLAY
// =================================

function updateRange() {

    document.getElementById("start").textContent = startNumber;
    document.getElementById("end").textContent = endNumber;

}


// =================================
// START NEW ROUND
// =================================

function startNewRound() {

    availableNumbers = [];

    // Add every number in the selected range
    for (let i = startNumber; i <= endNumber; i++) {
        availableNumbers.push(i);
    }

    // Shuffle numbers randomly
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
    historyList = [];

    document.getElementById("result").textContent = "?";
    document.getElementById("count").textContent = "0";
    document.getElementById("last").textContent = "-";

    document.getElementById("generateBtn").disabled = false;

    document.getElementById("hint").textContent =
        "Each number appears only once per round.";

    updateHistory();
    updateProgress();

}


// =================================
// GENERATE RANDOM NUMBER
// WITHOUT REPETITION
// =================================

function generateNumber() {

    // Stop if round already completed
    if (roundCompleted) {
        return;
    }

    // Check remaining numbers
    if (availableNumbers.length === 0) {
        return;
    }

    // Take one number from shuffled list
    const number = availableNumbers.pop();

    const result = document.getElementById("result");

    // Animation
    result.classList.remove("animate");

    void result.offsetWidth;

    result.textContent = number;

    result.classList.add("animate");

    // Update count
    count++;

    document.getElementById("count").textContent = count;

    document.getElementById("last").textContent = number;

    // Add generated number to history
    historyList.unshift(number);

    updateHistory();
    updateProgress();

    // Check round completion
    if (availableNumbers.length === 0) {

        roundCompleted = true;

        document.getElementById("generateBtn").disabled = true;

        document.getElementById("hint").textContent =
            "All numbers generated successfully!";

        // Show completion popup ONLY after last number
        setTimeout(() => {

            if (roundCompleted) {
                completeModal.style.display = "flex";
            }

        }, 500);

    }

}


// =================================
// UPDATE PROGRESS BAR
// =================================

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


// =================================
// START NEW ROUND BUTTON
// =================================

function newRound() {

    completeModal.style.display = "none";

    startNewRound();

}


// =================================
// RESTART CURRENT ROUND
// =================================

function restartRound() {

    const confirmRestart = confirm(
        "Are you sure you want to restart this round?"
    );

    if (!confirmRestart) {
        return;
    }

    completeModal.style.display = "none";

    startNewRound();

}


// =================================
// UPDATE HISTORY
// =================================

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


// =================================
// CLEAR HISTORY DISPLAY
// =================================

function clearHistory() {

    const confirmClear = confirm(
        "Do you want to clear the displayed history?"
    );

    if (!confirmClear) {
        return;
    }

    // Only clears visual history.
    // Does NOT make previously generated numbers available again.

    historyList = [];

    updateHistory();

}


// =================================
// CHANGE NUMBER RANGE
// =================================

function changeRange() {

    completeModal.style.display = "none";

    document.getElementById("startInput").value = startNumber;

    document.getElementById("endInput").value = endNumber;

    document.getElementById("error").textContent = "";

    modal.style.display = "flex";

}


// =================================
// START APPLICATION
// =================================

initialize();

