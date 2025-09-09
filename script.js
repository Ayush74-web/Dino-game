let score = 0;
let cross = true;
let gameStarted = false;

// High Score load from localStorage
let highScore = localStorage.getItem("highScore") || 0;
updateHighScore(highScore);

const dino = document.querySelector(".dino");
const obstacle = document.querySelector(".obstacle");
const gameOver = document.querySelector(".gameOver");
const restartBtn = document.querySelector(".restartBtn");
const jumpBtn = document.querySelector(".jumpBtn"); // mobile jump button

// 🔹 Function to make dino jump
function dinoJump() {
  if (!gameStarted) {
    startGame();
  }

  if (!dino.classList.contains("animateDino")) {
    dino.classList.add("animateDino");
    setTimeout(() => dino.classList.remove("animateDino"), 600);
  }
}

// 🔹 Keyboard controls
document.onkeydown = function (e) {
  if (e.code === "Space" || e.code === "ArrowUp") {
    dinoJump();
  }
};

// 🔹 Mobile tap control (tap anywhere on screen)
document.addEventListener("touchstart", function () {
  dinoJump();
});

// 🔹 Jump button control (mobile button)
if (jumpBtn) {
  jumpBtn.addEventListener("click", dinoJump);
}

// 🔹 Start Game Function
function startGame() {
  score = 0;
  updateScore(score);
  gameOver.style.display = "none";
  restartBtn.style.display = "none";
  obstacle.classList.add("obstacleAni");
  gameStarted = true;
}

// 🔹 Restart Function
restartBtn.addEventListener("click", () => {
  startGame();
});

// 🔹 Collision + Score Check
setInterval(() => {
  if (!gameStarted) return;

  let dx = parseInt(window.getComputedStyle(dino).getPropertyValue("left"));
  let dy = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));

  let ox = parseInt(window.getComputedStyle(obstacle).getPropertyValue("left"));
  let oy = parseInt(window.getComputedStyle(obstacle).getPropertyValue("top"));

  let offsetX = Math.abs(dx - ox);
  let offsetY = Math.abs(dy - oy);

  if (offsetX < 80 && offsetY < 120) {
    // Collision → Game Over
    gameOver.style.display = "block";
    restartBtn.style.display = "block";
    obstacle.classList.remove("obstacleAni");
    gameStarted = false;

    // ✅ High score update
    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore);
      updateHighScore(highScore);
    }
  } else if (offsetX < 120 && cross) {
    // Passed obstacle → score++
    score += 1;
    updateScore(score);

    cross = false;
    setTimeout(() => (cross = true), 1000);

    // Speed up obstacle
    let aniDur = parseFloat(
      window.getComputedStyle(obstacle).getPropertyValue("animation-duration")
    );
    let newDur = aniDur > 1 ? aniDur - 0.05 : aniDur;
    obstacle.style.animationDuration = newDur + "s";
  }
}, 100);

// 🔹 Update Score UI
function updateScore(score) {
  document.querySelector(".scoreCont").innerHTML = "Your Score: " + score;
}

// 🔹 Update High Score UI
function updateHighScore(hs) {
  document.querySelector(".highScoreCont").innerHTML = "High Score: " + hs;
}
