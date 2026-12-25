// Target Ramadan Date (Expected Ramadan 2027 start date in Pakistan)
// Tip: To test the "Ramadan Mubarak" screen, temporarily set this to a past date!
const ramadanDate = new Date("February 9, 2027 00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = ramadanDate - now;

  // If countdown finishes
  if (distance <= 0) {
    document.getElementById("countdown-section").style.display = "none";
    document.getElementById("mubarak-section").style.display = "block";
    clearInterval(timerInterval);
    return;
  }

  // Time calculations
  const totalDays = Math.floor(distance / (1000 * 60 * 60 * 24));
  const months = Math.floor(totalDays / 30);
  const remainingAfterMonths = totalDays % 30;
  const weeks = Math.floor(remainingAfterMonths / 7);
  const days = remainingAfterMonths % 7;

  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Update HTML with leading zeros
  document.getElementById("months").innerText = String(months).padStart(2, "0");
  document.getElementById("weeks").innerText = String(weeks).padStart(2, "0");
  document.getElementById("days").innerText = String(days).padStart(2, "0");
  document.getElementById("hours").innerText = String(hours).padStart(2, "0");
  document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
  document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}

// Run immediately and then every 1 second
updateCountdown();
const timerInterval = setInterval(updateCountdown, 1000);
