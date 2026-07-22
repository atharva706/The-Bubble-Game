const pbtm = document.querySelector("#pbtm");
const timerBox = document.querySelector("#timer");
const hitBox = document.querySelector("#hitVal");
const scoreBox = document.querySelector("#scoreVal");
const bgm = document.getElementById("bgm");

let timer = 60;
let score = 0;
let hitrn = 0;
let timerInterval;
let resizeTimeout;

// -------------------- Generate Bubbles --------------------

function makeBubble() {

    let clutter = "";

    const bubbleCount = window.innerWidth <= 768 ? 60 : 119;

    for (let i = 0; i < bubbleCount; i++) {

        const rn = Math.floor(Math.random() * 10);

        clutter += `
            <div class="bubble">${rn}</div>
        `;
    }

    pbtm.innerHTML = clutter;
}

// -------------------- Timer --------------------

function updateTimer() {
    timerBox.textContent = `00:${String(timer).padStart(2, "0")}`;
}

function ourtimer() {

    updateTimer();

    timerInterval = setInterval(() => {

        if (timer <= 0) {

            clearInterval(timerInterval);

            bgm.pause();

            pbtm.innerHTML = `
                <div class="game-over">
                    <h1>🎉 Game Over</h1>
                    <h2>Your Score : ${score}</h2>
                    <button onclick="restartGame()">
                        Play Again
                    </button>
                </div>
            `;

            return;
        }

        timer--;
        updateTimer();

    }, 1000);

}

// -------------------- Target --------------------

function getNewHit() {

    hitrn = Math.floor(Math.random() * 10);

    hitBox.textContent = hitrn;

}

// -------------------- Score --------------------

function increaseScore() {

    score += 10;

    scoreBox.textContent = score;

}

// -------------------- Bubble Click --------------------

pbtm.addEventListener("click", (e) => {

    if (!e.target.classList.contains("bubble")) return;

    const clickedNum = Number(e.target.textContent);

    if (clickedNum !== hitrn) return;

    if (navigator.vibrate) {
        navigator.vibrate(25);
    }

    e.target.style.backgroundColor = "#EF4444";
    e.target.style.transform = "scale(.85)";

    setTimeout(() => {

        e.target.style.transform = "scale(1)";

        increaseScore();
        makeBubble();
        getNewHit();

    }, 250);

});

// -------------------- Restart --------------------

function restartGame() {

    timer = 60;
    score = 0;

    scoreBox.textContent = score;

    makeBubble();
    getNewHit();
    ourtimer();

    bgm.currentTime = 0;

    bgm.play().catch(() => {});

}

// -------------------- Music --------------------

document.addEventListener("click", () => {

    bgm.volume = 0;

    bgm.play().catch(() => {});

    let volume = 0;

    const fade = setInterval(() => {

        volume += 0.02;

        if (volume >= 0.2) {

            volume = 0.2;

            clearInterval(fade);

        }

        bgm.volume = volume;

    }, 100);

}, { once: true });

// -------------------- Pause Music --------------------

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        bgm.pause();

    } else if (timer > 0) {

        bgm.play().catch(() => {});

    }

});

// -------------------- Responsive --------------------

window.addEventListener("resize", () => {

    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(() => {

        makeBubble();

    }, 250);

});

// -------------------- Start --------------------

scoreBox.textContent = score;

makeBubble();
getNewHit();
ourtimer();