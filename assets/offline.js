/* Offline support: registers the service worker that saves the whole site on this device,
   and shows a small status pill with how-to tips for iPhone / iPad / Mac. */
(function () {
  if (!("serviceWorker" in navigator) || !/^https:|^http:\/\/(localhost|127\.0\.0\.1)/.test(location.href)) return;

  var css = document.createElement("style");
  css.textContent =
    "#offPill{position:fixed;right:calc(80px + env(safe-area-inset-right));bottom:calc(26px + env(safe-area-inset-bottom));z-index:41;border:0;border-radius:999px;padding:8px 14px;font:500 13px/1.2 inherit;font-family:inherit;color:#fff;background:#0b2545;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;opacity:.92}" +
    "#offPill.ok{background:#1f7a5a}#offPill.off{background:#b5542d}" +
    "#offBox{position:fixed;right:calc(16px + env(safe-area-inset-right));bottom:calc(80px + env(safe-area-inset-bottom));z-index:42;width:min(360px,calc(100vw - 32px));max-height:70vh;overflow:auto;background:var(--card,#fff);color:var(--ink,#1b2433);border-radius:16px;padding:16px 18px;box-shadow:0 12px 40px rgba(0,0,0,.3);font-size:14px;line-height:1.6;display:none}" +
    "#offBox.show{display:block}#offBox h4{margin:0 0 6px;font-size:16px}#offBox ol{margin:6px 0 8px;padding-left:20px}#offBox p{margin:6px 0}#offBox .st{font-size:13px;opacity:.8}" +
    "#offBox button{margin-top:6px;border:0;border-radius:10px;padding:6px 12px;background:#0b2545;color:#fff;font-family:inherit;cursor:pointer}" +
    "#offToast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:43;background:#1f7a5a;color:#fff;padding:10px 16px;border-radius:12px;font-size:14px;box-shadow:0 6px 20px rgba(0,0,0,.25);transition:opacity .4s;max-width:calc(100vw - 32px);text-align:center}";
  document.head.appendChild(css);

  var pill = document.createElement("button");
  pill.id = "offPill"; pill.type = "button"; pill.textContent = "⏳ 正在存到這台裝置…";
  var box = document.createElement("div");
  box.id = "offBox";
  box.innerHTML =
    "<h4>📴 沒網路也能看</h4>" +
    "<p>第一次有網路打開時，整個網站（文字、照片、解鎖資料）會自動存到這台裝置，之後沒有 Wi-Fi、5G 也能打開。</p>" +
    "<p><b>iPhone／iPad 建議加入主畫面</b>（Safari 只開分頁的話，太久沒開可能被系統清掉）：</p>" +
    "<ol><li>用 Safari 打開本頁，點下方「分享」按鈕</li><li>選「加入主畫面」→「新增」</li><li><b>從主畫面的「郵輪之旅」圖示在有網路時打開一次</b>，等這顆按鈕變成綠色 ✅</li></ol>" +
    "<p class='st'>主畫面圖示和 Safari 分頁是分開存的，所以要從圖示再打開一次。</p>" +
    "<p><b>地圖：</b>地圖底圖只會存「看過的區塊」。出發前請在有網路時把每天的地圖都滑過一次，放大到你需要的程度。</p>" +
    "<p><b>密碼：</b>離線也能解鎖，輸入同一組密碼即可。</p>" +
    "<p><b>照片沒出來？</b>網路不穩時偶爾會漏掉，網站會自動重試；也可以按下面的按鈕重新載入沒顯示的照片。</p>" +
    "<button type='button' id='offRetry'>🔄 重新載入沒顯示的照片</button> " +
    "<p class='st' id='offSt'></p><button type='button' id='offClose'>知道了</button>";
  document.body.appendChild(pill);
  document.body.appendChild(box);
  pill.addEventListener("click", function () { box.classList.toggle("show"); ask(); });
  box.querySelector("#offClose").addEventListener("click", function () { box.classList.remove("show"); });
  box.querySelector("#offRetry").addEventListener("click", function () {
    var n = retryAll(true);
    this.textContent = n ? "🔄 正在重新載入 " + n + " 張照片…" : "✅ 照片都已載入";
    var me = this; setTimeout(function () { me.textContent = "🔄 重新載入沒顯示的照片"; }, 4000);
  });

  var ready = false;
  function paint() {
    if (!navigator.onLine) { pill.className = "off"; pill.textContent = ready ? "📴 離線中・顯示已存內容" : "📴 離線中"; }
    else if (ready) { pill.className = "ok"; pill.textContent = "✅ 已可離線瀏覽"; }
    else { pill.className = ""; pill.textContent = "⏳ 正在存到這台裝置…"; }
  }
  function toast(msg) {
    var t = document.createElement("div"); t.id = "offToast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.style.opacity = "0"; }, 4500);
    setTimeout(function () { t.remove(); }, 5000);
  }
  function ask() {
    var c = navigator.serviceWorker.controller;
    if (c) c.postMessage({ type: "status" });
  }

  navigator.serviceWorker.addEventListener("message", function (e) {
    var d = e.data || {};
    if (d.type === "ready") {
      if (!ready) toast("✅ 整個網站已存到這台裝置，沒網路也能看");
      var urls = performance.getEntriesByType("resource").map(function (r) { return r.name; }).filter(function (u) { return /fonts\.gstatic\.com|tile\.openstreetmap\.org/.test(u); });
      if (e.source && urls.length) e.source.postMessage({ type: "warm", urls: urls });
      ready = true; paint(); ask();
    } else if (d.type === "status") {
      ready = d.saved >= d.files; paint();
      var st = document.getElementById("offSt");
      if (st) st.textContent = "已存：網站檔案 " + Math.min(d.saved, d.files) + "／" + d.files + "，地圖區塊 " + d.tiles + " 塊（" + ((document.querySelector('meta[name=edition]') || {}).content || d.version) + "）";
    }
  });

  // After a site update the new copy takes over; if the page was only just opened, reload once so text and styles match.
  var hadController = !!navigator.serviceWorker.controller, t0 = Date.now();
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (!hadController) return;
    var last = +sessionStorage.getItem("msc-sw-reloaded") || 0;
    if (Date.now() - t0 < 20000 && Date.now() - last > 60000) {
      sessionStorage.setItem("msc-sw-reloaded", String(Date.now())); location.reload(); return;
    }
    var b = document.createElement("button");
    b.id = "offToast"; b.type = "button"; b.style.border = "0"; b.style.cursor = "pointer";
    b.textContent = "🔄 網站有更新，點這裡重新整理";
    b.addEventListener("click", function () { location.reload(); });
    document.body.appendChild(b);
  });
  window.addEventListener("online", paint);
  window.addEventListener("offline", paint);
  paint();

  // Start saving only after the page has finished loading, so it doesn't compete with what you're looking at.
  function start(){ setTimeout(register, navigator.serviceWorker.controller ? 0 : 3000); }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
  function register(){
  navigator.serviceWorker.register("sw.js").then(function () {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    return navigator.serviceWorker.ready;
  }).then(function () { ask(); }).catch(function () {
    pill.className = navigator.onLine ? "" : "off";
    pill.textContent = navigator.onLine ? "⚠️ 這個瀏覽器無法離線保存" : "📴 離線中";
  });
  }
})();

