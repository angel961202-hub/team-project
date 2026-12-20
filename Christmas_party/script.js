// =========================
// 雪花
// =========================

(function startSnow() {
    const snowGroup = document.getElementById("snow");
    if (!snowGroup) return;

    let flakes = "";

    for (let i = 0; i < 60; i++) {
        const x = Math.random() * 1000;
        const r = 3 + Math.random() * 4;
        const delay = -(Math.random() * 9).toFixed(2);
        const duration = (7 + Math.random() * 5).toFixed(2);
        const opacity = (0.55 + Math.random() * 0.45).toFixed(2);

        flakes += `<circle class="flake" cx="${x}" cy="0" r="${r}" fill="#ffffff" opacity="${opacity}" style="animation-delay:${delay}s;animation-duration:${duration}s"/>`;
    }

    snowGroup.innerHTML = flakes;
})();


// =========================
// 換頁功能
// =========================

function nextPage() {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "block";

    const music = document.getElementById("bg-music");

    if (music) {
        music.volume = 0.05;
        music.play().catch(() => {});
    }
}

// =========================
// 雪球功能
// =========================

const page2 = document.getElementById("page2");

let snowball = null;

let x = 0;
let y = 0;

let targetX = 0;
let targetY = 0;

let dragging = false;

let ballSize = 30;
let snowballCount = 0;
let collecting = false;

const maxBallSize = 150;

// 雪球每秒移動速度
const moveSpeed = 160;

// 雪球成長速度
const growSpeed = 0.08;


// 按住滑鼠
if (page2) {
    page2.addEventListener("pointerdown", function(e) {

        if (e.pointerType === "mouse" && e.button !== 0) return;
        if (collecting) return;

        const rect = page2.getBoundingClientRect();

        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;

        if (!snowball) {
            x = targetX;
            y = targetY;

            snowball = document.createElement("div");
            snowball.className = "snowball";

            page2.appendChild(snowball);
        }

        dragging = true;
    });


    // 按住時移動滑鼠
    window.addEventListener("pointermove", function(e) {

        if (!dragging) return;

        const rect = page2.getBoundingClientRect();

        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
    });


    // 放開滑鼠
    window.addEventListener("pointerup", function() {
        dragging = false;

        const trails = page2.querySelectorAll(".snow-trail");

        trails.forEach(trail => {
            trail.style.opacity = "0";
        });
    });


    // 按住滑鼠時隱藏文字
    page2.addEventListener("pointerdown", function() {
        document.getElementById("h1page2").style.visibility = "hidden";
    });


    // 放開滑鼠時顯示文字
    window.addEventListener("pointerup", function() {
        document.getElementById("h1page2").style.visibility = "visible";
    });
}

// =========================
// 雪球移動與成長
// =========================

let lastTime = 0;

function updateSnowball(timestamp) {

    if (!lastTime) lastTime = timestamp;

    let deltaTime = Math.min((timestamp - lastTime) / 1000, 0.05);

    lastTime = timestamp;

    if (snowball && dragging) {

        const dx = targetX - x;
        const dy = targetY - y;

        const distance = Math.hypot(dx, dy);

        if (distance > 0.5) {

            const step = Math.min(moveSpeed * deltaTime, distance);

            x += (dx / distance) * step;
            y += (dy / distance) * step;


            // 留下圓形雪痕
            const trail = document.createElement("div");
            trail.className = "snow-trail";

            const trailSize = ballSize * 0.5;

            trail.style.width = trailSize + "px";
            trail.style.height = trailSize + "px";

            trail.style.left = (x - dx / distance * step) + "px";
            trail.style.top = (y - dy / distance * step) + "px";

            page2.appendChild(trail);


            // 最多保留 180 個雪痕
            const trails = page2.querySelectorAll(".snow-trail");

            if (trails.length > 180) {
                trails[0].remove();
            }


            // 雪球成長
            ballSize += step * growSpeed;

            if (ballSize >= maxBallSize) {
                ballSize = maxBallSize;
                collecting = true;
                dragging = false;

                collectSnowball();
            }

            snowball.style.width = ballSize + "px";
            snowball.style.height = ballSize + "px";
        }

        snowball.style.left = x + "px";
        snowball.style.top = y + "px";
    }

    requestAnimationFrame(updateSnowball);
}

requestAnimationFrame(updateSnowball);

// =========================
// 雪球收集
// =========================

function collectSnowball() {

    snowball.classList.add("collecting");

    snowballCount++;

    document.getElementById("count").innerText = snowballCount + "/3";

    setTimeout(() => {

        snowball.remove();
        snowball = null;

        ballSize = 30;
        collecting = false;

        if (snowballCount >= 3) {
            document.getElementById("page2").style.display = "none";
            document.getElementById("page3").style.display = "flex";
        }

    }, 1200);
}

// =========================
// 雪人配件
// =========================

