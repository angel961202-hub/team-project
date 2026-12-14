// 產生 60 顆大小適中的雪花
(function startSnow() {
  const snowGroup = document.getElementById("snow");
  if (!snowGroup) return;

  let flakes = "";
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 1000;
    const r = 3 + Math.random() * 4; // 半徑落在 3 ~ 7 之間（適中大小）
    const delay = -(Math.random() * 9).toFixed(2);
    const duration = (7 + Math.random() * 5).toFixed(2);
    const opacity = (0.55 + Math.random() * 0.45).toFixed(2);
    flakes += `<circle class="flake" cx="${x}" cy="0" r="${r}" fill="#ffffff" opacity="${opacity}" style="animation-delay:${delay}s;animation-duration:${duration}s"/>`;
  }
  snowGroup.innerHTML = flakes;
})();
function nextPage() {
    document.getElementById("page1").style.display = "none";
    document.getElementById("page2").style.display = "block";
}
// 每次重新載入網頁，都從第一頁開始
window.onload = function() {
    document.getElementById("page1").style.display = "flex";
    document.getElementById("page2").style.display = "none";
};







// ===== 工具：常用功能的簡寫 =====
const $ = (id) => document.getElementById(id),
    men = new Map();
// ===== 變數：記住目前的狀態（選中的雪人、雪球大小等） =====
let sel = null,
    spot = null,
    size = 0,
    timer = 0,
    armed = false;
const say = (t) => ($("status").textContent = t);
const num = (v, a, b) => Math.min(b, Math.max(a, Number(v) || a));
// 產生一個 SVG 圓形
const circle = (x, y, r, f, extra = "") =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;

