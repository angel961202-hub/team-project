
/* =========================
   雪花
========================= */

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


/* =========================
   換頁功能
========================= */

function nextPage() {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "block";

    const music = document.getElementById("bg-music");

    if (music) {
        music.volume = 0.05;
        music.play().catch(() => {});
    }
}


/* =========================
   雪球功能
========================= */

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
const moveSpeed = 160;
const growSpeed = 0.08;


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

    window.addEventListener("pointermove", function(e) {
        if (!dragging) return;

        const rect = page2.getBoundingClientRect();

        targetX = e.clientX - rect.left;
        targetY = e.clientY - rect.top;
    });

    window.addEventListener("pointerup", function() {
        dragging = false;

        const trails = page2.querySelectorAll(".snow-trail");

        trails.forEach(trail => {
            trail.style.opacity = "0";
        });
    });

    page2.addEventListener("pointerdown", function() {
        const title = document.getElementById("h1page2");
        if (title) title.style.visibility = "hidden";
    });

    window.addEventListener("pointerup", function() {
        const title = document.getElementById("h1page2");
        if (title) title.style.visibility = "visible";
    });
}


/* =========================
   雪球移動與成長
========================= */

let lastTime = 0;

function updateSnowball(timestamp) {
    if (!lastTime) lastTime = timestamp;

    const deltaTime = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    if (snowball && dragging) {
        const dx = targetX - x;
        const dy = targetY - y;

        const distance = Math.hypot(dx, dy);

        if (distance > 0.5) {
            const step = Math.min(moveSpeed * deltaTime, distance);

            x += (dx / distance) * step;
            y += (dy / distance) * step;

            const trail = document.createElement("div");
            trail.className = "snow-trail";

            const trailSize = ballSize * 0.5;

            trail.style.width = trailSize + "px";
            trail.style.height = trailSize + "px";

            trail.style.left = (x - dx / distance * step) + "px";
            trail.style.top = (y - dy / distance * step) + "px";

            page2.appendChild(trail);

            const trails = page2.querySelectorAll(".snow-trail");

            if (trails.length > 180) {
                trails[0].remove();
            }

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


/* =========================
   雪球收集
========================= */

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


/* =========================
   雪人配件
========================= */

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

    if (!elements) return;

    const isActive = button.classList.toggle("active");

    elements.forEach(element => {
        if (element) {
            element.style.display = isActive ? "block" : "none";
        }
    });
}


/* =========================
   圍巾顏色選項
========================= */

function showScarfColors() {
    const scarf = document.getElementById("scarf");
    const colors = document.getElementById("scarf-colors");
    const button = document.querySelector(
        '#accessories button[onclick="showScarfColors()"]'
    );

    if (!scarf || !colors || !button) return;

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


/* =========================
   鈕扣顏色選項
========================= */

function showButtonColors(button) {
    const buttons = document.querySelector(".snow-buttons");
    const colors = document.getElementById("button-colors");

    if (!buttons || !colors) return;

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

function changeButtonColor(color) {
    const buttons = document.querySelectorAll(".snow-buttons .heart");

    buttons.forEach(button => {
        button.style.setProperty("--button-color", color);
    });

    document.getElementById("button-colors").classList.remove("show");
}


/* =========================
   帽子顏色選項
========================= */

function showHatColors(button) {
    const hat = document.getElementById("hat");
    const colors = document.getElementById("hat-colors");

    if (!hat || !colors) return;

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

function changeHatColor(color) {
    document.getElementById("hat")
        .style.setProperty("--hat-color", color);

    document.getElementById("hat-colors").classList.remove("show");
}


/* =========================
   領結顏色選項
========================= */

function showNecktieColors(button) {
    const tie = document.querySelector(".snow-necktie");
    const colors = document.getElementById("necktie-colors");

    if (!tie || !colors) return;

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

function changeNecktieColor(color) {
    document.querySelector(".snow-necktie")
        .style.setProperty("--tie-color", color);

    document.getElementById("necktie-colors").classList.remove("show");
}


/* =========================
   眼睛造型選項
========================= */

function showEyeStyles(button) {
    const colors = document.getElementById("eye-styles");
    const eyes = document.querySelectorAll(".snow-eye");

    if (!colors) return;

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


/* =========================
   嘴巴造型選項
========================= */

function showMouthStyles(button) {
    const options = document.getElementById("mouth-styles");
    const mouth = document.querySelector(".snow-mouth");

    if (!options || !mouth) return;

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


/* =========================
   雪人作品發布與公開展示
========================= */

const API_URL = "https://script.google.com/macros/s/AKfycbzfWjkiB_PC4_l-C3y1I24xkLz978XtkC7b0fQEZSgvg30xqWwDU4RS9Tm5fmgFtipLvg/exec";

let isPublishing = false;
let galleryTimeout = null;


/* 取得目前雪人設計 */

function getSnowmanDesign() {
    const snowman = document.getElementById("snowman");

    if (!snowman) return null;

    function visible(selector) {
        const elements = snowman.querySelectorAll(selector);

        return Array.from(elements).some(element =>
            getComputedStyle(element).display !== "none"
        );
    }

    function color(element, variable, fallback) {
        if (!element) return fallback;

        return getComputedStyle(element)
            .getPropertyValue(variable).trim() || fallback;
    }

    const hat = snowman.querySelector("#hat");
    const scarf = snowman.querySelector("#scarf");
    const tie = snowman.querySelector(".snow-necktie");
    const buttons = snowman.querySelectorAll(".snow-buttons .heart");

    return {
        hat: visible("#hat"),
        scarf: visible("#scarf"),
        nose: visible(".snow-nose"),
        eyes: visible(".snow-eye"),
        mouth: visible(".snow-mouth"),
        hands: visible(".snow-hands"),
        buttons: visible(".snow-buttons"),
        necktie: visible(".snow-necktie"),

        eyeStyle: snowman.classList.contains("eye-style-2") ? 2 : 1,
        mouthStyle: snowman.classList.contains("mouth-style-2") ? 2 : 1,

        hatColor: color(hat, "--hat-color", "#555563"),
        scarfColor: color(scarf, "--scarf-main", "#620606"),
        scarfLine: color(scarf, "--scarf-line", "#e0ced2"),
        tieColor: color(tie, "--tie-color", "#750f1a"),

        buttonColors: Array.from(buttons).map(button =>
            color(button, "--button-color", "#bb1a30")
        )
    };
}


/* 把設計套用到雪人 */

function applySnowmanDesign(snowman, design = {}) {
    if (!snowman) return;

    function show(selector, isVisible) {
        snowman.querySelectorAll(selector).forEach(element => {
            element.style.display = isVisible ? "block" : "none";
        });
    }

    show("#hat", !!design.hat);
    show("#scarf", !!design.scarf);
    show(".snow-nose", !!design.nose);
    show(".snow-eye", !!design.eyes);
    show(".snow-mouth", !!design.mouth);
    show(".snow-hands", !!design.hands);
    show(".snow-buttons", !!design.buttons);
    show(".snow-necktie", !!design.necktie);

    snowman.classList.toggle("eye-style-2", Number(design.eyeStyle) === 2);
    snowman.classList.toggle("mouth-style-2", Number(design.mouthStyle) === 2);

    const hat = snowman.querySelector("#hat");
    const scarf = snowman.querySelector("#scarf");
    const tie = snowman.querySelector(".snow-necktie");

    if (hat) {
        hat.style.setProperty("--hat-color", design.hatColor || "#555563");
    }

    if (scarf) {
        scarf.style.setProperty("--scarf-main", design.scarfColor || "#620606");
        scarf.style.setProperty("--scarf-line", design.scarfLine || "#e0ced2");
    }

    if (tie) {
        tie.style.setProperty("--tie-color", design.tieColor || "#750f1a");
    }

    const hearts = snowman.querySelectorAll(".snow-buttons .heart");

    hearts.forEach((heart, index) => {
        heart.style.setProperty(
            "--button-color",
            design.buttonColors?.[index] || "#bb1a30"
        );
    });
}


/* 發布雪人 */

function publishSnowman() {
    if (isPublishing) return;

    const nameInput = prompt("請幫你的雪人取個名字：");

    if (nameInput === null) return;

    const name = nameInput.trim();

    if (!name) {
        alert("請輸入作品名稱！");
        return;
    }

    if (name.length > 30) {
        alert("作品名稱請控制在 30 個字以內。");
        return;
    }

    const design = getSnowmanDesign();

    if (!design) {
        alert("找不到雪人，請重新整理頁面！");
        return;
    }

    isPublishing = true;

    const callbackName = "snowmanPublishCallback";
    let finished = false;

    const oldScript = document.getElementById("publish-script");
    if (oldScript) oldScript.remove();

    function cleanup() {
        clearTimeout(timeoutId);
        delete window[callbackName];

        const script = document.getElementById("publish-script");
        if (script) script.remove();

        isPublishing = false;
    }

    const timeoutId = setTimeout(() => {
        if (finished) return;

        finished = true;
        cleanup();

        alert("發布逾時，請檢查網路或 Apps Script 設定。");
    }, 15000);

    window[callbackName] = function(result) {
        if (finished) return;

        finished = true;
        cleanup();

        if (!result || result.ok !== true) {
            alert("發布失敗：" + (result?.error || "請稍後再試。"));
            return;
        }

        alert("作品已成功發布！");
    };

    const params = new URLSearchParams({
        action: "publish",
        callback: callbackName,
        name: name,
        design: JSON.stringify(design)
    });

    const script = document.createElement("script");
    script.id = "publish-script";

    script.onerror = function() {
        if (finished) return;

        finished = true;
        cleanup();

        alert("發布失敗，請檢查 Apps Script 網址和權限。");
    };

    script.src = API_URL + "?" + params.toString();

    document.body.appendChild(script);
}


/* 讀取公開作品 */

function loadGallery() {
    const gallery = document.getElementById("gallery");

    if (!gallery) return;

    gallery.textContent = "正在載入作品...";

    clearTimeout(galleryTimeout);

    const oldScript = document.getElementById("gallery-script");
    if (oldScript) oldScript.remove();

    const callbackName = "receiveSnowmanWorks";
    let finished = false;

    galleryTimeout = setTimeout(() => {
        if (finished) return;

        finished = true;
        delete window[callbackName];

        gallery.textContent = "載入逾時，請檢查 Apps Script 部署設定。";

        const script = document.getElementById("gallery-script");
        if (script) script.remove();
    }, 15000);

    window[callbackName] = function(works) {
        if (finished) return;

        finished = true;
        clearTimeout(galleryTimeout);
        delete window[callbackName];

        gallery.textContent = "";

        if (!Array.isArray(works)) {
            gallery.textContent =
                "讀取失敗：" + (works?.error || "資料格式不正確。");
            return;
        }

        if (works.length === 0) {
            gallery.textContent = "目前還沒有雪人作品，來發布第一隻吧！";
            return;
        }

        const originalSnowman = document.getElementById("snowman");

        if (!originalSnowman) {
            gallery.textContent = "找不到雪人預覽範本。";
            return;
        }

        works.forEach(work => {
            const card = document.createElement("div");
            card.className = "snowman-card";

            const title = document.createElement("h3");
            title.textContent = work.name || "無名雪人";

            const preview = originalSnowman.cloneNode(true);

            preview.removeAttribute("id");

            preview.classList.add(
                "snowman-preview",
                "snowman-gallery-preview"
            );

            applySnowmanDesign(preview, work.design || {});

            const date = document.createElement("p");

            if (work.date) {
                const parsedDate = new Date(work.date);

                date.textContent = Number.isNaN(parsedDate.getTime())
                    ? ""
                    : parsedDate.toLocaleDateString("zh-TW");
            }

            card.appendChild(title);
            card.appendChild(preview);
            card.appendChild(date);

            gallery.appendChild(card);
        });
    };

    const script = document.createElement("script");
    script.id = "gallery-script";

    script.onerror = function() {
        if (finished) return;

        finished = true;
        clearTimeout(galleryTimeout);
        delete window[callbackName];

        gallery.textContent =
            "作品載入失敗，請檢查 Apps Script 網址和權限。";
    };

    script.src = API_URL + "?callback=" + callbackName + "&t=" + Date.now();

    document.body.appendChild(script);
}


/* 開啟展示區 */

function openGallery() {
    const page3 = document.getElementById("page3");
    const page4 = document.getElementById("page4");

    if (!page3 || !page4) return;

    page3.style.display = "none";
    page4.style.display = "flex";

    loadGallery();
}


/* 返回裝扮頁 */

function backToSnowman() {
    const page3 = document.getElementById("page3");
    const page4 = document.getElementById("page4");

    if (!page3 || !page4) return;

    page4.style.display = "none";
    page3.style.display = "flex";
}
