const startBtn = document.getElementById("startBtn");
const dateTimeInput = document.getElementById("datetime");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const message = document.getElementById("message");

let countdownInterval;

startBtn.addEventListener("click", () => {
  const targetDate = new Date(dateTimeInput.value).getTime();
  if (!targetDate) {
    alert("Please select a valid date and time!");
    return;
  }

  clearInterval(countdownInterval);
  message.textContent = "";

  countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      clearInterval(countdownInterval);
      daysEl.textContent = hoursEl.textContent = minutesEl.textContent = secondsEl.textContent = "00";
      message.textContent = "🎉 Time's up!";
      return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    daysEl.textContent = days.toString().padStart(2, "0");
    hoursEl.textContent = hours.toString().padStart(2, "0");
    minutesEl.textContent = minutes.toString().padStart(2, "0");
    secondsEl.textContent = seconds.toString().padStart(2, "0");
  }, 1000);
});
