// Password unlock for the private booking details.
// The details are stored only in encrypted form (AES-256-GCM, key from PBKDF2-SHA256);
// the correct password is the only way to read them. Unlocking lasts for this browser tab.
(function(){
  "use strict";
  var data = document.getElementById("secretData");
  var form = document.getElementById("unlock");
  if (!data || !form) return;
  var info = JSON.parse(data.textContent);
  var pw = document.getElementById("unlockPw"), btn = document.getElementById("unlockBtn");
  var msg = document.getElementById("unlockMsg"), relock = document.getElementById("relock");
  var slots = document.querySelectorAll(".lockv[data-s]");
  var KEY = "msc-unlock-key";
  var subtle = window.crypto && window.crypto.subtle;

  function b64(s){ return Uint8Array.from(atob(s), function(c){ return c.charCodeAt(0); }); }
  function toB64(buf){ return btoa(String.fromCharCode.apply(null, new Uint8Array(buf))); }

  function show(list){
    slots.forEach(function(el){
      if (!el.hasAttribute("data-locked")) el.setAttribute("data-locked", el.innerHTML);
      el.innerHTML = list[+el.getAttribute("data-s")];
      el.classList.add("open"); el.removeAttribute("title");
      // Revealed blocks skip the scroll-in animation and get the photo zoom.
      el.querySelectorAll(".reveal").forEach(function(r){ r.classList.add("in"); });
      el.querySelectorAll("img[data-lb]").forEach(function(img){
        img.addEventListener("click", function(){
          var lb = document.getElementById("lb"); if (!lb) return;
          lb.querySelector("img").src = img.src; lb.querySelector("img").alt = img.alt;
          var fc = img.parentNode.querySelector("figcaption");
          lb.querySelector("p").textContent = fc ? fc.textContent : img.alt;
          lb.classList.add("open");
        });
      });
    });
    form.classList.add("done"); relock.hidden = false; msg.textContent = "";
  }
  function hide(){
    slots.forEach(function(el){
      if (el.hasAttribute("data-locked")) el.innerHTML = el.getAttribute("data-locked");
      el.classList.remove("open"); el.title = "輸入密碼後顯示";
    });
    form.classList.remove("done"); relock.hidden = true; pw.value = "";
    try { sessionStorage.removeItem(KEY); } catch(e){}
  }
  function decryptWith(key){
    return subtle.decrypt({name:"AES-GCM", iv:b64(info.iv)}, key, b64(info.ct)).then(function(pt){
      return JSON.parse(new TextDecoder().decode(pt));
    });
  }
  function deriveKey(password){
    return subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]).then(function(base){
      return subtle.deriveKey({name:"PBKDF2", hash:"SHA-256", salt:b64(info.salt), iterations:info.iter}, base, {name:"AES-GCM", length:256}, true, ["decrypt"]);
    });
  }

  if (!subtle){
    msg.textContent = "這個瀏覽器不支援解密，請改用最新版 Chrome、Safari 或 Edge（需透過 https 網址開啟）。";
    pw.disabled = btn.disabled = true;
    return;
  }

  form.addEventListener("submit", function(e){
    e.preventDefault();
    if (!pw.value) { pw.focus(); return; }
    btn.disabled = true; msg.textContent = "解鎖中…";
    var k;
    deriveKey(pw.value).then(function(key){ k = key; return decryptWith(key); }).then(function(list){
      show(list);
      return subtle.exportKey("raw", k).then(function(raw){ try { sessionStorage.setItem(KEY, toB64(raw)); } catch(e){} });
    }).catch(function(){
      msg.textContent = "密碼不正確，請再試一次。"; pw.select();
    }).then(function(){ btn.disabled = false; });
  });
  relock.addEventListener("click", hide);
  // Clicking a hidden value jumps to the password box.
  slots.forEach(function(el){
    el.style.cursor = "pointer";
    el.addEventListener("click", function(){
      if (el.classList.contains("open")) return;
      form.scrollIntoView({behavior:"smooth", block:"center"});
      setTimeout(function(){ pw.focus({preventScroll:true}); }, 400);
    });
  });

  // Stay unlocked when reloading in the same tab.
  var saved = null; try { saved = sessionStorage.getItem(KEY); } catch(e){}
  if (saved){
    subtle.importKey("raw", b64(saved), "AES-GCM", false, ["decrypt"]).then(decryptWith).then(show).catch(function(){
      try { sessionStorage.removeItem(KEY); } catch(e){}
    });
  }
})();
