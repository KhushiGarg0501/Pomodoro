// Select DOM elements
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("b1");
const stopBtn = document.getElementById("b2");
const resetBtn = document.getElementById("b3");
const shortBreakBtn = document.getElementById("b4");
const longBreakBtn = document.getElementById("b5");

let timer;
let timeLeft = 25 * 60;
let isRunning = false;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function updateDisplay() {
  timerDisplay.textContent = formatTime(timeLeft);
}

function startTimer() {
  if (isRunning) return;

  isRunning = true;
  startBtn.style.display = "none";
  stopBtn.style.display = "inline-block";

  timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timer);
      isRunning = false;
      stopBtn.style.display = "none";
      startBtn.style.display = "inline-block";
      alarmSound.play(); // Play selected sound
      alert("Time's up!");
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  isRunning = false;
  startBtn.style.display = "inline-block";
  stopBtn.style.display = "none";
}

function resetTimer() {
  stopTimer();
  timeLeft = 25 * 60;
  updateDisplay();
}

function setShortBreak() {
  stopTimer();
  timeLeft = (localStorage.getItem("shortBreak") || 5) * 60;
  updateDisplay();
}

function setLongBreak() {
  stopTimer();
  timeLeft = (localStorage.getItem("longBreak") || 15) * 60;
  updateDisplay();
}

function setPomodoro() {
  stopTimer();
  timeLeft = (localStorage.getItem("pomodoro") || 25) * 60;
  updateDisplay();
}

updateDisplay();
stopBtn.style.display = "none";

const settingsBtn = document.getElementById("b6");
const modal = document.getElementById("settingsModal");
const closeBtn = document.getElementById("closeModal");
const saveBtn = document.getElementById("saveSettings");

let alarmSound = new Audio("bell.mp3");
let customSound = null;

// Unlock audio on first user interaction
let audioUnlocked = false;
startBtn.addEventListener("click", () => {
  if (!audioUnlocked) {
    alarmSound.play().then(() => {
      alarmSound.pause();
      alarmSound.currentTime = 0;
      audioUnlocked = true;
      startTimer();
    }).catch(() => {
      startTimer(); // Fallback if autoplay is blocked
    });
  } else {
    startTimer();
  }
});




stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
shortBreakBtn.addEventListener("click", setShortBreak);
longBreakBtn.addEventListener("click", setLongBreak);

// Settings modal setup
settingsBtn.addEventListener("click", () => {
  modal.style.display = "block";
  document.getElementById("pomodoroInput").value = localStorage.getItem("pomodoro") || 25;
  document.getElementById("shortBreakInput").value = localStorage.getItem("shortBreak") || 5;
  document.getElementById("longBreakInput").value = localStorage.getItem("longBreak") || 15;
  document.getElementById("alarmSoundSelect").value = localStorage.getItem("alarmSound") || "beep";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

saveBtn.addEventListener("click", () => {
  localStorage.setItem("pomodoro", document.getElementById("pomodoroInput").value);
  localStorage.setItem("shortBreak", document.getElementById("shortBreakInput").value);
  localStorage.setItem("longBreak", document.getElementById("longBreakInput").value);

  const selectedSound = document.getElementById("alarmSoundSelect").value;
  localStorage.setItem("alarmSound", selectedSound);

  if (selectedSound === "custom" && customSound) {
    alarmSound.src = customSound;
  } else {
    alarmSound.src = `${selectedSound}.mp3`;
  }

  if (!isRunning) {
    timeLeft = (localStorage.getItem("pomodoro") || 25) * 60;
    updateDisplay();
  }

  modal.style.display = "none";
});

window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});

// Sound configuration
const alarmSoundSelect = document.getElementById('alarmSoundSelect');
const customSoundContainer = document.getElementById('customSoundContainer');
const customSoundInput = document.getElementById('customSoundInput');
const soundPreview = document.getElementById('soundPreview');

alarmSoundSelect.addEventListener('change', () => {
  customSoundContainer.style.display = alarmSoundSelect.value === 'custom' ? 'block' : 'none';

  if (alarmSoundSelect.value !== 'custom') {
    alarmSound.src = `${alarmSoundSelect.value}.mp3`;
    alarmSound.play();
  }
});

customSoundInput.addEventListener('change', function (e) {
  const file = e.target.files[0];

  if (file && file.type === 'audio/mpeg') {
    if (file.size > 1048576) {
      alert('File size too large! Max 1MB allowed.');
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      customSound = e.target.result;
      soundPreview.src = customSound;
      soundPreview.style.display = 'block';
      alarmSound.src = customSound;
      alarmSound.play();
    };
    reader.readAsDataURL(file);
  } else {
    alert('Please upload a valid MP3 file!');
  }
});

function loadSettings() {
  const savedSettings = JSON.parse(localStorage.getItem('soundSettings'));
  if (savedSettings) {
    alarmSoundSelect.value = savedSettings.selected;
    customSound = savedSettings.custom;

    if (savedSettings.selected === 'custom') {
      customSoundContainer.style.display = 'block';
      if (savedSettings.custom) {
        soundPreview.src = savedSettings.custom;
        soundPreview.style.display = 'block';
      }
    }

    alarmSound.src = savedSettings.custom || `${savedSettings.selected}.mp3`;
  }
}

loadSettings();



  const addBtn = document.getElementById("addTodoBtn");
  const todoInput = document.getElementById("todoInput");
  const todoList = document.getElementById("todoList");

  // Add task
  addBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;
    span.addEventListener("click", () => {
      span.classList.toggle("completed");
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(span);
    li.appendChild(removeBtn);
    todoList.appendChild(li);

    todoInput.value = "";
  });

  // Add 'Enter' key functionality
  todoInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      addBtn.click();
    }
  });

  // Clear all button (optional)
  const clearbtn = document.getElementById("clearbtn");

  clearbtn.addEventListener("click", () => {
    
    todoList.innerHTML = "";
  });
  


 
