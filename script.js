function updateCountdown() {
  // Lebanon timezone (Asia/Beirut)
  const now = new Date().toLocaleString("en-US", { timeZone: "Asia/Beirut" });
  const currentTime = new Date(now);

  const nextMidnight = new Date(currentTime);
  nextMidnight.setHours(24, 0, 0, 0);

  const remainingMs = nextMidnight - currentTime;
  const hours = Math.floor(remainingMs / (1000 * 60 * 60));
  const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remainingMs % (1000 * 60)) / 1000);

  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;

  // Remaining hours in current year
  const endOfYear = new Date(`December 31, ${currentTime.getFullYear()} 23:59:59`);
  const remainingYearMs = endOfYear - currentTime;
  const yearHours = Math.floor(remainingYearMs / (1000 * 60 * 60));

  document.getElementById("yearHours").textContent = yearHours.toLocaleString();
  document.getElementById("year").textContent = currentTime.getFullYear();
}

// Run immediately + update every second
setInterval(updateCountdown, 1000);
updateCountdown();