// ===== 畫雪人：依照資料 m 組出 SVG 圖形 =====
function draw(m, id) {
    const x = num(m.x, 60, 940),
        y = num(m.y, 420, 670);
    let base = y,
        s = "",
        b = [];
    // 由下往上算每顆雪球的位置（最多 3 顆）
    (Array.isArray(m.balls) ? m.balls : []).slice(0, 3).forEach((v) => {
        const r = num(v, 18, 75),
            cy = base - r;
        b.push({ r, cy });
        base = cy - r * 0.72;
    });
    if (!b.length) return "";
    s += `<ellipse cx="${x}" cy="${y}" rx="${b[0].r * 1.15}" ry="${b[0].r * 0.25}" fill="#c9bfb6" opacity=".55"/>`;
    const head = b[b.length - 1],
        mid = b[Math.max(0, b.length - 2)];
    // 畫出雪球，被選中的那隻邊框比較明顯
    b.forEach(
        (c) =>
            (s += circle(
                x,
                c.cy,
                c.r,
                "#fff",
                `stroke="${id === sel ? "#b98f80" : "#d8d0c9"}" stroke-width="${id === sel ? 6 : 3}"`,
            )),
    );
    b.slice(0, -1).forEach((c) =>
        [-0.18, 0.22].forEach(
            (k) => (s += circle(x, c.cy + c.r * k, c.r * 0.09, "#b9a99d")),
        ),
    );
    // 圓滾滾的小手，貼著身體
    // 以下依序檢查：有戴上的裝飾才畫出來
    if (m.arms)
        [-1, 1].forEach((d) => {
            const q = mid.r,
                ax = x + d * q * 0.98,
                ay = mid.cy + q * 0.12;
            s += `<g transform="translate(${ax} ${ay}) rotate(${-d * 30})"><ellipse cx="${d * q * 0.12}" rx="${q * 0.34}" ry="${q * 0.21}" fill="#fff" stroke="#c9c4f0" stroke-width="4"/>${circle(d * q * 0.08, -q * 0.19, q * 0.1, "#fff", 'stroke="#c9c4f0" stroke-width="3"')}</g>`;
        });
    const r = head.r,
        h = head.cy;
    if (m.scarf)
        s += `<path d="M${x - r * 0.75} ${h + r * 0.65}Q${x} ${h + r * 1.05} ${x + r * 0.75} ${h + r * 0.65}M${x + r * 0.35} ${h + r * 0.85}l${r * 0.2} ${r * 0.8}" stroke="#c29d8f" stroke-width="${r * 0.3}" stroke-linecap="round" fill="none"/>`;
    [-1, 1].forEach((d) => {
        const ex = x + d * r * 0.38,
            ey = h - r * 0.08;
        s += `<ellipse cx="${x + d * r * 0.6}" cy="${h + r * 0.24}" rx="${r * 0.19}" ry="${r * 0.12}" fill="#ff8fb3" opacity=".65"/>`;
        s += m.eyes
            ? circle(ex, ey, r * 0.17, "#3d2b52") +
              circle(ex + r * 0.05, ey - r * 0.06, r * 0.07, "#fff") +
              circle(ex - r * 0.06, ey + r * 0.07, r * 0.03, "#fff")
            : `<path d="M${ex - r * 0.14} ${ey + r * 0.04}q${r * 0.14} ${-r * 0.2} ${r * 0.28} 0" stroke="#3d2b52" stroke-width="${r * 0.07}" stroke-linecap="round" fill="none"/>`;
    });
    s += `<path d="M${x - r * 0.18} ${h + r * (m.nose ? 0.38 : 0.22)}q${r * 0.18} ${r * 0.2} ${r * 0.36} 0" stroke="#3d2b52" stroke-width="${r * 0.07}" stroke-linecap="round" fill="none"/>`;
    if (m.nose)
        s += `<path d="M${x} ${h + r * 0.04}L${x + r * 0.55} ${h + r * 0.14}L${x} ${h + r * 0.22}Z" fill="#ff9d47" stroke="#ff9d47" stroke-width="${r * 0.1}" stroke-linejoin="round"/>`;
    if (m.hat)
        s +=
            `<path d="M${x - r * 0.72} ${h - r * 0.66}C${x - r * 0.7} ${h - r * 1.65} ${x + r * 0.7} ${h - r * 1.65} ${x + r * 0.72} ${h - r * 0.66}Z" fill="#8ea0aa"/><path d="M${x - r * 0.74} ${h - r * 0.68}Q${x} ${h - r * 0.92} ${x + r * 0.74} ${h - r * 0.68}" stroke="#e8ddd0" stroke-width="${r * 0.22}" stroke-linecap="round" fill="none"/>` +
            circle(x, h - r * 1.45, r * 0.24, "#c29d8f");
    const txt = (e, tx, ty, f) =>
        `<text x="${tx}" y="${ty}" font-size="${f}" text-anchor="middle" dominant-baseline="central">${e}</text>`;
    if (m.ears)
        [-1, 1].forEach(
            (d) =>
                (s += `<g transform="rotate(${d * 16} ${x} ${h})"><ellipse cx="${x + d * r * 0.32}" cy="${h - r * 1.45}" rx="${r * 0.24}" ry="${r * 0.6}" fill="#fff" stroke="#c9c4f0" stroke-width="4"/><ellipse cx="${x + d * r * 0.32}" cy="${h - r * 1.45}" rx="${r * 0.11}" ry="${r * 0.42}" fill="#ffb3cc"/></g>`),
        );
    if (m.crown)
        s += `<path d="M${x - r * 0.55} ${h - r * 0.8}l${-r * 0.1} ${-r * 0.7}l${r * 0.38} ${r * 0.3}l${r * 0.27} ${-r * 0.48}l${r * 0.27} ${r * 0.48}l${r * 0.38} ${-r * 0.3}l${-r * 0.1} ${r * 0.7}Z" fill="#ffd65c" stroke="#eab23a" stroke-width="3" stroke-linejoin="round"/>`;
    if (m.muffs)
        s +=
            `<path d="M${x - r} ${h}C${x - r} ${h - r * 1.4} ${x + r} ${h - r * 1.4} ${x + r} ${h}" stroke="#7fd1c1" stroke-width="${r * 0.12}" fill="none"/>` +
            circle(x - r, h, r * 0.28, "#7fd1c1") +
            circle(x + r, h, r * 0.28, "#7fd1c1");
    if (m.glasses)
        [-1, 1].forEach(
            (d) =>
                (s += circle(
                    x + d * r * 0.38,
                    h - r * 0.08,
                    r * 0.27,
                    "none",
                    `stroke="#e0689a" stroke-width="${r * 0.07}"`,
                )),
        );
    if (m.glasses)
        s += `<path d="M${x - r * 0.11} ${h - r * 0.08}h${r * 0.22}" stroke="#e0689a" stroke-width="${r * 0.07}"/>`;
    if (m.bow) s += txt("🎀", x + r * 0.62, h - r * 0.72, r * 0.75);
    if (m.flower) s += txt("🌸", x - r * 0.68, h - r * 0.62, r * 0.6);
    if (m.balloon)
        s +=
            `<path d="M${x - mid.r} ${mid.cy}Q${x - mid.r * 1.9} ${h} ${x - mid.r * 1.7} ${h - r}" stroke="#8d7aa8" stroke-width="2" fill="none"/>` +
            txt("🎈", x - mid.r * 1.7, h - r - 22, 48);
    if (m.chick) s += txt("🐥", x + b[0].r * 1.3, y - 18, 38);
    if (m.penguin) s += txt("🐧", x - b[0].r * 1.35, y - 20, 42);
    return s;
}
// ===== 更新畫面：重畫所有雪人、設定按鈕能不能按 =====
function render() {
    $("men").innerHTML = [...men]
        .sort((a, b) => num(a[1].y, 420, 670) - num(b[1].y, 420, 670))
        .map(
            ([id, m], i) =>
                `<g data-i="${encodeURIComponent(id)}" style="cursor:pointer">${draw(m, id)}</g>`,
        )
        .join("");
    if (sel && !men.has(sel)) sel = null;
    const m = men.get(sel);
    document.querySelectorAll("[data-p]").forEach((b) => {
        b.disabled = !m;
        b.setAttribute("aria-pressed", !!m?.[b.dataset.p]);
    });
    $("melt").disabled = $("fresh").disabled = !m;
    disarm();
}
function disarm() {
    armed = false;
    $("melt").textContent = "融化這隻";
}

