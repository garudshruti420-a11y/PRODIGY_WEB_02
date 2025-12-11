let timer;
let seconds = 0;
let running = false;

function updateDisplay() {
    let hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    let mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    let secs = String(seconds % 60).padStart(2, '0');

    document.getElementById('display').innerText = `${hrs}:${mins}:${secs}`;
}

function startStopwatch() {
    if (!running) {
        running = true;
        timer = setInterval(() => {
            seconds++;
            updateDisplay();
        }, 1000);
    }
}

function pauseStopwatch() {
    running = false;
    clearInterval(timer);
}

function resetStopwatch() {
    running = false;
    clearInterval(timer);
    seconds = 0;
    updateDisplay();
    document.getElementById('laps').innerHTML = "";
}

function lapTime() {
    if (running) {
        let lap = document.createElement("li");
        lap.innerText = document.getElementById('display').innerText;
        document.getElementById('laps').appendChild(lap);
    }
}
