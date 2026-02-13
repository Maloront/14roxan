const yesBtn = document.querySelector(".yes-btn");

const flowersContainer = document.querySelector(".flowers");

for (let i = 0; i < 30; i++) {

    const flower = document.createElement("div");
    flower.classList.add("flower");

    // случайное положение по ширине
    flower.style.left = Math.random() * 95 + "%";

    // всегда у земли
    flower.style.bottom = Math.random() * 20 + "px";

    const stem = document.createElement("div");
    stem.classList.add("stem");
    flower.appendChild(stem);

    const center = document.createElement("div");
    center.classList.add("center");
    flower.appendChild(center);

    const colors = ["#ff4d6d", "#ffd166", "#9b5de5", "#06d6a0", "#ff85a1"];

    for (let j = 0; j < 6; j++) {
        const petal = document.createElement("div");
        petal.classList.add("petal");

        petal.style.background = colors[Math.floor(Math.random() * colors.length)];

        const angle = j * 60;
        petal.style.transform = `rotate(${angle}deg) translate(6px)`;

        flower.appendChild(petal);
    }

    flowersContainer.appendChild(flower);
}



yesBtn.onclick = function () {

    // блокируем кнопку чтобы не нажали 2 раза
    yesBtn.disabled = true;

    grassBlades.forEach(blade => blade.remove());

    const container = document.querySelector(".container");
    container.style.transition = "3s";
    container.style.background = "#f5e6d3";

    document.querySelector(".text-block").style.opacity = "0";
    document.querySelector(".rocket").style.opacity = "0";
    document.querySelector(".ground").style.opacity = "0";
    document.querySelector(".flowers").style.opacity = "0";

    setTimeout(() => {

        // если видео уже есть — не создаём второе
        if (document.getElementById("mainVideo")) return;

        const video = document.createElement("video");

        const videos = [
            "video2.mp4",
            "video4.mp4",
            "video5.mp4"
        ];

        // случайное видео
        const randomIndex = Math.floor(Math.random() * videos.length);
        video.src = videos[randomIndex];

        video.autoplay = true;
        video.controls = false;
        video.playsInline = true;

        video.style.position = "absolute";
        video.style.top = "50%";
        video.style.left = "50%";
        video.style.transform = "translate(-50%, -50%)";
        video.style.width = "70%";
        video.style.opacity = "0";
        video.style.transition = "2s";
        video.style.borderRadius = "20px";



        video.id = "mainVideo";

        document.body.appendChild(video);

        setTimeout(() => {
            video.style.opacity = "1";
        }, 100);


        // Текст за 10 секунд до конца
        video.addEventListener("timeupdate", function () {

            if (video.duration && video.duration - video.currentTime <= 10) {

                if (!document.getElementById("finalText")) {

                    const text = document.createElement("div");
                    text.id = "finalText";
                    text.innerText = "Я очень рад что ты согласна любовь моя💞";

                    text.style.position = "absolute";
                    text.style.bottom = "8%";
                    text.style.left = "50%";
                    text.style.transform = "translateX(-50%)";
                    text.style.color = "#444";
                    text.style.fontSize = "30px";
                    text.style.fontFamily = "cursive";
                    text.style.opacity = "0";
                    text.style.transition = "2s";

                    document.body.appendChild(text);

                    setTimeout(() => {
                        text.style.opacity = "1";
                    }, 100);
                }
            }
        });


        // Когда видео закончилось
        video.addEventListener("ended", function () {

            video.remove();

            let count = 10;

            const counter = document.createElement("div");
            counter.style.position = "absolute";
            counter.style.top = "50%";
            counter.style.left = "50%";
            counter.style.transform = "translate(-50%, -50%)";
            counter.style.fontSize = "80px";
            counter.style.color = "#333";
            counter.style.fontWeight = "bold";

            document.body.appendChild(counter);

            const interval = setInterval(() => {

                counter.innerText = count;
                count--;

                if (count < 0) {
                    clearInterval(interval);
                    window.location.href = "page1.html";
                }

            }, 1000);
        });

    }, 3000);
};

