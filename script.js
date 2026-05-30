const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const box = 20;
const canvasSize = 400;

let snake = [
    { x: 9 * box, y: 10 * box }
];

let direction = "RIGHT";

let food = {
    x: Math.floor(Math.random() * 19) * box,
    y: Math.floor(Math.random() * 19) * box
};

let score = 0;

// Keyboard Controls
window.addEventListener("keydown", changeDir);

function changeDir(event) {
    if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    }
    else if (event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    }
     else if (event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    }
    else if (event.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }
    else if (event.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    }
}

// Mobile Button Controls
function changeDirection(dir) {
    if (dir === "LEFT" && direction !== "RIGHT") {
        direction = "LEFT";
    }
    else if (dir === "UP" && direction !== "DOWN") {
        direction = "UP";
    }
    else if (dir === "RIGHT" && direction !== "LEFT") {
        direction = "RIGHT";
    }
    else if (dir === "DOWN" && direction !== "UP") {
        direction = "DOWN";
    }
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x === array[i].x && head.y === array[i].y) {
              return true;
        }
    }
    return false;
}

function drawGame() {

    // Background
    ctx.fillStyle = "#222";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Snake
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "lime" : "white";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);

        ctx.strokeStyle = "black";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Food
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Snake Head Position
    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    // Movement
    if (direction === "LEFT") snakeX -= box;
    if (direction === "UP") snakeY -= box;
    if (direction === "RIGHT") snakeX += box;
    if (direction === "DOWN") snakeY += box;

    // Eat Food
    if (snakeX === food.x && snakeY === food.y) {
        score++;
        document.getElementById("score").innerText = score;

        food = {
            x: Math.floor(Math.random() * 19) * box,
            y: Math.floor(Math.random() * 19) * box
        };

        // Save Score using PHP
        fetch("score.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: "score=" + score
        });
    }
    else {
        snake.pop();
         }

    let newHead = {
        x: snakeX,
        y: snakeY
    };

    // Game Over Conditions
    if (
        snakeX < 0 ||
        snakeY < 0 ||
        snakeX >= canvasSize ||
        snakeY >= canvasSize ||
        collision(newHead, snake)
    ) {
        clearInterval(game);
        alert("Game Over! Your Score: " + score);
        return;
    }

    snake.unshift(newHead);
}

function restartGame() {
    location.reload();
}

let game = setInterval(drawGame, 100);