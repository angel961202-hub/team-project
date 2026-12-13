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