// 更新雪人資料（單機版，重新整理後會清空）
// ===== 儲存：新增、修改或刪除雪人資料 =====
function save(op, id, data) {
    if (op === "delete") men.delete(id);
    else men.set(id, { ...men.get(id), ...data });
    render();
}
// ===== 堆雪球：加到選中的雪人上，或堆一隻新的 =====
function stack(r) {
    const m = men.get(sel);
    if (m && m.balls.length < 3) {
        const below = num(m.balls[m.balls.length - 1], 18, 75);
        save("update", sel, {
            balls: [...m.balls, Math.round(Math.max(18, Math.min(r, below * 0.8)))],
        });
    } else {
        if (men.size >= 60) return say("雪地滿了，先融化幾隻吧。");
        const p = spot || { x: 100 + Math.random() * 800, y: 470 + Math.random() * 180 };
        spot = null;
        sel = crypto.randomUUID();
        save("set", sel, {
            x: Math.round(p.x),
            y: Math.round(p.y),
            balls: [Math.round(r)],
        });
    }
}
// ===== 開始滾：雪球每 30 毫秒變大一點 =====
function start() {
    if (timer) return;
    size = 20;
    timer = setInterval(() => {
        size = Math.min(75, size + 1.5);
        $("preview").innerHTML = circle(
            90,
            610,
            size,
            "#fff",
            'stroke="#7f9bc9" stroke-width="4" stroke-dasharray="14 8" stroke-dashoffset="' +
                size * 6 +
                '"',
        );
    }, 30);
}
// ===== 停止滾：add 是 true 就把雪球堆上去 =====
function stop(add) {
    if (!timer) return;
    clearInterval(timer);
    timer = 0;
    $("preview").innerHTML = "";
    if (add) stack(size);
}
// ===== 滾雪球按鈕：按下開始，放開結束 =====
const roll = $("roll");
roll.onpointerdown = (e) => {
    roll.setPointerCapture(e.pointerId);
    start();
};
roll.onpointerup = () => stop(true);
roll.onpointercancel = roll.onblur = () => stop(false);
roll.onkeydown = (e) => {
    if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        start();
    }
};
roll.onkeyup = (e) => {
    if (e.key === " " || e.key === "Enter") stop(true);
};
roll.oncontextmenu = (e) => e.preventDefault();

// 把滑鼠在螢幕上的位置，換成畫布裡的座標
function at(e) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(
        $("field").getScreenCTM().inverse(),
    );
    return { x: p.x, y: p.y };
}
// ===== 點畫布：點到雪人就選取，點空地就記住位置 =====
$("field").onclick = (e) => {
    const g = e.target.closest("[data-i]");
    if (g) {
        sel = decodeURIComponent(g.dataset.i);
        spot = null;
    } else {
        sel = null;
        const p = at(e);
        spot = { x: p.x, y: num(p.y, 420, 670) };
        say("位置選好了，按住滾雪球。");
    }
    render();
};
// ===== 裝飾按鈕：按一次戴上，再按一次拿掉 =====
document.querySelectorAll("[data-p]").forEach(
    (b) =>
        (b.onclick = () => {
            const k = b.dataset.p;
            if (!men.has(sel)) return;
            const on = !men.get(sel)[k],
                d = { [k]: on };
            if (on && ["hat", "ears", "crown"].includes(k))
                ["hat", "ears", "crown"].forEach((o) => {
                    if (o !== k) d[o] = false;
                });
            save("update", sel, d);
        }),
);
// 取消選取，下次滾雪球會堆新的雪人
$("fresh").onclick = () => {
    sel = null;
    render();
};
// 融化：要按兩次，避免不小心刪掉
$("melt").onclick = () => {
    if (!armed) {
        armed = true;
        $("melt").textContent = "再按一次確認融化";
        return;
    }
    save("delete", sel);
};

render(); // 一開始先更新一次畫面，讓按鈕呈現正確狀態
