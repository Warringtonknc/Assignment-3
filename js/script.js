console.log("connected!");
let myScore = 0;
let justScored = false;

//lets you drag the paddle vertically and keeps it inside the arena
function makeVerticalDrag(box, container) {
    let offsetY = 0;
    let dragging = false;

    box.addEventListener("mousedown", (e) => {
        dragging = true;
        box.style.cursor = "grabbing";

        offsetY = e.clientY - box.getBoundingClientRect().top;
    });

    document.addEventListener("mousemove", (e) => {
        if (!dragging) return;
        const rect = container.getBoundingClientRect();

        // get relative mouse Y inside container
        let newTop = e.clientY - rect.top - offsetY;

        // boundaries
        const minTop = 0;
        const maxTop = container.offsetHeight - box.offsetHeight;

        newTop = Math.max(minTop, Math.min(maxTop, newTop));

        box.style.top = `${newTop}px`;
    });

    document.addEventListener("mouseup", () => {
        dragging = false;
        box.style.cursor = "grab";
    });
}

const paddle = document.getElementById("paddle");
const arena = document.querySelector(".arena");

makeVerticalDrag(paddle, arena);



// sets up the ball

const ball = document.getElementById("ball");

let ballX = 500;
let ballY = 300;
let ballDX = 5;  // horizontal speed
let ballDY = 5;  // vertical speed

const arenaRect = arena.getBoundingClientRect();

// the game
function updateBall() {
    const paddleRect = paddle.getBoundingClientRect();
    const arenaRect = arena.getBoundingClientRect();

    // Move ball
    ballX += ballDX;
    ballY += ballDY;

    const yourGoal = document.getElementById("yourGoal").getBoundingClientRect();
    const otherGoal = document.getElementById("otherGoal").getBoundingClientRect();
    // Paddle collision
    const ballRect = ball.getBoundingClientRect();

    // when ball hits OTHER GOAL the score increases
    if (
        ballRect.right >= otherGoal.left &&
        ballRect.top < otherGoal.bottom &&
        ballRect.bottom > otherGoal.top &&
        justScored == false
    ) {
        myScore++;
        document.getElementById("points").textContent = myScore;
        justScored = true;
    }


    // when ball hits YOUR GOAL the score resets
    if (
        ballRect.left <= yourGoal.right &&
        ballRect.top < yourGoal.bottom &&
        ballRect.bottom > yourGoal.top
    ) {
        myScore = 0;
        document.getElementById("points").textContent = myScore;
        justScored = false;
        resetBall();
    }


    // Bounce off top
    if (ballY <= 0) {
        ballY = 0;
        ballDY *= -1;
        justScored = false;
    }

    // Bounce off bottom
    if (ballY + 20 >= arena.offsetHeight) {
        ballY = arena.offsetHeight - 20;
        ballDY *= -1;
        justScored = false;
    }




    if (
        ballRect.left <= paddleRect.right &&  // hit paddle horizontally
        ballRect.bottom >= paddleRect.top &&  // hit paddle vertically
        ballRect.top <= paddleRect.bottom
    ) {
        ballDX *= -1;  // bounce back
    }



    // Apply movement
    ball.style.left = `${ballX}px`;
    ball.style.top = `${ballY}px`;

    if (ballX + 20 >= arena.offsetWidth) {
        ballX = arena.offsetWidth - 20;
        ballDX *= -1;
    }
    requestAnimationFrame(updateBall);
}

// Reset ball to center
function resetBall() {
    ballX = arena.offsetWidth / 2;
    ballY = arena.offsetHeight / 2;

    // randomize direction
    ballDX = Math.random() > 0.5 ? 4 : -4;
    ballDY = Math.random() > 0.5 ? 4 : -4;
}

// Start loop
updateBall();

