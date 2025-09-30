const colors = ["green", "red", "yellow", "blue"];
let sequence = [];
let userSequence = [];
let level = 0;
let started = false;

const levelText = document.getElementById("level");
const startBtn = document.getElementById("start");
const buttons = colors.map(color => document.getElementById(color));

function nextSequence() {
  userSequence = [];
  level++;
  levelText.textContent = "Level: " + level;
  const randomColor = colors[Math.floor(Math.random() * 4)];
  sequence.push(randomColor);
  playSequence();
}

function playSequence() {
  let i = 0;
  const interval = setInterval(() => {
    activateButton(sequence[i]);
    i++;
    if (i >= sequence.length) clearInterval(interval);
  }, 600);
}

function activateButton(color) {
  const btn = document.getElementById(color);
  btn.classList.add("active");
  setTimeout(() => btn.classList.remove("active"), 300);
}

function handleUserClick(e) {
  if (!started) return;
  const color = e.target.id;
  userSequence.push(color);
  activateButton(color);
  checkAnswer(userSequence.length - 1);
}

function checkAnswer(current) {
  if (userSequence[current] !== sequence[current]) {
    levelText.textContent = "Game Over! Press Start";
    started = false;
    sequence = [];
    level = 0;
    return;
  }
  if (userSequence.length === sequence.length) {
    setTimeout(nextSequence, 1000);
  }
}

startBtn.onclick = () => {
  if (!started) {
    started = true;
    sequence = [];
    level = 0;
    nextSequence();
  }
};

buttons.forEach(btn => btn.onclick = handleUserClick);