const noBtn = document.querySelector(".no-btn");
const rocket = document.querySelector(".rocket");
const textBlock = document.querySelector(".text-block");

noBtn.onclick = function () {

    // Убираем кнопки и текст
    textBlock.style.opacity = "0";

    setTimeout(() => {

        // Первый текст
        const text1 = document.createElement("div");
        text1.innerText = "Ну...";
        text1.style.position = "absolute";
        text1.style.top = "40%";
        text1.style.left = "50%";
        text1.style.transform = "translateX(-50%)";
        text1.style.fontSize = "28px";
        text1.style.color = "#333";
        text1.style.transition = "1s";
        document.body.appendChild(text1);

        setTimeout(() => {

            text1.style.opacity = "0";

            setTimeout(() => {

                text1.remove();

                // Второй текст
                const text2 = document.createElement("div");
                text2.innerText = "Ну тогда пака :D";
                text2.style.position = "absolute";
                text2.style.top = "40%";
                text2.style.left = "50%";
                text2.style.transform = "translateX(-50%)";
                text2.style.fontSize = "26px";
                text2.style.color = "#333";
                document.body.appendChild(text2);

                setTimeout(() => {
                    text2.remove();
                    startLaunch();
                }, 2000);

            }, 1000);

        }, 1500);

    }, 500);
};
function startLaunch() {

    // Звук запуска
    const launchSound = new Audio("launch.mp3");
    launchSound.play();

    // Тряска
    let shakeInterval = setInterval(() => {
        rocket.style.transform =
            `translateX(-50%) translate(${Math.random()*6-3}px, ${Math.random()*6-3}px)`;
    }, 50);




    // Дым только снизу — много
    let smokeInterval = setInterval(() => {
        for (let i = 0; i < 8; i++) {
            createSmokeBottom();
        }
    }, 80);


        // Взлет с ускорением
        let position = 0;      // начинаем с текущего положения
        let speed = 0;
        let acceleration = 0.05;   // медленнее

        let launchInterval = setInterval(() => {

            speed += acceleration;
            position += speed;

        rocket.style.bottom = (0 + position) + "px";

            if (rocket.getBoundingClientRect().top < -100) {
                clearInterval(launchInterval);
                clearInterval(shakeInterval);
                localStorage.setItem("musicAllowed", "true");
                window.location.href = "page2.html";

            }

        }, 20);

}
function createSmokeBottom() {

    const smoke = document.createElement("div");

    const size = 20 + Math.random() * 40;

    smoke.style.position = "absolute";
    smoke.style.width = size + "px";
    smoke.style.height = size + "px";
    smoke.style.background = "rgba(200,200,200,0.6)";
    smoke.style.borderRadius = "50%";
    smoke.style.filter = "blur(4px)";
    smoke.style.pointerEvents = "none";

    const rect = rocket.getBoundingClientRect();

    smoke.style.left = rect.left + rect.width / 2 - size / 2 + "px";
    smoke.style.top = rect.bottom - 10 + "px";

    document.body.appendChild(smoke);

    const spreadX = (Math.random() - 0.5) * 120;
    const spreadY = 150 + Math.random() * 100;

    smoke.animate([
        { transform: "translate(0,0)", opacity: 0.8 },
        { transform: `translate(${spreadX}px, ${spreadY}px)`, opacity: 0 }
    ], {
        duration: 2000,
        easing: "ease-out"
    });

    setTimeout(() => smoke.remove(), 2000);
}


let grassBlades = [];

for (let i = 0; i < 400; i++) {

    const blade = document.createElement("div");
    blade.classList.add("grass-blade");

    blade.style.left = Math.random() * 100 + "%";
    blade.style.height = 5 + Math.random() * 10 + "px";
    blade.style.animationDelay = Math.random() * 2 + "s";

    document.body.appendChild(blade);

    grassBlades.push(blade);
}
