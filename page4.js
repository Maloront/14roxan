/* ================= ЭЛЕМЕНТЫ ================= */

const rocketWrapper = document.querySelector(".rocket-wrapper");
const rocket = document.querySelector(".rocket2");
const sun = document.querySelector(".sun");
const stars = document.querySelector(".stars");
const yesBtn = document.querySelector(".yes-btn");
const whiteFlash = document.querySelector(".white-flash");
const video4 = document.querySelector(".video4");

/* ================= МУЗЫКА ================= */

const music = new Audio("sueta.mp3");
music.loop = true;
music.volume = 0.9;

document.body.addEventListener("click", () => {
    music.play().catch(()=>{});
}, { once: true });

/* ================= ЗВЁЗДЫ ================= */

for (let i = 0; i < 200; i++) {
    const star = document.createElement("div");
    star.style.position = "absolute";
    star.style.width = "2px";
    star.style.height = "2px";
    star.style.background = "white";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    star.style.opacity = Math.random();
    stars.appendChild(star);
}

/* ================= НАЧАЛЬНАЯ ПОЗИЦИЯ ================= */

rocketWrapper.style.position = "absolute";
rocketWrapper.style.top = "50%";
rocketWrapper.style.left = "50%";
rocketWrapper.style.transform = "translate(-50%, -50%)";

/* ================= СПОКОЙНЫЙ ПОЛЁТ ================= */

let angle = 0;
let startTime = Date.now();

function animate() {

    const elapsed = Date.now() - startTime;

    // 0–5 секунд — просто летит вверх
    if (elapsed < 5000) {
        const y = 50 - elapsed * 0.002; // медленно вверх
        rocketWrapper.style.top = y + "%";
    }
    // После 5 секунд — начинает крутиться
    else {
        angle += 2;
        rocket.style.transform = `rotate(${angle}deg)`;
    }

    requestAnimationFrame(animate);
}

animate();

/* ================= КНОПКА ================= */

// Сначала скрыта
yesBtn.style.opacity = "0";
yesBtn.style.pointerEvents = "none";
yesBtn.style.position = "absolute";
yesBtn.style.left = "50%";
yesBtn.style.top = "70%";
yesBtn.style.transform = "translate(-50%, -50%)";
yesBtn.style.transition = "opacity 1s";

/* Появляется через 5 секунд */

setTimeout(() => {
    yesBtn.style.opacity = "1";
    yesBtn.style.pointerEvents = "auto";
}, 5000);

/* ================= КЛИК ================= */

yesBtn.addEventListener("click", () => {

    music.pause();

    // мгновенный белый экран
    document.body.style.background = "white";
    whiteFlash.style.opacity = "1";
    whiteFlash.style.transition = "0.05s";
    whiteFlash.style.zIndex = "99999";

    setTimeout(() => {
        video4.style.opacity = "1";
        video4.style.zIndex = "100000";
        video4.play();
    }, 500);
});
