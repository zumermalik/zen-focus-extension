let timer;
let isRunning = false;
let currentDuration = 25 * 60; // Default 25 minutes in seconds
let timeLeft = currentDuration;

// DOM Elements
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const modeBtns = document.querySelectorAll('.mode-btn');
const themeToggle = document.getElementById('theme-toggle');

// Formats seconds into MM:SS
function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Timer Controls
function startTimer(isResuming = false) {
  if (isRunning) return;
  isRunning = true;
  
  // If starting fresh, calculate the exact future timestamp it should end
  if (!isResuming) {
    const endTime = Date.now() + (timeLeft * 1000);
    localStorage.setItem('zenFocusEndTime', endTime.toString());
  }

  timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timer);
      isRunning = false;
      localStorage.removeItem('zenFocusEndTime');
      alert('Session complete.'); 
    }
  }, 1000);
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timer);
  // Remove the end time so it doesn't calculate elapsed time while paused
  localStorage.removeItem('zenFocusEndTime'); 
}

function resetTimer() {
  pauseTimer();
  timeLeft = currentDuration;
  updateDisplay();
}

// Mode Switching (Focus, Short/Long Break)
modeBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // Update active class
    modeBtns.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');

    // Update time
    const minutes = parseInt(e.target.dataset.time);
    currentDuration = minutes * 60;
    resetTimer();
  });
});

// Theme Toggling
themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  
  // Swap icon based on theme
  const iconSvg = document.getElementById('theme-icon');
  if (newTheme === 'light') {
    // Sun icon
    iconSvg.innerHTML = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>`;
  } else {
    // Moon icon
    iconSvg.innerHTML = `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`;
  }
});

// Event Listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// --- INITIALIZATION ON POPUP OPEN ---
const savedEndTime = localStorage.getItem('zenFocusEndTime');

if (savedEndTime) {
  const now = Date.now();
  const remainingSeconds = Math.floor((parseInt(savedEndTime) - now) / 1000);

  if (remainingSeconds > 0) {
    // The timer is still active in the background, sync the UI and resume
    timeLeft = remainingSeconds;
    updateDisplay();
    startTimer(true); 
  } else {
    // The timer finished while the popup was closed
    localStorage.removeItem('zenFocusEndTime');
    timeLeft = 0;
    updateDisplay();
  }
} else {
  // Normal startup
  updateDisplay();
}