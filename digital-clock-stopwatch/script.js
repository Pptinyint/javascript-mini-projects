// Digital Clock and Stopwatch
// The clock uses the real time from new Date().
// The stopwatch counts with setInterval and stores lap times.

// ---------- Digital Clock ----------

const clockText = document.getElementById("clock");
const dateText = document.getElementById("dateText");

// Add a 0 in front of single digit numbers: 5 becomes "05"
function twoDigits(num) {
  return String(num).padStart(2, "0");
}

// Update the clock and date text
function updateClock() {
  const now = new Date();
  clockText.textContent =
    twoDigits(now.getHours()) + ":" +
    twoDigits(now.getMinutes()) + ":" +
    twoDigits(now.getSeconds());
  dateText.textContent = now.toDateString();
}

updateClock();
setInterval(updateClock, 1000); // Update every second

// ---------- Stopwatch ----------

const stopwatchText = document.getElementById("stopwatch");
const startBtn = document.getElementById("startBtn");
const lapBtn = document.getElementById("lapBtn");
const resetBtn = document.getElementById("resetBtn");
const lapList = document.getElementById("lapList");

let stopwatchTimer = null; // The interval id, null when stopped
let startTime = 0; // Time when the stopwatch started (or resumed)
let savedTime = 0; // Time already counted before a pause
let lapCount = 0;

// Format milliseconds as MM:SS.cs (cs = hundredths of a second)
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const hundredths = Math.floor((ms % 1000) / 10);
  return twoDigits(minutes) + ":" + twoDigits(seconds) + "." + twoDigits(hundredths);
}

// Show the current stopwatch time
function showStopwatch() {
  const passed = Date.now() - startTime + savedTime;
  stopwatchText.textContent = formatTime(passed);
}

// Start or Stop button
startBtn.addEventListener("click", function () {
  if (stopwatchTimer === null) {
    // Start: remember when we started and tick every 10 ms
    startTime = Date.now();
    stopwatchTimer = setInterval(showStopwatch, 10);
    startBtn.textContent = "Stop";
  } else {
    // Stop: save the time counted so far and clear the timer
    clearInterval(stopwatchTimer);
    stopwatchTimer = null;
    savedTime = Date.now() - startTime + savedTime;
    startBtn.textContent = "Start";
  }
});

// Lap button: save the current time in the lap list
lapBtn.addEventListener("click", function () {
  if (stopwatchTimer === null && savedTime === 0) {
    return; // Nothing to save yet
  }
  lapCount = lapCount + 1;
  const li = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = "Lap " + lapCount;
  const time = document.createElement("span");
  time.textContent = stopwatchText.textContent;
  li.appendChild(label);
  li.appendChild(time);
  lapList.appendChild(li);
});

// Reset button: clear everything
resetBtn.addEventListener("click", function () {
  clearInterval(stopwatchTimer);
  stopwatchTimer = null;
  savedTime = 0;
  lapCount = 0;
  stopwatchText.textContent = "00:00.00";
  lapList.innerHTML = "";
  startBtn.textContent = "Start";
});
