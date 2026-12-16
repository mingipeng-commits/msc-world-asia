var TOUCH = window.matchMedia && matchMedia("(pointer: coarse)").matches; // iPhone/iPad: one finger scrolls the page, two fingers pinch the map
(function(){
  "use strict";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;
  // progress bar & back-to-top
  var bar = document.getElementById("progress"), top = document.getElementById("toTop");
  function onScroll(){
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max * 100) : 0) + "%";
    top.classList.toggle("show", h.scrollTop > 700);
  }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  top.addEventListener("click", function(){ window.scrollTo({top:0, behavior: reduce ? "auto" : "smooth"}); });
  // drawer
  var btn = document.getElementById("menuBtn"), scrim = document.getElementById("scrim");
  function setNav(open){ body.classList.toggle("nav-open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  btn.addEventListener("click", function(){ setNav(!body.classList.contains("nav-open")); });
  scrim.addEventListener("click", function(){ setNav(false); });
  document.querySelectorAll("#sidenav a").forEach(function(a){ a.addEventListener("click", function(){ setNav(false); }); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape"){ setNav(false); closeLb(); } });
  // active day
  var links = {};
  document.querySelectorAll("#sidenav a[data-day]").forEach(function(a){ links[a.getAttribute("data-day")] = a; });
  var current = null;
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){
          var d = en.target.getAttribute("data-day");
          if (current) current.classList.remove("active");
          current = links[d]; if (current){ current.classList.add("active"); if (!body.classList.contains("nav-open")) current.scrollIntoView({block:"nearest"}); }
        }
      });
    }, {rootMargin:"-45% 0px -50% 0px"});
    document.querySelectorAll("section.day").forEach(function(s){ io.observe(s); });
    // reveal
    var rv = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting){ en.target.classList.add("in"); rv.unobserve(en.target); } });
    }, {rootMargin:"0px 0px -8% 0px"});
    document.querySelectorAll(".reveal").forEach(function(el){ rv.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
  }
  // day banners: load the photo only when it comes near the screen, animate only while visible
  (function(){
    var els = Array.prototype.slice.call(document.querySelectorAll(".dbg[data-bg]"));
    function load(el){
      var url = el.getAttribute("data-bg"); if (!url) return;
      el.removeAttribute("data-bg");
      var probe = new Image(), tries = 0;
      probe.onload = function(){ el.style.backgroundImage = "url('" + url + "')"; el.removeAttribute("data-bgsrc"); };
      probe.onerror = function(){ el.setAttribute("data-bgsrc", url); if (++tries < 4) setTimeout(function(){ probe.src = url + "?retry=" + Date.now(); }, [1000, 3000, 8000][tries - 1]); };
      probe.src = url;
    }
    if (!("IntersectionObserver" in window)) { els.forEach(load); return; }
    var near = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ load(e.target); near.unobserve(e.target); } }); }, {rootMargin:"800px 0px"});
    var vis = new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle("vis", e.isIntersecting); }); });
    els.forEach(function(el){ near.observe(el); vis.observe(el); });
  })();
  // parallax on day banners
  if (!reduce){
    var bgs = Array.prototype.slice.call(document.querySelectorAll(".dbg"));
    var ticking = false;
    window.addEventListener("scroll", function(){
      if (ticking) return; ticking = true;
      requestAnimationFrame(function(){
        var vh = window.innerHeight;
        bgs.forEach(function(b){
          var r = b.parentNode.getBoundingClientRect();
          if (r.bottom > 0 && r.top < vh){ var p = (r.top + r.height/2 - vh/2) / vh; b.style.translate = "0 " + (p * -40).toFixed(1) + "px"; }
        });
        ticking = false;
      });
    }, {passive:true});
  }
  // checklist persistence
  document.querySelectorAll("input[data-todo]").forEach(function(cb){
    var k = "msc-todo-" + cb.getAttribute("data-todo");
    try { cb.checked = localStorage.getItem(k) === "1"; } catch(e){}
    cb.addEventListener("change", function(){ try { localStorage.setItem(k, cb.checked ? "1" : "0"); } catch(e){} });
  });
  // lightbox
  var lb = document.getElementById("lb"), lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
  function closeLb(){ lb.classList.remove("open"); }
  document.querySelectorAll("img[data-lb]").forEach(function(img){
    img.addEventListener("click", function(){
      lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
      var fc = img.parentNode.querySelector("figcaption"); lbCap.textContent = fc ? fc.textContent : img.alt;
      lb.classList.add("open");
    });
  });
  lb.addEventListener("click", function(e){ if (e.target === lb || e.target.id === "lbClose") closeLb(); });
  // maps (lazy)
  var MAPS = window.TRIP_MAPS || {};
  function initMap(el){
    if (el.getAttribute("data-ready") || typeof L === "undefined") return;
    var m = MAPS[el.getAttribute("data-map")]; if (!m) return;
    el.setAttribute("data-ready", "1");
    var map = L.map(el, {scrollWheelZoom:false, dragging:!TOUCH, tap:!TOUCH});
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom:19, crossOrigin:true, attribution:"&copy; OpenStreetMap contributors"}).addTo(map);
    var ll = m.pts.map(function(p){ return [p[1], p[2]]; });
    m.pts.forEach(function(p, i){
      var icon = L.divIcon({className:"pin" + (m.lab ? " pin-l" : ""), html:(m.lab || "") + (i+1), iconSize:[26,26]});
      L.marker([p[1], p[2]], {icon:icon, title:p[0]}).addTo(map).bindTooltip(p[0], {direction:"top", offset:[0,-12]});
    });
    if (ll.length > 1) L.polyline(ll, {color: m.sea ? "#1b98a6" : "#d1603d", weight:4, opacity:.85, dashArray: m.sea ? "8 8" : null}).addTo(map);
    if (ll.length > 1) map.fitBounds(ll, {padding:[30,30]}); else map.setView(ll[0], 15);
  }
  var maps = document.querySelectorAll(".map[data-map]");
  if ("IntersectionObserver" in window){
    var mo = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting){ initMap(en.target); mo.unobserve(en.target); } });
    }, {rootMargin:"300px 0px"});
    maps.forEach(function(el){ mo.observe(el); });
  } else { maps.forEach(initMap); }
})();
