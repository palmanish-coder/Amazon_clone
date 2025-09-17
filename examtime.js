// Show current date and time on page load
function showDateTime() {
  let now = new Date();
  document.getElementById("currentDateTime").innerText =
    "Current Date & Time: " + now.toLocaleString();
}
showDateTime(); // initial call

// Update live digital clock (top right)
setInterval(() => {
  let clock = new Date();
  document.getElementById("digitalClock").innerText =
    clock.toLocaleTimeString();
}, 1000);

let timer; // for countdown
let duration = 60; // 1 minute exam (in seconds)

function startExam() {
  let startTime = new Date();
  document.getElementById("examStart").innerText =
    "Exam started at: " + startTime.toLocaleTimeString();

  let timeLeft = duration;

  // Clear old data
  document.getElementById("message").innerText = "";
  document.getElementById("countdown").innerText = "";

  // Start countdown using setInterval
  timer = setInterval(() => {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;
    document.getElementById("countdown").innerText =
      "Time Left: " + minutes + "m " + seconds + "s";

    timeLeft--;

    if (timeLeft < 0) {
      clearInterval(timer);

      // After timer ends → setTimeout message
      setTimeout(() => {
        document.getElementById("message").innerText =
          "⏰ Time’s Up! Submit your answers.";
      }, 500);
    }
  }, 1000);
}