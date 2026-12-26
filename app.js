/* ==========================================================================
   KARAIBY 2027 — site engine (vanilla JS, data in data.js)
   ========================================================================== */
(function () {
  "use strict";

  var D = window.DATA;
  if (!D) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s); };

  var state = {
    mode: localStorage.getItem("k27-mode") || "kids",
    route: localStorage.getItem("k27-route") || "south",
    dest: "all",
    secrets: "all",
    activeDay: 0,
    calc: { route: null, boat: null, season: "high", flights: "eco" }
  };
  if (!D.modes[state.mode]) state.mode = "kids";
  if (!D.routes[state.route]) state.route = "south";
  try {
    var qs = new URLSearchParams(location.search);
    if (D.modes[qs.get("mode")]) state.mode = qs.get("mode");
    if (D.routes[qs.get("route")]) state.route = qs.get("route");
  } catch (e) { /* old browsers */ }

  /* ------------------------------------------------------------------ */
  /* Segmented controls                                                   */
  /* ------------------------------------------------------------------ */
  function bindSeg(selector, attr, onChange) {
    $$(selector).forEach(function (seg) {
      seg.addEventListener("click", function (e) {
        var b = e.target.closest("button[" + attr + "]");
        if (!b) return;
        onChange(b.getAttribute(attr));
      });
    });
  }
  function syncSeg(attr, value) {
    $$("button[" + attr + "]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute(attr) === value ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------------ */
  /* MODE (kids / adults)                                                 */
  /* ------------------------------------------------------------------ */
  function setMode(m) {
    if (!D.modes[m]) return;
    state.mode = m;
    state.calc.boat = m === "kids" ? "two" : "one";
    localStorage.setItem("k27-mode", m);
    document.body.setAttribute("data-mode", m);
    syncSeg("data-mode", m);
    renderHeroStats();
    renderVerdict();
    renderBoats();
    renderCabins();
    state.activeDay = 0;
    renderRoute();
    renderCalc();
  }

  function renderHeroStats() {
    var box = $("#hero-stats");
    if (!box) return;
    box.innerHTML = D.modes[state.mode].stats.map(function (s) {
      return '<div class="hero-stat"><strong>' + s[0] + "</strong><span>" + s[1] + "</span></div>";
    }).join("");
    var crew = $("#hero-crew");
    if (crew) crew.textContent = D.modes[state.mode].crewLine;
  }

  /* ------------------------------------------------------------------ */
  /* VERDICT                                                              */
  /* ------------------------------------------------------------------ */
  function renderVerdict() {
    var v = D.verdict[state.mode];
    ["south", "north"].forEach(function (r) {
      var el = $("#verdict-" + r);
      if (!el) return;
      var x = v[r];
      el.innerHTML =
        '<span class="tile-tag ' + (x.best ? "tile-tag--best" : "") + '">' + x.tag + "</span>" +
        "<h3>" + x.title + "</h3><p>" + x.text + "</p><ul>" +
        x.pros.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
        x.cons.map(function (p) { return '<li class="con">' + p + "</li>"; }).join("") +
        '</ul><a class="btn btn--light" href="#trasy" data-goto-route="' + r + '">Zobacz trasę dzień po dniu</a>';
    });
    var b = $("#verdict-banner-text");
    if (b) b.innerHTML = "<h3>" + v.banner.title + "</h3><p>" + v.banner.text + "</p>";
  }

  /* ------------------------------------------------------------------ */
  /* BOATS + CABINS                                                       */
  /* ------------------------------------------------------------------ */
  function renderBoats() {
    var box = $("#boat-options");
    if (!box) return;
    box.innerHTML = D.boats.map(function (o) {
      var reco = o.reco.indexOf(state.mode) > -1;
      var m = o[state.mode] || {};
      return '<article class="option' + (reco ? " is-reco" : "") + '">' +
        '<span class="option-badge">' + (reco ? "Rekomendacja dla tego składu" : o.badge) + "</span>" +
        "<h3>" + o.name + '</h3><div class="models">' + o.models + "</div>" +
        '<p class="price">' + o.price + '</p><div class="price-note">' + o.priceNote + "</div>" +
        "<dl>" + o.specs.map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("") + "</dl>" +
        "<p>" + (m.text || o.text) + "</p>" +
        '<ul class="pros">' + o.pros.map(function (p) { return "<li>" + p + "</li>"; }).join("") +
        o.cons.map(function (p) { return '<li class="con">' + p + "</li>"; }).join("") + "</ul></article>";
    }).join("");
  }

  function renderCabins() {
    var c = D.cabins[state.mode];
    var hull = $("#cabin-hull");
    if (!hull || !c) return;
    hull.innerHTML = c.cabins.map(function (x) {
      return '<div class="cabin ' + (x.cls || "") + '"><small>' + x.where + "</small><b>" + x.who + "</b></div>";
    }).join("");
    var t = $("#cabin-text");
    if (t) t.innerHTML = c.text;
  }

  /* ------------------------------------------------------------------ */
  /* ROUTE + MAP                                                          */
  /* ------------------------------------------------------------------ */
  var map = null, layer = null, markers = [];

  function initMap() {
    if (!window.L || map) return !!map;
    var el = $("#map");
    if (!el) return false;
    map = L.map(el, { zoomControl: false, scrollWheelZoom: false, attributionControl: true });
    L.control.zoom({ position: "topright" }).addTo(map);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 13,
      attribution: "Tiles &copy; Esri &mdash; GEBCO, NOAA, NGS"
    }).addTo(map);
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Reference/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 13, opacity: 0.9
    }).addTo(map);
    var fb = $("#map-fallback");
    if (fb) fb.remove();
    return true;
  }

  function currentItin() {
    return D.routes[state.route][state.mode];
  }

  function renderRoute() {
    syncSeg("data-route", state.route);
    var R = D.routes[state.route];
    var it = currentItin();
    var head = $("#route-head");
    if (head) {
      head.innerHTML =
        '<span class="eyebrow eyebrow--' + state.route + '">' + R.eyebrow + "</span>" +
        '<h3 class="headline-m">' + it.title + "</h3>" +
        '<p class="lede" style="margin-bottom:18px">' + it.summary + "</p>";
    }
    var meta = $("#route-meta");
    if (meta) {
      meta.innerHTML = it.chips.map(function (c) { return '<span class="chip"><b>' + c[0] + "</b> " + c[1] + "</span>"; }).join("");
    }
    renderDays(it);
    drawMap(it);
  }

  function renderDays(it) {
    var box = $("#days");
    if (!box) return;
    box.innerHTML = it.days.map(function (d, i) {
      var chips = (d.chips || []).map(function (c) {
        return '<span class="chip chip--' + c[0] + '">' + c[1] + "</span>";
      }).join("");
      return '<article class="day' + (i === state.activeDay ? " is-active" : "") + '" data-i="' + i + '" tabindex="0">' +
        '<div class="day-top"><div class="day-num"><small>' + (d.label || "Dzień") + "</small><b>" + d.d + "</b></div>" +
        "<div><h4>" + d.title + '</h4><div class="leg">' + d.leg + "</div></div>" +
        '<div class="day-stats">' + (d.nm ? "<b>" + d.nm + " NM</b>" : "<b>—</b>") + (d.h || "") + "</div></div>" +
        '<div class="day-body"><div>' +
        '<ul class="day-plan">' + d.plan.map(function (p) { return "<li><span>" + p[0] + "</span><div>" + p[1] + "</div></li>"; }).join("") + "</ul>" +
        (d.local ? '<div class="day-tip day-tip--local"><b>Od lokalsa:</b> ' + d.local + "</div>" : "") +
        (d.tip ? '<div class="day-tip"><b>Skipper:</b> ' + d.tip + "</div>" : "") +
        (chips ? '<div class="day-chips">' + chips + "</div>" : "") +
        "</div></div></article>";
    }).join("");
  }

  function setActiveDay(i, fromMap) {
    state.activeDay = i;
    $$("#days .day").forEach(function (el) {
      el.classList.toggle("is-active", +el.getAttribute("data-i") === i);
    });
    markers.forEach(function (m) {
      var on = m.__days.indexOf(i) > -1;
      var el = m.getElement && m.getElement();
      if (el) {
        var dot = el.querySelector(".mk");
        if (dot) dot.classList.toggle("is-active", on);
      }
      if (on && map) {
        var targetZoom = Math.max(map.getZoom(), state.route === "north" && m.getLatLng().lng < -64 ? 10 : 9);
        if (fromMap || i > 0) map.setView(m.getLatLng(), targetZoom, { animate: true, duration: 0.55 });
      }
    });
    if (fromMap) {
      var el = $('#days .day[data-i="' + i + '"]');
      if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function drawMap(it) {
    if (!initMap()) return;
    if (layer) layer.remove();
    layer = L.layerGroup().addTo(map);
    markers = [];
    var color = state.route === "south" ? "#0a8f7f" : "#0071e3";
    var legSwatch = $("#legend-sail");
    if (legSwatch) legSwatch.style.background = color;
    var all = [];
    var bviPts = [];
    var prev = null;
    var byKey = {};
    it.days.forEach(function (d, i) {
      if (!d.at) return;
      if (d.at[1] < -64) bviPts.push(d.at);
      if (prev) {
        var seg = [prev].concat(d.via || []).concat([d.at]);
        var same = prev[0] === d.at[0] && prev[1] === d.at[1];
        if (!same) {
          L.polyline(seg, {
            color: d.flight ? "#86868b" : color, weight: d.flight ? 2 : 3.5, opacity: 0.9,
            dashArray: d.flight ? "6 8" : null, lineCap: "round", lineJoin: "round"
          }).addTo(layer);
        }
        seg.forEach(function (p) { all.push(p); if (p[1] < -64) bviPts.push(p); });
      } else {
        all.push(d.at);
      }
      prev = d.at;
      var key = d.at.join(",");
      if (byKey[key]) {
        byKey[key].__days.push(i);
        return;
      }
      var icon = L.divIcon({
        className: "", iconSize: [26, 26], iconAnchor: [13, 13],
        html: '<div class="mk ' + (state.route === "south" ? "mk--south" : "") + '">' + d.d + "</div>"
      });
      var m = L.marker(d.at, { icon: icon, keyboard: false }).addTo(layer);
      m.__days = [i];
      m.bindTooltip(d.stop || d.title, { className: "mk-tip", direction: "top", offset: [0, -14] });
      m.on("click", function () { setActiveDay(m.__days[0], true); });
      byKey[key] = m;
      markers.push(m);
    });
    var fitBox = $("#map-fit");
    if (fitBox) {
      fitBox.innerHTML = (state.route === "north" && bviPts.length
        ? '<button type="button" data-fit="bvi">Zbliż na BVI</button><button type="button" data-fit="all">Cała trasa</button>'
        : '<button type="button" data-fit="all">Cała trasa</button>');
      fitBox.onclick = function (e) {
        var btn = e.target.closest("button[data-fit]");
        if (!btn || !map) return;
        var pts = btn.getAttribute("data-fit") === "bvi" && bviPts.length ? bviPts : all;
        if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.14), { animate: true });
      };
    }
    var initialPts = state.route === "north" && bviPts.length ? bviPts : all;
    if (initialPts.length) map.fitBounds(L.latLngBounds(initialPts).pad(0.14), { animate: false });
    setTimeout(function () { map.invalidateSize(); setActiveDay(state.activeDay); }, 60);
  }

  function bindDays() {
    var box = $("#days");
    if (!box) return;
    box.addEventListener("click", function (e) {
      var d = e.target.closest(".day");
      if (!d) return;
      var i = +d.getAttribute("data-i");
      if (i === state.activeDay && !e.target.closest(".day-body")) {
        d.classList.toggle("is-active");
        return;
      }
      setActiveDay(i);
    });
    box.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var d = e.target.closest(".day");
      if (!d) return;
      e.preventDefault();
      setActiveDay(+d.getAttribute("data-i"));
    });
  }

  function setRoute(r) {
    if (!D.routes[r]) return;
    state.route = r;
    localStorage.setItem("k27-route", r);
    state.activeDay = 0;
    renderRoute();
  }

  /* ------------------------------------------------------------------ */
  /* DESTINATIONS                                                         */
  /* ------------------------------------------------------------------ */
  function renderDest() {
    var box = $("#dest-scroller");
    if (!box) return;
    syncSeg("data-dest", state.dest);
    var list = D.destinations.filter(function (x) { return state.dest === "all" || x.region === state.dest; });
    box.innerHTML = list.map(function (x) {
      return '<button type="button" class="dest-card" data-id="' + x.id + '">' +
        '<img loading="lazy" src="' + x.img + '" alt="' + x.name + '" />' +
        '<div class="dc-top"><div class="dc-region">' + x.country + '</div><div class="dc-name">' + x.name + '</div><div class="dc-tag">' + x.tag + "</div></div>" +
        '<div class="dc-bottom"><span class="tiny" style="color:rgba(255,255,255,.75)">' + x.hook + '</span><span class="dc-plus">+</span></div></button>';
    }).join("");
    box.scrollLeft = 0;
  }

  function openDest(id) {
    var x = D.destinations.filter(function (d) { return d.id === id; })[0];
    var dlg = $("#sheet");
    if (!x || !dlg) return;
    var li = function (a) { return (a || []).map(function (t) { return "<li>" + t + "</li>"; }).join(""); };
    $("#sheet-content").innerHTML =
      '<div class="sheet-hero"><img src="' + x.img + '" alt="' + x.name + '" /><div class="sheet-hero-txt">' +
      '<div class="dc-region">' + x.country + "</div><h3>" + x.name + "</h3><p>" + x.tag + "</p></div></div>" +
      '<div class="sheet-body">' +
      (x.facts ? '<div class="sheet-facts">' + x.facts.map(function (f) { return '<span class="chip">' + f + "</span>"; }).join("") + "</div>" : "") +
      "<div><h5>Dlaczego warto</h5><p>" + x.why + "</p></div>" +
      '<div class="sheet-box sheet-box--insider"><h5>Czego nie ma w przewodnikach</h5><ul>' + li(x.insider) + "</ul></div>" +
      '<div class="sheet-cols">' +
      '<div class="sheet-box sheet-box--kids" data-only="kids"><h5>Z dziećmi 5 i 8 lat</h5><ul>' + li(x.kids) + "</ul></div>" +
      '<div class="sheet-box sheet-box--adults" data-only="adults"><h5>Tylko dorośli</h5><ul>' + li(x.adults) + "</ul></div>" +
      '<div class="sheet-box"><h5>Stolik i rezerwacje</h5><ul>' + li(x.eat) + "</ul></div>" +
      "</div>" +
      (x.skipper ? '<div class="sheet-box"><h5>Okiem skippera</h5><p>' + x.skipper + "</p></div>" : "") +
      "</div>";
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    $(".sheet-scroll", dlg).scrollTop = 0;
  }

  function bindDest() {
    bindSeg("[data-dest-seg]", "data-dest", function (v) { state.dest = v; renderDest(); });
    var box = $("#dest-scroller");
    if (box) box.addEventListener("click", function (e) {
      var c = e.target.closest(".dest-card");
      if (c) openDest(c.getAttribute("data-id"));
    });
    $$("[data-scroll]").forEach(function (b) {
      b.addEventListener("click", function () {
        var s = $("#dest-scroller");
        s.scrollBy({ left: (+b.getAttribute("data-scroll")) * 360, behavior: "smooth" });
      });
    });
    var dlg = $("#sheet");
    if (dlg) {
      $(".sheet-close", dlg).addEventListener("click", function () { dlg.close(); });
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    }
  }

  /* ------------------------------------------------------------------ */
  /* SECRETS + EVENTS                                                     */
  /* ------------------------------------------------------------------ */
  function renderSecrets() {
    var box = $("#secrets");
    if (!box) return;
    syncSeg("data-secret", state.secrets);
    box.innerHTML = D.secrets.filter(function (s) { return state.secrets === "all" || s.region === state.secrets; })
      .map(function (s) {
        return '<article class="secret s--' + s.region + ' reveal is-in"><span class="s-where">' + s.where + "</span><h4>" + s.title + "</h4><p>" + s.text + "</p>" +
          (s.when ? '<span class="s-when">' + s.when + "</span>" : "") + "</article>";
      }).join("");
  }

  function renderReview() {
    var box = $("#review");
    if (!box || !D.review) return;
    box.innerHTML = D.review.map(function (r) {
      return '<article class="review-card"><span class="num">' + r.num + "</span><h4>" + r.title + "</h4><p>" + r.text + '</p><div class="fix">' + r.fix + "</div></article>";
    }).join("");
  }

  function renderEvents() {
    var box = $("#events");
    if (!box) return;
    box.innerHTML = D.events.map(function (e) {
      return '<div class="event"><div class="event-date">' + e.date + "</div><div><h4>" + e.title + "</h4><p>" + e.text + "</p></div></div>";
    }).join("");
  }

  /* ------------------------------------------------------------------ */
  /* BUDGET                                                               */
  /* ------------------------------------------------------------------ */
  function fmt(n) {
    return "€" + (Math.round(n / 100) * 100).toLocaleString("pl-PL");
  }

  function renderCalc() {
    var B = D.budget;
    var c = state.calc;
    if (!c.route) c.route = state.route;
    if (!c.boat) c.boat = "one";
    syncSeg("data-calc-route", c.route);
    syncSeg("data-calc-boat", c.boat);
    syncSeg("data-calc-season", c.season);
    syncSeg("data-calc-flights", c.flights);

    var mode = D.modes[state.mode];
    var r = B.routes[c.route];
    var boat = B.boats[c.boat];
    var nights = r.nights;
    var weeks = nights / 7;
    var seasonK = c.season === "high" ? 1 : B.shoulderFactor;
    var guests = mode.adults + mode.kids;
    var lines = [];
    var total = 0;
    function add(label, v) { lines.push([label, v]); total += v; }

    if (c.boat === "crewed") {
      var base = boat.week * weeks * seasonK * (r.boatK || 1);
      add("Czarter all-inclusive z pełną załogą (" + nights + " nocy)", base);
      add("Dodatki: mariny, alkohole premium, opłaty (~" + Math.round(boat.apa * 100) + "%)", base * boat.apa);
      add("Napiwek dla załogi (~" + Math.round(boat.tip * 100) + "%)", base * boat.tip);
    } else {
      var u = boat.units;
      var charter = boat.week * weeks * seasonK * (r.boatK || 1);
      var eating = guests + mode.crew * u;
      add("Czarter: " + boat.label + " (" + nights + " nocy)", charter);
      add("Skipper" + (u > 1 ? "zy ×" + u : "") + " (" + nights + " dni)", B.skipperDay * nights * u);
      add("Hostessa-kucharka" + (u > 1 ? " ×" + u : "") + " (" + nights + " dni)", B.chefDay * nights * u);
      add("Prowiant, napoje, alkohol (" + eating + " os. z załogą)", B.foodPpDay * (r.foodK || 1) * nights * eating);
      add("Kolacje na lądzie i beach-bary (5×)", B.dinnersPp * (r.foodK || 1) * (mode.adults + mode.kids * 0.5));
      add("Paliwo, woda, mariny, boje", B.fuelMarinaPerNight * nights * u);
      add("Napiwki dla załogi", charter * 0.03 + (B.skipperDay + B.chefDay) * nights * u * 0.15);
      if (r.oneWay) add("Opłata one-way" + (u > 1 ? " ×" + u : ""), r.oneWay * u);
    }
    add("Odprawy, parki morskie, podatki", r.feesPp * guests);
    add("Wycieczki lądowe i atrakcje", r.excursionsPp * guests);
    var fl = B.flights[c.flights];
    add("Loty z Warszawy (" + mode.adults + " dor." + (mode.kids ? " + " + mode.kids + " dz." : "") + ", " + fl.label + ")", fl[c.route] * (mode.adults + mode.kids * B.childFare));
    var h = r.hotel[state.mode];
    add("Hotel / willa (" + h.nights + " " + (h.nights === 1 ? "noc" : "noce") + ", " + mode.rooms + " pokoi)", h.perRoom * h.nights * mode.rooms);
    if (r.transfer) add(r.transfer.label, r.transfer.cost + r.transfer.pp * guests);

    $("#calc-total").textContent = fmt(total);
    var perAdult = total / (mode.adults + mode.kids * 0.6);
    var crewLabel = c.boat === "crewed" ? "pełna załoga" : (boat.units > 1 ? "2 skipperów + 2 hostessy" : "skipper + hostessa");
    $("#calc-pp").innerHTML = "ok. <b>" + fmt(perAdult) + "</b> na osobę dorosłą" + (mode.kids ? " (dziecko = 0,6)" : "") + " · " + guests + " gości + " + crewLabel;
    $("#calc-lines").innerHTML = lines.map(function (l) { return "<li><span>" + l[0] + "</span><b>" + fmt(l[1]) + "</b></li>"; }).join("");
  }

  function bindCalc() {
    bindSeg("[data-calc-route-seg]", "data-calc-route", function (v) { state.calc.route = v; renderCalc(); });
    bindSeg("[data-calc-boat-seg]", "data-calc-boat", function (v) { state.calc.boat = v; renderCalc(); });
    bindSeg("[data-calc-season-seg]", "data-calc-season", function (v) { state.calc.season = v; renderCalc(); });
    bindSeg("[data-calc-flights-seg]", "data-calc-flights", function (v) { state.calc.flights = v; renderCalc(); });
  }

  /* ------------------------------------------------------------------ */
  /* NAV, REVEAL                                                          */
  /* ------------------------------------------------------------------ */
  function bindNav() {
    var burger = $(".nav-burger");
    if (burger) burger.addEventListener("click", function () { document.body.classList.toggle("nav-open"); });
    $$(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("nav-open"); });
    });
    document.addEventListener("click", function (e) {
      var g = e.target.closest("[data-goto-route]");
      if (g) setRoute(g.getAttribute("data-goto-route"));
    });
    if ("IntersectionObserver" in window) {
      var links = $$(".nav-links a");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      $$("section[id]").forEach(function (s) { io.observe(s); });
    }
  }

  function bindReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ------------------------------------------------------------------ */
  /* INIT                                                                 */
  /* ------------------------------------------------------------------ */
  bindSeg("[data-mode-seg]", "data-mode", setMode);
  bindSeg("[data-route-seg]", "data-route", setRoute);
  bindDays();
  bindDest();
  bindSeg("[data-secret-seg]", "data-secret", function (v) { state.secrets = v; renderSecrets(); });
  bindCalc();
  bindNav();

  renderDest();
  renderSecrets();
  renderEvents();
  renderReview();
  setMode(state.mode);
  bindReveal();

  window.addEventListener("load", function () { if (map) map.invalidateSize(); });
})();