function toggleAccessory(type, button) {

    let elements;

    if (type === "hat") {
        elements = [document.getElementById("hat")];
    }
    else if (type === "scarf") {
        elements = [document.getElementById("scarf")];
    }
    else if (type === "nose") {
        elements = [document.querySelector(".snow-nose")];
    }
    else if (type === "eyes") {
        elements = document.querySelectorAll(".snow-eye");
    }
    else if (type === "mouth") {
        elements = [document.querySelector(".snow-mouth")];
    }
    else if (type === "hands") {
        elements = [document.querySelector(".snow-hands")];
    }
    else if (type === "buttons") {
        elements = [document.querySelector(".snow-buttons")];
    }
    else if (type === "necktie") {
        elements = [document.querySelector(".snow-necktie")];
    }

    const isActive = button.classList.toggle("active");

    elements.forEach(element => {
        if (element) {
            element.style.display = isActive ? "block" : "none";
        }
    });
}

// =========================
// 圍巾顏色選項
// =========================

// 點擊圍巾按鈕
function showScarfColors() {
    const scarf = document.getElementById("scarf");
    const colors = document.getElementById("scarf-colors");
    const button = document.querySelector(
        '#accessories button[onclick="showScarfColors()"]'
    );

    const isVisible = scarf.style.display === "block";

    if (isVisible) {
        scarf.style.display = "none";
        colors.classList.remove("show");
        button.classList.remove("active");
    } else {
        scarf.style.display = "block";
        colors.classList.add("show");
        button.classList.add("active");
    }
}


// 更換圍巾主色與對應線條顏色
function changeScarfColor(color) {

    const scarf = document.getElementById("scarf");

    scarf.style.setProperty("--scarf-main", color);

    if (color === "#620606") {
        scarf.style.setProperty("--scarf-line", "#e0ced2");
    }
    else if (color === "#275729") {
        scarf.style.setProperty("--scarf-line", "#e6e2c5");
    }

    scarf.style.display = "block";

    document.getElementById("scarf-colors").classList.remove("show");
}

// 顯示鈕扣顏色選項
function showButtonColors(button) {
    const buttons = document.querySelector(".snow-buttons");
    const colors = document.getElementById("button-colors");

    const isVisible = buttons.style.display === "block";

    if (isVisible) {
        buttons.style.display = "none";
        colors.classList.remove("show");
        button.classList.remove("active");
    } else {
        buttons.style.display = "block";
        colors.classList.add("show");
        button.classList.add("active");
    }
}

// 更換鈕扣顏色
function changeButtonColor(color) {
    const buttons = document.querySelectorAll(".snow-buttons .heart");

    buttons.forEach(button => {
        button.style.setProperty("--button-color", color);
    });

    document.getElementById("button-colors").classList.remove("show");
}
// 帽子顏色選單
function showHatColors(button) {
    const hat = document.getElementById("hat");
    const colors = document.getElementById("hat-colors");

    const isVisible = hat.style.display === "block";

    if (isVisible) {
        hat.style.display = "none";
        colors.classList.remove("show");
        button.classList.remove("active");
    } else {
        hat.style.display = "block";
        colors.classList.add("show");
        button.classList.add("active");
    }
}

// 更換帽子顏色
function changeHatColor(color) {
    document.getElementById("hat").style.setProperty("--hat-color", color);
    document.getElementById("hat-colors").classList.remove("show");
}

// 領結顏色選單
function showNecktieColors(button) {
    const tie = document.querySelector(".snow-necktie");
    const colors = document.getElementById("necktie-colors");

    const isVisible = tie.style.display === "block";

    if (isVisible) {
        tie.style.display = "none";
        colors.classList.remove("show");
        button.classList.remove("active");
    } else {
        tie.style.display = "block";
        colors.classList.add("show");
        button.classList.add("active");
    }
}

// 更換領結顏色
function changeNecktieColor(color) {
    document.querySelector(".snow-necktie")
        .style.setProperty("--tie-color", color);

    document.getElementById("necktie-colors").classList.remove("show");
}
// 展開或收起眼睛選項
function showEyeStyles(button) {
    const colors = document.getElementById("eye-styles");
    const eyes = document.querySelectorAll(".snow-eye");

    const isVisible = colors.classList.contains("show");

    if (isVisible) {
        colors.classList.remove("show");
        button.classList.remove("active");
    } else {
        eyes.forEach(eye => {
            eye.style.display = "block";
        });

        colors.classList.add("show");
        button.classList.add("active");
    }
}

// 切換眼睛造型
function changeEyeStyle(style) {
    const snowman = document.getElementById("snowman");

    if (style === 1) {
        snowman.classList.remove("eye-style-2");
    } else {
        snowman.classList.add("eye-style-2");
    }

    document.getElementById("eye-styles").classList.remove("show");

    document.querySelector(
        '#accessories button[onclick="showEyeStyles(this)"]'
    ).classList.remove("active");
}

// 展開或收起嘴巴選項
function showMouthStyles(button) {
    const options = document.getElementById("mouth-styles");
    const mouth = document.querySelector(".snow-mouth");

    const isVisible = options.classList.contains("show");

    if (isVisible) {
        options.classList.remove("show");
        button.classList.remove("active");
    } else {
        mouth.style.display = "block";

        options.classList.add("show");
        button.classList.add("active");
    }
}

// 切換嘴巴造型
function changeMouthStyle(style) {
    const snowman = document.getElementById("snowman");

    if (style === 1) {
        snowman.classList.remove("mouth-style-2");
    } else {
        snowman.classList.add("mouth-style-2");
    }

    document.getElementById("mouth-styles").classList.remove("show");

    document.querySelector(
        '#accessories button[onclick="showMouthStyles(this)"]'
    ).classList.remove("active");
}
