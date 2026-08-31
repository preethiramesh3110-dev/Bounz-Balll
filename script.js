// ================================
// BOUNZ BALLL GAME
// ================================


// PAGE ELEMENTS

const loginPage = document.getElementById("loginPage");
const homePage = document.getElementById("homePage");
const gamePage = document.getElementById("gamePage");
const settingsPage = document.getElementById("settingsPage");

const gameOver = document.getElementById("gameOver");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");


// GAME VARIABLES

let currentLevel = 1;

let moveLeft = false;
let moveRight = false;

let score = 0;

let gameRunning = false;

let animationId;


// BALL

let ball = {
    x: 400,
    y: 400,
    radius: 15,
    speedX: 4,
    speedY: -5,
    color: "red"
};


// PLAYER PLATFORM

let player = {
    x: 350,
    y: 450,
    width: 100,
    height: 15,
    speed: 7
};


// OBSTACLES

let obstacles = [];


// SETTINGS

let soundOn = true;
let volume = 0.5;


// ================================
// LOGIN
// ================================

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {

        document.getElementById("loginMessage").textContent =
            "Please enter username and password.";

        return;
    }

    loginPage.classList.add("hidden");
    homePage.classList.remove("hidden");
}


// ================================
// START GAME
// ================================

function startGame(level) {

    currentLevel = level;

    homePage.classList.add("hidden");
    settingsPage.classList.add("hidden");
    gamePage.classList.remove("hidden");

    gameOver.classList.add("hidden");

    document.getElementById("levelText").textContent =
        "Level " + level;

    score = 0;

    document.getElementById("scoreText").textContent =
        "Score: 0";

    setupLevel();

    gameRunning = true;

    cancelAnimationFrame(animationId);

    gameLoop();
}


// ================================
// LEVEL SETTINGS
// ================================

function setupLevel() {

    // Reset player

    player.x = 350;

    // Reset ball

    ball.x = 400;
    ball.y = 380;

    ball.speedY = -5;

    // Difficulty

    if (currentLevel === 1) {

        ball.speedX = 3;
        ball.speedY = -4;

    } else if (currentLevel === 2) {

        ball.speedX = 4;
        ball.speedY = -5;

    } else if (currentLevel === 3) {

        ball.speedX = 5;
        ball.speedY = -6;

    } else if (currentLevel === 4) {

        ball.speedX = 6;
        ball.speedY = -7;

    } else {

        ball.speedX = 7;
        ball.speedY = -8;
    }


    // Create obstacles

    obstacles = [];

    let obstacleCount = currentLevel - 1;

    for (let i = 0; i < obstacleCount; i++) {

        obstacles.push({
            x: 100 + i * 180,
            y: 150 + (i % 2) * 70,
            width: 100,
            height: 15
        });
    }
}


// ================================
// GAME LOOP
// ================================

function gameLoop() {

    if (!gameRunning) {
        return;
    }

    update();

    draw();

    animationId = requestAnimationFrame(gameLoop);
}


// ================================
// UPDATE
// ================================

function update() {

    // PLAYER MOVEMENT

    if (moveLeft) {
        player.x -= player.speed;
    }

    if (moveRight) {
        player.x += player.speed;
    }


    // Keep player inside walls

    if (player.x < 10) {
        player.x = 10;
    }

    if (player.x + player.width > canvas.width - 10) {
        player.x = canvas.width - player.width - 10;
    }


    // BALL MOVEMENT

    ball.x += ball.speedX;
    ball.y += ball.speedY;


    // LEFT WALL

    if (ball.x - ball.radius <= 8) {

        ball.x = 8 + ball.radius;

        ball.speedX *= -1;

        playSound();
    }


    // RIGHT WALL

    if (ball.x + ball.radius >= canvas.width - 8) {

        ball.x = canvas.width - 8 - ball.radius;

        ball.speedX *= -1;

        playSound();
    }


    // TOP WALL

    if (ball.y - ball.radius <= 8) {

        ball.y = 8 + ball.radius;

        ball.speedY *= -1;

        score += 10;

        document.getElementById("scoreText").textContent =
            "Score: " + score;

        playSound();
    }


    // PLAYER COLLISION

    if (
        ball.y + ball.radius >= player.y &&
        ball.y - ball.radius <= player.y + player.height &&
        ball.x >= player.x &&
        ball.x <= player.x + player.width &&
        ball.speedY > 0
    ) {

        ball.y = player.y - ball.radius;

        ball.speedY *= -1;

        score += 10;

        document.getElementById("scoreText").textContent =
            "Score: " + score;

        playSound();
    }


    // OBSTACLE COLLISION

    obstacles.forEach(obstacle => {

        if (
            ball.x + ball.radius > obstacle.x &&
            ball.x - ball.radius < obstacle.x + obstacle.width &&
            ball.y + ball.radius > obstacle.y &&
            ball.y - ball.radius < obstacle.y + obstacle.height
        ) {

            ball.speedY *= -1;

            score += 20;

            document.getElementById("scoreText").textContent =
                "Score: " + score;

            playSound();
        }

    });


    // BALL FALLS

    if (ball.y - ball.radius > canvas.height) {

        endGame();
    }
}


