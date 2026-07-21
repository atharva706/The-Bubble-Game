function makeBubble() {
    var clutter = "";

    for (var i = 1; i <= 119; i++) {
        var rn = Math.floor(Math.random() * 10);
        clutter += `<div class="bubble">${rn}</div>`;
    }

    document.querySelector("#pbtm").innerHTML = clutter;
}



let timer = 60;
function ourtimer() {
    let tim = setInterval(function () {
        if (timer > 0) {
            timer--;
            document.querySelector("#timer").textContent = timer;
        }
        else {
            clearInterval(tim);
            document.querySelector("#pbtm").innerHTML = `<h1> Game Over !!! , Your Score is ${score} </h1> `
        }
    }, 1000)
}

let hitrn = 0;
function getNewHit() {
    hitrn = Math.floor(Math.random() * 10);
    document.querySelector("#hitVal").textContent = hitrn;
}

// jispe click karoge us element pr event raise hoga , 
// aur event listner na milne pr listner dhundega , waha bhi na milne pr
// event parent ke parent ke parent pe listner dhundega

var score = 0;
function increaseScore() {
    score += 10;
    document.querySelector("#scoreVal").textContent = score;
}

document.querySelector("#pbtm")
    .addEventListener("click", function (dets) {
        if (clickedNum === hitrn) {
            dets.target.style.backgroundColor = "#EF4444";

            setTimeout(() => {
                dets.target.style.backgroundColor = "#10B981";
            }, 400);
        }


        var clickedNum = Number(dets.target.textContent);

        if (clickedNum === hitrn) {
            dets.target.style.backgroundColor = "red";

            setTimeout(() => {
                increaseScore();
                makeBubble();
                getNewHit();
            }, 400);
        }
    });


const bgm = document.getElementById("bgm");

document.addEventListener("click", () => {
    bgm.volume = 0;
    bgm.play();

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

ourtimer();
makeBubble();
getNewHit();
