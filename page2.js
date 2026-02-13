const rocket = document.querySelector(".rocket2");
const buttons = document.querySelectorAll(".dark-btn");
const starsContainer = document.querySelector(".stars");

/* Музыка */
const music = new Audio("interstellar.mp3");
music.loop = true;
music.volume = 0.6;

function startMusic() {
    music.play().catch(()=>{});
    document.removeEventListener("click", startMusic);
}

document.addEventListener("click", startMusic);





/* Генерация звезд */
for (let i = 0; i < 200; i++) {
    const star = document.createElement("div");
    star.style.position = "absolute";
    star.style.width = "2px";
    star.style.height = "2px";
    star.style.background = "white";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    star.style.opacity = Math.random();
    starsContainer.appendChild(star);
}

/* Тряска ракеты */
setInterval(() => {
    rocket.style.transform =
        `translate(-50%, -50%) translate(${Math.random()*4-2}px, ${Math.random()*4-2}px)`;
}, 60);

/* Тряска кнопок */
buttons.forEach(btn => {
    setInterval(() => {
        btn.style.transform =
            `translate(${Math.random()*2-1}px, ${Math.random()*2-1}px)`;
    }, 80);
});

/* Много дыма */
function createSmokeComet() {

    const smoke = document.createElement("div");

    const size = 20 + Math.random() * 40;

    smoke.style.position = "absolute";
    smoke.style.width = size + "px";
    smoke.style.height = size + "px";
    smoke.style.background = "rgba(200,200,200,0.7)";
    smoke.style.borderRadius = "50%";
    smoke.style.filter = "blur(2px)";

    const rect = rocket.getBoundingClientRect();

    /* центр + ручная корректировка */
    smoke.style.left = rect.left + rect.width/2 - size/2 + "px";

    /* поднимаем выше */
    smoke.style.top = rect.bottom - 35 + "px";



    document.body.appendChild(smoke);

    const spreadX = (Math.random() - 0.5) * 200;
    const spreadY = 150 + Math.random() * 150;

    smoke.animate([
        { transform: "translate(0,0)", opacity: 0.8 },
        { transform: `translate(${spreadX}px, ${spreadY}px)`, opacity: 0 }
    ], {
        duration: 2500,
        easing: "ease-out"
    });

    setTimeout(() => smoke.remove(), 2500);
}


const smokeInterval = setInterval(() => {
    for (let i = 0; i < 12; i++) {
        createSmokeComet();
    }
}, 120);





function createMeteor() {
  const meteor = document.createElement("div");
  const size = 2 + Math.random() * 10;

  meteor.style.position = "absolute";
  meteor.style.width = size + "px";
  meteor.style.height = size + "px";
  meteor.style.background = "white";
  meteor.style.borderRadius = "50%";
  meteor.style.boxShadow = "0 0 20px white";

  // Старт сверху
  meteor.style.top = "-100px";
  meteor.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(meteor);

  meteor.animate(
    [
      { transform: "translateY(0)", opacity: 1 },
      { transform: "translateY(500vh)", opacity: 0 }
    ],
    {
      duration: 2500 + Math.random() * 2000,
      easing: "linear"
    }
  );

  setTimeout(() => meteor.remove(), 50000);
}

setInterval(() => {
  createMeteor();
}, 20); // лучше не 1, иначе будет перегруз



const yesBtnReal = document.querySelector(".yes-btn");
const video = document.querySelector(".final-video");
const finalText = document.querySelector(".final-text");
const countdownEl = document.querySelector(".countdown");
const flashText = document.querySelector(".flash-text");
const noBtn = buttons[1]; // вторая кнопка — "Нет"

yesBtnReal.addEventListener("click", () => {
    document.removeEventListener("click", startMusic);
    music.pause();
    music.currentTime = 0;
music.src = "";

    clearInterval(smokeInterval);
    music.pause();
    music.currentTime = 0;

    rocket.classList.add("fade-out");
    document.querySelector(".buttons").classList.add("fade-out");

    setTimeout(() => {
        rocket.style.display = "none";
        document.querySelector(".buttons").style.display = "none";
    }, 1000);

    /* Текст на 2 секунды */
    flashText.textContent = "Утипутипупупупуутупиуупт";
    flashText.classList.add("show-flash");

    setTimeout(() => {
        flashText.classList.remove("show-flash");

        /* Запуск видео */
        video.classList.add("show-video");
        video.play();

    }, 2000);
});



/* Когда видео заканчивается */
video.addEventListener("ended", () => {

    finalText.classList.add("show-text");

    let timeLeft = 10;
    countdownEl.textContent = timeLeft;

    const timer = setInterval(() => {
        timeLeft--;
        countdownEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            window.location.href = "page1.html";
        }

    }, 1000);
});

noBtn.addEventListener("click", () => {

    /* Убираем кнопки */
    document.querySelector(".buttons").classList.add("fade-out");

    setTimeout(() => {
        document.querySelector(".buttons").style.display = "none";
    }, 1000);

    /* Текст на 5 секунд */
    flashText.textContent = "Тогда едем дальше...";
    flashText.classList.add("show-flash");

    setTimeout(() => {

        flashText.classList.remove("show-flash");

        /* Быстрый взлёт */
        rocket.classList.add("launch");

        /* Через 2 секунды переход */
        setTimeout(() => {
            window.location.href = "page3.html";
        }, 2000);

    }, 5000);
});
