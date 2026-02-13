const rocket = document.querySelector(".rocket3");
const starsContainer = document.querySelector(".stars");

/* Звёзды */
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

/* Метеориты */
function createMeteor() {
  const meteor = document.createElement("div");
  const size = 2 + Math.random() * 8;

  meteor.style.position = "fixed";
  meteor.style.width = size + "px";
  meteor.style.height = size + "px";
  meteor.style.background = "white";
  meteor.style.borderRadius = "50%";
  meteor.style.pointerEvents = "none";
  meteor.style.boxShadow = "0 0 15px white";

  // Старт слева
  meteor.style.left = "-50px";
  meteor.style.top = Math.random() * window.innerHeight + "px";

  document.body.appendChild(meteor);

  // Угол (настройка наклона)
  const angleX = window.innerWidth + 200;   // полностью вправо
  const angleY = window.innerHeight * 0.3;
  // вниз под углом

  meteor.animate(
    [
      { transform: "translate(0, 0)", opacity: 1 },
      { transform: `translate(${angleX}px, ${angleY}px)`, opacity: 0 }
    ],
    {
      duration: 2000 + Math.random() * 1500,
      easing: "linear"
    }
  );

  setTimeout(() => meteor.remove(), 4000);
}

setInterval(createMeteor, 80);


/* Посадка */
function landRocket() {

    const moon = document.querySelector(".moon");
    const moonRect = moon.getBoundingClientRect();

    const finalTop = moonRect.top - 100;

    rocket.animate([
        {
            top: "-350px",
            transform: "translateX(-50%) scale(0.7)"
        },
        {
            top: finalTop + "px",
            transform: "translateX(-50%) scale(1)"
        }
    ], {
        duration: 5000,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        fill: "forwards"
    });

    setTimeout(() => {
        const choiceBlock = document.querySelector(".choice-block");
        choiceBlock.style.top = (finalTop - 160) + "px";
        choiceBlock.classList.add("show");
    }, 5200);
}

setTimeout(landRocket, 800);
/* Много кратеров */
const moon = document.querySelector(".moon");

for (let i = 0; i < 70; i++) {

    const crater = document.createElement("div");

    const size = 20 + Math.random() * 90;

    crater.style.position = "absolute";
    crater.style.width = size + "px";
    crater.style.height = size + "px";
    crater.style.borderRadius = "50%";

    const shade = 80 + Math.random() * 80;

    crater.style.background =
        `radial-gradient(circle, rgba(${shade},${shade},${shade},0.8), rgba(${shade+40},${shade+40},${shade+40},0.2))`;

    crater.style.boxShadow =
        "inset -6px -8px 18px rgba(0,0,0,0.5)";

    /* распределяем по всей луне */
    crater.style.top = Math.random() * 1200 + "px";
    crater.style.left = Math.random() * 1200 + "px";

    moon.appendChild(crater);
}
/* Музыка Луны */
const moonMusic = new Audio("moone.mp3");
moonMusic.loop = true;
moonMusic.volume = 0.05;
const launchSound = new Audio("launch.mp3");
launchSound.volume = 0.3;

function startMoonMusic() {
    moonMusic.play().catch(()=>{});
    document.removeEventListener("click", startMoonMusic);
}

document.addEventListener("click", startMoonMusic);
const yesBtn = document.querySelector(".yes-final");
const noBtn = document.querySelector(".no-final");
const video3 = document.querySelector(".video3");
const space = document.querySelector(".space");

yesBtn.addEventListener("click", () => {
    const choiceBlock = document.querySelector(".choice-block");
    choiceBlock.classList.add("hide");

    moonMusic.pause();
    moonMusic.currentTime = 0;

    /* Зум */
    space.animate([
        { transform: "scale(1)" },
        { transform: "scale(2.5)" }
    ], {
        duration: 3000,
        easing: "ease-in",
        fill: "forwards"
    });

    setTimeout(() => {

        const video3 = document.querySelector(".video3");
        video3.style.display = "block";

        /* Плавное появление */
        setTimeout(() => {
            video3.classList.add("show");
            video3.play();
        }, 100);

        /* Когда видео закончится */
        video3.addEventListener("ended", () => {

            const afterText = document.querySelector(".after-text");
            afterText.classList.add("show");

            let timeLeft = 10;
            const countdownEl = document.querySelector(".countdown");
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

    }, 3000);
});




noBtn.addEventListener("click", () => {

    const choiceBlock = document.querySelector(".choice-block");
    const noMessage = document.querySelector(".no-message");

    choiceBlock.classList.add("hide");

    moonMusic.pause();
    moonMusic.currentTime = 0;

    /* Текст 3 секунды */
    noMessage.classList.add("show");

    setTimeout(() => {

        noMessage.classList.remove("show");

        launchSound.play();

        /* ТРЯСКА + ДЫМ 5 СЕКУНД */
        const shakeInterval = setInterval(() => {

            rocket.style.transform =
                `translateX(-50%) translate(${Math.random()*10-5}px, ${Math.random()*10-5}px)`;

            createSmokeBottom(); // ВОТ ОН ДЫМ

        }, 60);

        setTimeout(() => {

            clearInterval(shakeInterval);

            /* УСКОРЯЮЩИЙСЯ ВЗЛЁТ */
            rocket.animate([
                { top: rocket.offsetTop + "px" },
                { top: "-300px", offset: 0.3 },
                { top: "-900px", offset: 0.7 },
                { top: "-1600px" }
            ], {
                duration: 4000,
                easing: "cubic-bezier(0.4, 0, 1, 1)",
                fill: "forwards"
            });

            /* Дым во время полёта */
            const flySmoke = setInterval(() => {
                createSmokeBottom();
            }, 10);

            setTimeout(() => {
                clearInterval(flySmoke);
                window.location.href = "page4.html";
            }, 4000);

        }, 5000);

    }, 3000);
});



function createSmokeBottom() {

    const smoke = document.createElement("div");

    const size = 40 + Math.random() * 60;

    smoke.style.position = "absolute";
    smoke.style.width = size + "px";
    smoke.style.height = size + "px";

    /* ТЁМНЫЙ ДЫМ */
    smoke.style.background = "rgba(40,40,40,0.9)";
    smoke.style.borderRadius = "50%";
    smoke.style.filter = "blur(10px)";
    smoke.style.pointerEvents = "none";
    smoke.style.zIndex = "9";

    const rect = rocket.getBoundingClientRect();
    const spaceRect = space.getBoundingClientRect();

    smoke.style.left =
        rect.left - spaceRect.left + rect.width / 2 - size / 2 + "px";

    smoke.style.top =
        rect.bottom - spaceRect.top - 10 + "px";

    space.appendChild(smoke);

    const spreadX = (Math.random() - 0.5) * 200;
    const spreadY = 250 + Math.random() * 150;

    smoke.animate([
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${spreadX}px, ${spreadY}px) scale(2.2)`, opacity: 0 }
    ], {
        duration: 2500,
        easing: "ease-out"
    });

    setTimeout(() => smoke.remove(), 2500);
}

