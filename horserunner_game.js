// === SETUP CANVAS ===
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// === GAME STATE ===
let gameRunning = false;
let score = 0;
let speed = 6;
let showGameOverMenu = false;

// === IMAGES ===
const bg = new Image();
bg.src = "assets/images/background.jpg";

const cactus = new Image();
cactus.src = "assets/images/cactus.png";

const horse = new Image();
horse.src = "assets/images/horse.png"; // cal static

// === POSITIONS ===
const horseDrawWidth = 220;
const horseDrawHeight = 180;

let horseX = 150;
let horseY = canvas.height - horseDrawHeight - 40;

let cactusX = canvas.width + 200;
let cactusY = canvas.height - 120;

// === JUMP LOGIC ===
let jumping = false;
let jumpVelocity = 0;
const gravity = 1.4;
const jumpStrength = 28;

// === START BUTTON ===
document.getElementById("startBtn").addEventListener("click", startGame);

// === MENU BUTTON ===
document.getElementById("menuBtn").addEventListener("click", () => {
    window.location.href = "horserunner.html";
});

// === START GAME ===
function startGame() {
    document.getElementById("startBtn").style.display = "none";

    score = 0;
    cactusX = canvas.width + 200;
    let horseY = canvas.height - horseDrawHeight - 10;
    jumping = false;
    jumpVelocity = 0;
    showGameOverMenu = false;

    gameRunning = true;
    gameLoop();
}

// === INPUT HANDLER ===
document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !jumping && gameRunning) {
        jumping = true;
        jumpVelocity = -jumpStrength;
    }
});

// === DRAW HORSE ===
function drawHorse() {
    ctx.drawImage(horse, horseX, horseY, horseDrawWidth, horseDrawHeight);
}

// === UPDATE ===
function update() {
    // Move cactus
    cactusX -= speed;
    if (cactusX < -80) {
        cactusX = canvas.width + Math.random() * 300;
        score++;
    }

    // Jump physics
    if (jumping) {
        horseY += jumpVelocity;
        jumpVelocity += gravity;

        if (horseY >= canvas.height - horseDrawHeight - 40) {
            horseY = canvas.height - horseDrawHeight - 40;
            jumping = false;
        }
    }

    // === HITBOX CORECT ===
const horseHitLeft = horseX + 60;
const horseHitRight = horseX + horseDrawWidth - 40;
const horseHitTop = horseY + 20;
const horseHitBottom = horseY + horseDrawHeight - 5;

const cactusLeft = cactusX + 20;
const cactusRight = cactusX + 60;
const cactusTop = cactusY + 10;
const cactusBottom = cactusY + 70;

if (
    horseHitRight > cactusLeft &&
    horseHitLeft < cactusRight &&
    horseHitBottom > cactusTop &&
    horseHitTop < cactusBottom
) {
    gameOver();
}

}

// === DRAW ===
function draw() {
    ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
    ctx.drawImage(cactus, cactusX, cactusY, 80, 80);
    drawHorse();

    ctx.fillStyle = "white";
    ctx.font = "24px Arial";
    ctx.fillText("Score: " + score, 20, 40);

    if (showGameOverMenu) {
        drawGameOverMenu();
    }
}

// === GAME OVER MENU ===
function drawGameOverMenu() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#ff3b3b";
    ctx.font = "72px Impact";
    ctx.textAlign = "center";
    ctx.fillText("YOU DIED!", canvas.width / 2, canvas.height / 2 - 40);

    ctx.fillStyle = "white";
    ctx.font = "32px Arial";
    ctx.fillText("Score: " + score, canvas.width / 2, canvas.height / 2 + 10);

    ctx.fillStyle = "#ff4444";
    ctx.fillRect(canvas.width / 2 - 100, canvas.height / 2 + 60, 200, 60);

    ctx.strokeStyle = "white";
    ctx.lineWidth = 3;
    ctx.strokeRect(canvas.width / 2 - 100, canvas.height / 2 + 60, 200, 60);

    ctx.fillStyle = "white";
    ctx.font = "28px Arial";
    ctx.fillText("RESTART", canvas.width / 2, canvas.height / 2 + 100);
}

// === GAME LOOP ===
function gameLoop() {
    if (!gameRunning) return;

    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// === GAME OVER ===
function gameOver() {
    gameRunning = false;
    showGameOverMenu = true;
}

// === CLICK RESTART ===
canvas.addEventListener("click", (e) => {
    if (!showGameOverMenu) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    if (
        mouseX >= canvas.width / 2 - 100 &&
        mouseX <= canvas.width / 2 + 100 &&
        mouseY >= canvas.height / 2 + 60 &&
        mouseY <= canvas.height / 2 + 120
    ) {
        startGame();
    }
});