// ================================
// DRAW GAME
// ================================

function draw() {

    // Clear canvas

    ctx.clearRect(0, 0, canvas.width, canvas.height);


    // BACKGROUND

    ctx.fillStyle = "#101820";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // WALLS

    ctx.fillStyle = "#ffffff";

    ctx.fillRect(0, 0, canvas.width, 8);

    ctx.fillRect(
        0,
        0,
        8,
        canvas.height
    );

    ctx.fillRect(
        canvas.width - 8,
        0,
        8,
        canvas.height
    );


    // OBSTACLES

    obstacles.forEach(obstacle => {

        ctx.fillStyle = "#ff4757";

        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

    });


    // PLAYER

    ctx.fillStyle = "#00e5ff";

    ctx.fillRect(
        player.x,
        player.y,
        player.width,
        player.height
    );


    // BALL

    ctx.beginPath();

    ctx.arc(
        ball.x,
        ball.y,
        ball.radius,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = ball.color;

    ctx.fill();

    ctx.closePath();


    // BALL HIGHLIGHT

    ctx.beginPath();

    ctx.arc(
        ball.x - 5,
        ball.y - 5,
        4,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "white";

    ctx.fill();

    ctx.closePath();
}


// ================================
// GAME OVER
// ================================

function endGame() {

    gameRunning = false;

    cancelAnimationFrame(animationId);

    document.getElementById("finalScore").textContent =
        "Your Score: " + score;

    gameOver.classList.remove("hidden");

    playSound();
}


// ================================
// RESTART
// ================================

function restartGame() {

    gameOver.classList.add("hidden");

    setupLevel();

    score = 0;

    document.getElementById("scoreText").textContent =
        "Score: 0";

    gameRunning = true;

    gameLoop();
}


// ================================
// HOME
// ================================

function goHome() {

    gameRunning = false;

    cancelAnimationFrame(animationId);

    gamePage.classList.add("hidden");

    gameOver.classList.add("hidden");

    homePage.classList.remove("hidden");
}


// ================================
// SETTINGS
// ================================

let previousPage = "home";

function openSettings() {

    if (!gamePage.classList.contains("hidden")) {
        previousPage = "game";
    } else {
        previousPage = "home";
    }

    gamePage.classList.add("hidden");
    homePage.classList.add("hidden");

    settingsPage.classList.remove("hidden");
}


function backFromSettings() {

    settingsPage.classList.add("hidden");

    if (previousPage === "game") {

        gamePage.classList.remove("hidden");

    } else {

        homePage.classList.remove("hidden");
    }
}


// ================================
// SOUND
// ================================

function toggleSound() {

    soundOn = !soundOn;

    let button = document.getElementById("soundButton");

    if (soundOn) {

        button.textContent = "🔊 Sound ON";

    } else {

        button.textContent = "🔇 Sound OFF";
    }
}


function setVolume(value) {

    volume = value;

    if (volume === 0.2) {
        alert("Volume: Low 🔉");
    }

    else if (volume === 0.5) {
        alert("Volume: Medium 🔉");
    }

    else {
        alert("Volume: High 🔊");
    }
}


// Simple game sound

function playSound() {

    if (!soundOn) {
        return;
    }

    try {

        let audioContext =
            new (window.AudioContext ||
                window.webkitAudioContext)();

        let oscillator =
            audioContext.createOscillator();

        let gain =
            audioContext.createGain();

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.frequency.value = 500;

        gain.gain.value = volume * 0.05;

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + 0.08
        );

    } catch (error) {

        console.log("Sound not supported");
    }
}


// ================================
// BALL COLOUR
// ================================

function changeBallColor(color) {

    ball.color = color;

    alert("Ball colour changed to " + color);
}


// ================================
// KEYBOARD CONTROLS
// ================================

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowLeft") {
        moveLeft = true;
    }

    if (event.key === "ArrowRight") {
        moveRight = true;
    }

});


document.addEventListener("keyup", function(event) {

    if (event.key === "ArrowLeft") {
        moveLeft = false;
    }

    if (event.key === "ArrowRight") {
        moveRight = false;
    }

});