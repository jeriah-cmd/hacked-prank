// Fullscreen on load (user must interact first in most browsers)
function goFullscreen() {
  const elem = document.documentElement;
  if (elem.requestFullscreen) elem.requestFullscreen();
  else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
  else if (elem.msRequestFullscreen) elem.msRequestFullscreen();
}

// Try fullscreen after short delay (some browsers block auto)
setTimeout(goFullscreen, 800);

// Countdown timer (24 hours)
let timeLeft = 24 * 60 * 60; // seconds
const countdownEl = document.getElementById('countdown');

function updateTimer() {
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;
  countdownEl.textContent = 
    `${hours.toString().padStart(2,'0')}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
  
  if (timeLeft > 0) timeLeft--;
  else countdownEl.textContent = "00:00:00 — Time Expired";
}

setInterval(updateTimer, 1000);
updateTimer(); // initial call

// Fake progress bar (slowly fills to ~85% then stops)
let progress = 0;
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');

const progressInterval = setInterval(() => {
  if (progress < 85) {
    progress += Math.random() * 1.5;
    if (progress > 85) progress = 85;
    progressFill.style.width = progress + '%';
    progressText.textContent = Math.round(progress) + '%';
  }
}, 1200 + Math.random() * 800); // random speed variation

// Unlock button fake fail
document.getElementById('unlock-btn').addEventListener('click', () => {
  const input = document.getElementById('unlock-input').value.trim();
  const error = document.getElementById('error-msg');
  error.style.display = 'block';
  if (input.length > 0) {
    error.textContent = "Invalid or expired code. Contact your case officer.";
  }
});

// ESC key exit hint (press twice quickly to actually exit fullscreen)
let escCount = 0;
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    escCount++;
    if (escCount >= 2) {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    }
    setTimeout(() => escCount = 0, 400);
  }
});