/* Photos: if one fails to load (weak signal, interrupted download), try again automatically,
   and let the "reload photos" button retry every photo that is still missing. */
var retryAll = (function () {
  function base(src) { return src.replace(/([?&])retry=\d+(&|$)/, "$1").replace(/[?&]$/, ""); }
  function again(img, force) {
    var n = +(img.getAttribute("data-retry") || 0);
    if (n >= 4 && !force) return false;
    img.setAttribute("data-retry", String(n + 1));
    var src = base(img.currentSrc || img.src);
    setTimeout(function () { img.src = src + (src.indexOf("?") < 0 ? "?" : "&") + "retry=" + Date.now(); }, force ? 0 : [800, 2500, 6000, 12000][n] || 12000);
    return true;
  }
  document.addEventListener("error", function (e) {
    var img = e.target;
    if (img && img.tagName === "IMG" && img.getAttribute("src") && !/^data:/.test(img.src)) again(img, false);
  }, true);
  function bg(el, force) {
    var url = el.getAttribute("data-bg") || el.getAttribute("data-bgsrc");
    if (!url) return false;
    var r = el.getBoundingClientRect();
    if (!force && el.getAttribute("data-bg") && (r.bottom < -800 || r.top > innerHeight + 800)) return false;
    var probe = new Image();
    probe.onload = function () { el.style.backgroundImage = "url('" + url + "')"; el.removeAttribute("data-bg"); el.removeAttribute("data-bgsrc"); };
    probe.onerror = function () { el.setAttribute("data-bgsrc", url); };
    probe.src = url + (force ? "?retry=" + Date.now() : "");
    return true;
  }
  // banners the page code has not picked up (e.g. right after an update)
  setTimeout(function () { document.querySelectorAll(".dbg[data-bg]").forEach(function (el) { bg(el, false); }); }, 2500);
  return function (force) {
    var n = 0;
    Array.prototype.forEach.call(document.images, function (img) {
      if (img.getAttribute("src") && img.complete && img.naturalWidth === 0 && again(img, true)) n++;
    });
    document.querySelectorAll(".dbg[data-bg], .dbg[data-bgsrc]").forEach(function (el) { if (bg(el, true)) n++; });
    return n;
  };
})();
window.addEventListener("online", function () { retryAll(true); });
