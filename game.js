// Canvas setup
const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 800;
canvas.height = 400;

// Game state
let gameRunning = false;
let player1Score = 0;
let player2Score = 0;
const winningScore = 5;

// Paddle properties
const paddleWidth = 10;
const paddleHeight = 80;
const paddleSpeed = 6;

// Player 1 paddle (left)
const player1 = {
    x: 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0
};

// Player 2 paddle (right)
const player2 = {
    x: canvas.width - paddleWidth - 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    dy: 0
};

// Ball properties
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 8,
    dx: 0,
    dy: 0,
    speed: 5
};

// Keyboard state
const keys = {};

// Event listeners
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;

    // Start/restart game with space
    if (e.key === ' ') {
        e.preventDefault();
        if (!gameRunning) {
            startGame();
        }
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Draw rectangle
function drawRect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
}

// Draw circle
function drawCircle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
}

// Draw center line
function drawCenterLine() {
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);
}

// Draw game objects
function draw() {
    // Clear canvas
    drawRect(0, 0, canvas.width, canvas.height, '#000');

    // Draw center line
    drawCenterLine();

    // Draw paddles
    drawRect(player1.x, player1.y, player1.width, player1.height, '#fff');
    drawRect(player2.x, player2.y, player2.width, player2.height, '#fff');

    // Draw ball
    drawCircle(ball.x, ball.y, ball.radius, '#fff');
}

// Update paddle positions
function updatePaddles() {
    // Player 1 controls (W/S)
    if (keys['w'] || keys['W']) {
        player1.dy = -paddleSpeed;
    } else if (keys['s'] || keys['S']) {
        player1.dy = paddleSpeed;
    } else {
        player1.dy = 0;
    }

    // Player 2 controls (Arrow keys)
    if (keys['ArrowUp']) {
        player2.dy = -paddleSpeed;
    } else if (keys['ArrowDown']) {
        player2.dy = paddleSpeed;
    } else {
        player2.dy = 0;
    }

    // Update positions
    player1.y += player1.dy;
    player2.y += player2.dy;

    // Prevent paddles from going off screen
    if (player1.y < 0) player1.y = 0;
    if (player1.y + player1.height > canvas.height) {
        player1.y = canvas.height - player1.height;
    }

    if (player2.y < 0) player2.y = 0;
    if (player2.y + player2.height > canvas.height) {
        player2.y = canvas.height - player2.height;
    }
}

// Update ball position
function updateBall() {
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Ball collision with top and bottom walls
    if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
        ball.dy *= -1;
    }

    // Ball collision with paddles
    // Player 1 paddle
    if (ball.x - ball.radius < player1.x + player1.width &&
        ball.x + ball.radius > player1.x &&
        ball.y + ball.radius > player1.y &&
        ball.y - ball.radius < player1.y + player1.height) {

        // Calculate hit position on paddle (-1 to 1)
        const hitPos = (ball.y - (player1.y + player1.height / 2)) / (player1.height / 2);
        ball.dy = hitPos * ball.speed * 0.8;
        ball.dx = Math.abs(ball.dx);

        // Increase speed slightly
        ball.dx *= 1.05;
        ball.dy *= 1.05;
    }

    // Player 2 paddle
    if (ball.x + ball.radius > player2.x &&
        ball.x - ball.radius < player2.x + player2.width &&
        ball.y + ball.radius > player2.y &&
        ball.y - ball.radius < player2.y + player2.height) {

        // Calculate hit position on paddle (-1 to 1)
        const hitPos = (ball.y - (player2.y + player2.height / 2)) / (player2.height / 2);
        ball.dy = hitPos * ball.speed * 0.8;
        ball.dx = -Math.abs(ball.dx);

        // Increase speed slightly
        ball.dx *= 1.05;
        ball.dy *= 1.05;
    }

    // Ball goes off left side (Player 2 scores)
    if (ball.x - ball.radius < 0) {
        player2Score++;
        updateScore();
        checkWinner();
        if (gameRunning) {
            resetBall();
        }
    }

    // Ball goes off right side (Player 1 scores)
    if (ball.x + ball.radius > canvas.width) {
        player1Score++;
        updateScore();
        checkWinner();
        if (gameRunning) {
            resetBall();
        }
    }
}

// Reset ball to center
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;

    // Random direction
    const angle = (Math.random() * Math.PI / 2) - Math.PI / 4;
    const direction = Math.random() < 0.5 ? 1 : -1;

    ball.dx = Math.cos(angle) * ball.speed * direction;
    ball.dy = Math.sin(angle) * ball.speed;
}

// Update score display
function updateScore() {
    document.getElementById('player1Score').textContent = player1Score;
    document.getElementById('player2Score').textContent = player2Score;
}

// Check for winner
function checkWinner() {
    if (player1Score >= winningScore) {
        gameRunning = false;
        showMessage('Player 1 Wins! Press SPACE to play again');
    } else if (player2Score >= winningScore) {
        gameRunning = false;
        showMessage('Player 2 Wins! Press SPACE to play again');
    }
}

// Show message
function showMessage(text) {
    document.getElementById('message').textContent = text;
}

// Clear message
function clearMessage() {
    document.getElementById('message').textContent = '';
}

// Start game
function startGame() {
    gameRunning = true;
    player1Score = 0;
    player2Score = 0;
    updateScore();
    clearMessage();
    resetBall();
}

// Game loop
function gameLoop() {
    if (gameRunning) {
        updatePaddles();
        updateBall();
    }

    draw();
    requestAnimationFrame(gameLoop);
}

// Initialize
showMessage('Press SPACE to start');
draw();
gameLoop();
