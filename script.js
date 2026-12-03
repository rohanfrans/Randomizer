
let startNumber;
let endNumber;
let count = 0;
let historyList = [];

const modal = document.getElementById("setupModal");

// Initialize application
function initialize() {
    const savedRange = sessionStorage.getItem("numberRange");

    if (savedRange) {
        const range = JSON.parse(savedRange);
        startNumber = range.start;
        endNumber = range.end;

        modal.style.display = "none";
        updateRange();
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

    startNumber = s;
    endNumber = e;

    sessionStorage.setItem("numberRange", JSON.stringify({
        start: startNumber,
        end: endNumber
    }));

    modal.style.display = "none";

    document.getElementById("result").textContent = "?";
    updateRange();
}

// Update range display
function updateRange() {
    document.getElementById("start").textContent = startNumber;
    document.getElementById("end").textContent = endNumber;
}

// Generate random number
function generateNumber() {
    const random = crypto.getRandomValues(new Uint32Array(1))[0];
    const range = endNumber - startNumber + 1;

    // Uniform random integer
    const limit = Math.floor(4294967296 / range) * range;
    let value = random;

    while (value >= limit) {
        value = crypto.getRandomValues(new Uint32Array(1))[0];
    }

    const number = startNumber + (value % range);

    const result = document.getElementById("result");

    result.classList.remove("animate");
    void result.offsetWidth;

    result.textContent = number;
    result.classList.add("animate");

    count++;

    document.getElementById("count").textContent = count;
    document.getElementById("last").textContent = number;

    historyList.unshift(number);

    if (historyList.length > 10) {
        historyList.pop();
    }

    updateHistory();
}

// Update recent number history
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

// Start
initialize();
