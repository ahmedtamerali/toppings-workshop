let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

const stop_watch = document.getElementById("time");
const start_button = document.getElementById("start");
const stop_button = document.getElementById("stop");
const reset_button = document.getElementById("reset");

function updateTime() {
    seconds++;  
    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }
    if (minutes >= 60) {
        minutes = 0;
        hours++;
    }

    let h = String(hours).padStart(2, '0');
    let m = String(minutes).padStart(2, '0');
    let s = String(seconds).padStart(2, '0');

    stop_watch.textContent = `${h}:${m}:${s}`;
  }

start_button.addEventListener("click", () => {
  if (timer === null) {
    timer = setInterval(updateTime, 1000);
  }
})

stop_button.addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
})

reset_button.addEventListener("click", () => {
  seconds = 0;
  minutes = 0;
  hours = 0;
  stop_watch.textContent = "00:00:00";
})