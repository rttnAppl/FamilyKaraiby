/* ==========================================================================
   BIAŁE ŻAGLE NAD TURKUSEM — V2 Narrative & Visual Expedition Engine
   - Chapter I: 24-Hour Sun-Arc & Pelorus Dual-Track "Shadow Itinerary"
   - Chapter II: 6 Route Scenarios + SVG Wave/Sailing-Hours Profile + 6-Axis Radar
   - Chapter III & IV: Multi-Variant Cartographic & Photographic Story Explorers
   - Chapter V: Dynamic SVG 50ft Catamaran Deck Blueprint + Broker Configurator
   ========================================================================== */

(function () {
  "use strict";

  function svgEl(tag, attrs, text) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, attrs[k]);
      });
    }
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* ========================================================================
     CHAPTER I: 24 HOURS ABOARD — SUN-ARC & DUAL-TRACK FAMILY STORY
     ======================================================================== */
  const DAY_MOMENTS = [
    {
      time: "07:30",
      label: "Świt w Lagunie",
      photo: "assets/martinique-sainte-anne.jpg",
      caption: "Poranne kotwicowisko · Woda 28°C · Cisza przed pierwszym podmuchem pasatu",
      title: "Kiedy budzikiem jest światło odbite od turkusowego dna",
      narrative: "Żadnych budzików, pakowania toreb plażowych ani walki o stolik na hotelowym śniadaniu. Wychodzisz boso z klimatyzowanej kabiny prosto do tekowego kokpitu, gdzie w powietrzu miesza się zapach świeżo mielonego espresso, ciepłej francuskiej bagietki i rozkrojonego przed chwilą mango.",
      kids: "Pierwszy skok z opuszczonej platformy rufowej jeszcze przed śniadaniem — w przejrzystej na 25 metrów wodzie dzieci liczą z maską rozgwiazdy i wypatrują żółwia wynurzającego głowę obok rufy.",
      parents: " Dwadzieścia minut absolutnej ciszy z kubkiem kawy na górnym pokładzie flybridge, gdy zatoka dopiero budzi się do życia, a kapitan rozkłada na stole mapę dzisiejszego przelotu."
    },
    {
      time: "10:30",
      label: "Białe Żagle w Pasacie",
      photo: "assets/hero-catamaran.jpg",
      caption: "Pasat 16–20 węzłów · Pełny półwiatr · Stabilny pokład bez przechyłu",
      title: "Silniki milkną — pięćdziesiąt stóp czystej wolności",
      narrative: "W górę idzie grot i genua. Szeroki na osiem metrów katamaran nie kładzie się na burtę jak wąska żaglówka — płynie płasko, cicho i dostojnie, a szklanka z lemoniadą stoi nieruchomo na stole. Kolejna wyspa rośnie powoli na horyzoncie.",
      kids: "Przednie siatki dziobowe stają się najlepszym fotelem na Karaibach: leżąc półtora metra nad szmaragdową pianą, dzieci wypatrują wyskakujących z fali srebrnych ryb latających i stad delfinów.",
      parents: "Książka w cieniu bimini lub wspólne prowadzenie jachtu za kołem sterowym na wysokim flybridge’u z panoramicznym widokiem 360° na archipelag."
    },
    {
      time: "13:30",
      label: "Rafa & Lunch z Grilla",
      photo: "assets/luxury-catamaran-life.jpg",
      caption: "Kotwica na białym piasku · Prywatna zatoka niedostępna od strony lądu",
      title: "Zatoka tylko dla Was i wodny plac zabaw za rufą",
      narrative: "Kotwica osiada na jasnym piasku za barierą koralową, gdzie nie docierają żadne statki wycieczkowe. Hydrauliczna platforma rufowa zjeżdża na poziom wody, tworząc prywatny pomost kąpielowy, a z grilla pachnie już świeży homar i mahi-mahi z limonką.",
      kids: "Wyścigi na deskach SUP do bezludnej plaży, holowanie na kole za pontonem lub podwodne safari ze skuterem SeaBob nad ogrodami koralowców i papugoryb.",
      parents: "Długi, niespieszny lunch boso przy tekowym stole z kieliszkiem schłodzonego różowego wina z Prowansji i świeżą sałatką z awokado — zero rezerwacji, zero pośpiechu."
    },
    {
      time: "17:00",
      label: "Dwa Równoległe Światy",
      photo: "assets/norman-caves.jpg",
      caption: "Koncepcja Pelorus Shadow Itinerary · Różne tempo, wspólne emocje",
      title: "Sekret wielopokoleniowych rejsów: każdy ma swoją przygodę",
      narrative: "Najlepsi organizatorzy wypraw jachtowych wiedzą, że ośmiolatek, nastolatek i rodzic mają po południu zupełnie inną energię. Na katamaranie nikt nie musi iść na kompromis — ta sama zatoka oferuje dwa równoległe scenariusze.",
      kids: "Wyprawa pontonem z wodoodpornymi latarkami do pirackich grot skalnych, lekcja kitesurfingu w płytkiej lagunie albo poszukiwanie skarbów i legwanów na bezludnej wysepce.",
      parents: "Popołudniowa drzemka w hamaku na dziobie, spacer na punkt widokowy nad zatoką, sesja jogi na pustej ławicy piasku lub degustacja lokalnego starzonego rumu w kameralnym beach-barze."
    },
    {
      time: "20:30",
      label: "Podwodne Światła & Gwiazdy",
      photo: "assets/twilight-catamaran.jpg",
      caption: "Niebieska godzina · Podwodne LED-y · Niebo bez zanieczyszczenia światłem",
      title: "Kiedy ocean pod kadłubem zaczyna świecić",
      narrative: "Po zachodzie słońca pod oboma pływakami zapalają się podwodne turkusowe reflektory, które w kilka minut zwabiają pod samą rufę srebrzyste tarpony i ławice ryb. Na stole płoną świece, a dookoła słychać wyłącznie daleki szum rafy.",
      kids: "Leżenie z poduszkami na przednich siatkach dziobowych i szukanie spadających gwiazd oraz Krzyża Południa na atramentowym niebie bez jednego ekranu w dłoni.",
      parents: "Wieczorna rozmowa na ciepłym pokładzie, kiedy dzieci śpią już w swoich cichych kabinach pięć kroków niżej — chwila, dla której naprawdę leci się na drugi koniec świata."
    }
  ];

  function initDayAboard() {
    const bar = document.getElementById("sun-timeline-bar");
    if (!bar) return;

    function selectMoment(idx) {
      const m = DAY_MOMENTS[idx];
      bar.querySelectorAll(".sun-slot-btn").forEach(function (b, i) {
        b.classList.toggle("active", i === idx);
      });
      document.getElementById("day-photo").src = m.photo;
      document.getElementById("day-photo").alt = m.title;
      document.getElementById("day-caption").textContent = m.caption;
      document.getElementById("day-title").textContent = m.title;
      document.getElementById("day-narrative").textContent = m.narrative;
      document.getElementById("day-kids").textContent = m.kids;
      document.getElementById("day-parents").textContent = m.parents;
    }

    DAY_MOMENTS.forEach(function (m, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sun-slot-btn" + (idx === 0 ? " active" : "");
      btn.innerHTML = '<span class="sun-time">' + m.time + '</span><span class="sun-name">' + m.label + '</span>';
      btn.addEventListener("click", function () { selectMoment(idx); });
      bar.appendChild(btn);
    });

    selectMoment(0);
  }

  /* ========================================================================
     CHAPTER II: 6 ROUTE ARCHITECTURES + WAVE/SAIL-HOURS PROFILE + RADAR
     ======================================================================== */
  const SCENARIOS = {
    P1: {
      id: "P1",
      gate: "south",
      chapterTarget: "#akt-poludniowy",
      mapVariant: "P1",
      code: "Scenariusz P1 · Flagowy One-Way",
      metrics: "12 dni · 165 NM · 100% z wiatrem",
      title: "Wielki Zjazd z Pasatem: Martynika → Grenadyny → Grenada",
      sub: "Najpiękniejsza linia żeglugowa Karaibów: płyniesz wyłącznie na południe z pasatem w półwietrze i baksztagu — bez wracania pod falę.",
      verdict: "Wybór nr 1 dla rodzin z dziećmi 8+ i nastolatkami mających 11–14 dni: dwa bardziej morskie przeskoki kanałami (Dzień 2 i 4), po których następuje 6 dni bajecznie krótkich skoków po płytkich rafach pełnych żółwi!",
      // radar: [Gładka woda, Dzika natura, Komfort maluchów 3-7, Emocje nastolatków, Brak tłumów, Korzyść cenowa] (0..10)
      radar: [7.0, 9.8, 7.2, 9.6, 9.4, 8.8],
      days: [
        { d: "D1", lbl: "Sainte-Anne", sailH: 0.6, playH: 6.5, waveM: 0.4 },
        { d: "D2", lbl: "Marigot Bay", sailH: 4.0, playH: 4.5, waveM: 1.9 },
        { d: "D3", lbl: "Pitony", sailH: 1.5, playH: 7.0, waveM: 0.6 },
        { d: "D4", lbl: "Bequia", sailH: 7.0, playH: 2.5, waveM: 2.1 },
        { d: "D5", lbl: "Bequia relaks", sailH: 0.0, playH: 8.5, waveM: 0.3 },
        { d: "D6", lbl: "Mustique", sailH: 1.3, playH: 7.2, waveM: 0.9 },
        { d: "D7", lbl: "Mayreau", sailH: 2.4, playH: 6.2, waveM: 1.0 },
        { d: "D8", lbl: "Tobago Cays", sailH: 0.6, playH: 8.0, waveM: 0.4 },
        { d: "D9", lbl: "Rafa żółwi", sailH: 0.0, playH: 8.5, waveM: 0.3 },
        { d: "D10", lbl: "Union Isl.", sailH: 0.9, playH: 7.5, waveM: 0.6 },
        { d: "D11", lbl: "Carriacou", sailH: 1.5, playH: 7.0, waveM: 0.9 },
        { d: "D12", lbl: "Grenada", sailH: 4.8, playH: 4.0, waveM: 1.4 }
      ]
    },
    P2: {
      id: "P2",
      gate: "south",
      chapterTarget: "#akt-poludniowy",
      mapVariant: "P2",
      code: "Scenariusz P2 · Pętla z Martyniki",
      metrics: "12–14 dni · 265 NM · 1 bilet Air France",
      title: "Pętla Francusko-Koralowa: Martynika ↔ Pitony ↔ Tobago Cays ↔ Martynika",
      sub: "Start i powrót w Le Marin (brak dopłaty One-Way €1 200 i jeden prosty bilet powrotny z Paryża), ale powrót na północ wymaga żeglugi ostrym półwiatrem pod falę.",
      verdict: "Wykres wyraźnie pokazuje kompromis pętli: w dniach 9–11 katamaran wraca na północ przez kanały pod pasat (fala 2,2–2,4 m, po 5–6 h żeglugi). Dobra opcja dla zaprawionej żeglarsko rodziny, męcząca dla małych dzieci.",
      radar: [5.5, 9.2, 5.4, 8.8, 9.0, 9.5],
      days: [
        { d: "D1", lbl: "Sainte-Anne", sailH: 0.6, playH: 6.5, waveM: 0.4 },
        { d: "D2", lbl: "St. Lucia", sailH: 4.0, playH: 4.5, waveM: 1.9 },
        { d: "D3", lbl: "Bequia", sailH: 7.0, playH: 2.5, waveM: 2.1 },
        { d: "D4", lbl: "Mustique", sailH: 1.3, playH: 7.2, waveM: 0.9 },
        { d: "D5", lbl: "Mayreau", sailH: 2.4, playH: 6.2, waveM: 1.0 },
        { d: "D6", lbl: "Tobago Cays", sailH: 0.6, playH: 8.0, waveM: 0.4 },
        { d: "D7", lbl: "Rafa żółwi", sailH: 0.0, playH: 8.5, waveM: 0.3 },
        { d: "D8", lbl: "Bequia (N)", sailH: 4.2, playH: 4.5, waveM: 1.6 },
        { d: "D9", lbl: "Cumberland", sailH: 3.5, playH: 5.0, waveM: 1.5 },
        { d: "D10", lbl: "Pitony (N)", sailH: 5.8, playH: 3.0, waveM: 2.4 },
        { d: "D11", lbl: "Rodney Bay", sailH: 2.2, playH: 6.0, waveM: 0.8 },
        { d: "D12", lbl: "Le Marin", sailH: 4.8, playH: 3.8, waveM: 2.3 }
      ]
    },
    P3: {
      id: "P3",
      gate: "south",
      chapterTarget: "#akt-poludniowy",
      mapVariant: "P3",
      code: "Scenariusz P3 · Kompakt Południa",
      metrics: "8 dni · 85 NM · Bez długich kanałów",
      title: "Esencja Grenadyn i Grenady: Bequia / St. Vincent → Tobago Cays → Grenada",
      sub: "Idealne rozwiązanie, gdy masz tylko 7–9 dni, a chcesz dzikich żółwi Tobago Cays i Podwodnego Parku Rzeźb bez 7-godzinnego przelotu z północy!",
      verdict: "Omijając kanały Martyniki i St. Lucii, redukujesz maksymalny przelot do łagodnych 1–3,5 h dziennie! Wymaga jedynie dolotu regionalnego przez Londyn (BA) lub Barbados.",
      radar: [8.0, 9.6, 8.3, 9.2, 9.5, 8.2],
      days: [
        { d: "D1", lbl: "Bequia", sailH: 1.2, playH: 6.8, waveM: 0.8 },
        { d: "D2", lbl: "Mustique", sailH: 1.3, playH: 7.2, waveM: 0.9 },
        { d: "D3", lbl: "Mayreau", sailH: 2.4, playH: 6.2, waveM: 1.0 },
        { d: "D4", lbl: "Tobago Cays", sailH: 0.6, playH: 8.0, waveM: 0.4 },
        { d: "D5", lbl: "Rafa żółwi", sailH: 0.0, playH: 8.5, waveM: 0.3 },
        { d: "D6", lbl: "Union & Happy", sailH: 0.9, playH: 7.5, waveM: 0.6 },
        { d: "D7", lbl: "Sandy Isl.", sailH: 1.5, playH: 7.0, waveM: 0.9 },
        { d: "D8", lbl: "Grenada", sailH: 4.5, playH: 4.2, waveM: 1.3 }
      ]
    },
    N1: {
      id: "N1",
      gate: "north",
      chapterTarget: "#akt-polnocny",
      mapVariant: "N1",
      code: "Scenariusz N1 · Złoty Standard Rodzinny",
      metrics: "8–10 dni · 70 NM · Fala 0,3–0,8 m",
      title: "Smart-Hub St. Martin + 45 min Winair → Pętla BVI w Kanale Drake’a",
      sub: "Lądujesz KLM/Air France na St. Martin, po aklimatyzacji lecisz 45 min na Tortolę i żeglujesz wyłącznie po osłoniętym jak jezioro wnętrzu BVI — zero odpraw celnych!",
      verdict: "Spójrz na wykres falowania: niemal płaska linia (0,3–0,7 m) i zaledwie 1 do 2,2 godziny pod żaglami dziennie! Bezapelacyjny numer 1 na świecie dla rodzin z młodszymi dziećmi (3–9 lat) i gwarancja braku choroby morskiej.",
      radar: [9.8, 8.6, 10.0, 8.9, 6.0, 6.6],
      days: [
        { d: "D1", lbl: "St. Martin ląd", sailH: 0.0, playH: 7.5, waveM: 0.2 },
        { d: "D2", lbl: "Norman Isl.", sailH: 1.2, playH: 7.2, waveM: 0.4 },
        { d: "D3", lbl: "Cooper & Rhone", sailH: 1.0, playH: 7.5, waveM: 0.4 },
        { d: "D4", lbl: "The Baths", sailH: 1.5, playH: 7.0, waveM: 0.5 },
        { d: "D5", lbl: "North Sound", sailH: 0.8, playH: 7.8, waveM: 0.3 },
        { d: "D6", lbl: "Anegada", sailH: 2.2, playH: 6.5, waveM: 1.1 },
        { d: "D7", lbl: "Scrub & Guana", sailH: 2.3, playH: 6.3, waveM: 0.9 },
        { d: "D8", lbl: "Sandy Spit & JVD", sailH: 1.8, playH: 6.8, waveM: 0.5 },
        { d: "D9", lbl: "Peter & Tortola", sailH: 1.4, playH: 6.5, waveM: 0.4 }
      ]
    },
    N2: {
      id: "N2",
      gate: "north",
      chapterTarget: "#akt-polnocny",
      mapVariant: "N2",
      code: "Scenariusz N2 · Ekspedycja Pełnomorska",
      metrics: "12–14 dni · 175 NM · Anegada Passage",
      title: "Katamaranem ze St. Martin → St. Barths → Anguilla → 80 NM Oceanu → BVI",
      sub: "Wielka wyprawa One-Way łącząca francuskie St. Barths i białe plaże Anguilli z 12-godzinnym zjazdem baksztagiem przez Anegada Passage prosto do lagun BVI.",
      verdict: "W Dniu 4 wyraźny skok wykresu: 12 godzin na otwartym Atlantyku (82 NM, fala 2,4 m), po czym wchodzisz w gładkie jak lustro wody BVI. Tylko jako rejs One-Way z zawodową załogą (uwaga na podatek BVI $16/os./dzień dla jachtów z SXM).",
      radar: [7.2, 8.9, 6.5, 9.5, 7.4, 5.2],
      days: [
        { d: "D1", lbl: "Marigot / Tintamarre", sailH: 1.5, playH: 6.8, waveM: 0.8 },
        { d: "D2", lbl: "St. Barths", sailH: 2.3, playH: 6.2, waveM: 1.5 },
        { d: "D3", lbl: "Anguilla", sailH: 2.8, playH: 5.8, waveM: 1.2 },
        { d: "D4", lbl: "Anegada Passage!", sailH: 12.0, playH: 1.5, waveM: 2.5 },
        { d: "D5", lbl: "North Sound", sailH: 0.5, playH: 8.0, waveM: 0.3 },
        { d: "D6", lbl: "The Baths", sailH: 1.0, playH: 7.5, waveM: 0.5 },
        { d: "D7", lbl: "Anegada atol", sailH: 2.2, playH: 6.5, waveM: 1.1 },
        { d: "D8", lbl: "Cooper Isl.", sailH: 2.5, playH: 6.2, waveM: 0.8 },
        { d: "D9", lbl: "Norman Caves", sailH: 1.0, playH: 7.5, waveM: 0.4 },
        { d: "D10", lbl: "Jost Van Dyke", sailH: 1.6, playH: 7.0, waveM: 0.5 },
        { d: "D11", lbl: "Tortola", sailH: 1.4, playH: 6.5, waveM: 0.4 }
      ]
    },
    N3: {
      id: "N3",
      gate: "north",
      chapterTarget: "#akt-polnocny",
      mapVariant: "N3",
      code: "Scenariusz N3 · Riwiera prosto z SXM",
      metrics: "7–8 dni · 65 NM · Zero przesiadek",
      title: "Trójkąt Trzech Kultur: St. Martin ↔ Tintamarre ↔ Anguilla ↔ St. Barths",
      sub: "Alternatywa na 7 dni, gdy lądujesz na St. Martin i chcesz wejść na katamaran 20 minut z lotniska — bez awionetki na Tortolę i bez 80-milowego Anegada Passage.",
      verdict: "Krótkie, 1,5–2,5-godzinne przeloty między francuską gastronomią Grand Case i St. Barths a śnieżnobiałymi plażami Anguilli. Nieco większa fala w kanałach (1,0–1,5 m) niż wewnątrz BVI, ale najprostszy dojazd z Europy.",
      radar: [8.0, 7.8, 8.4, 8.3, 7.6, 7.2],
      days: [
        { d: "D1", lbl: "Anse Marcel", sailH: 0.8, playH: 6.8, waveM: 0.5 },
        { d: "D2", lbl: "Tintamarre", sailH: 1.0, playH: 7.5, waveM: 0.8 },
        { d: "D3", lbl: "Anguilla Road Bay", sailH: 1.8, playH: 6.8, waveM: 1.1 },
        { d: "D4", lbl: "Prickly Pear Cays", sailH: 1.2, playH: 7.3, waveM: 0.9 },
        { d: "D5", lbl: "Colombier St.Barths", sailH: 2.8, playH: 5.8, waveM: 1.5 },
        { d: "D6", lbl: "Gustavia szyk", sailH: 0.6, playH: 8.0, waveM: 0.5 },
        { d: "D7", lbl: "Grand Case SXM", sailH: 2.4, playH: 6.2, waveM: 1.3 }
      ]
    }
  };

  let activeScenarioId = "P1";
  let compareSouthId = "P1";
  let compareNorthId = "N1";

  function renderWaveProfile(sc) {
    const svg = document.getElementById("wave-profile-svg");
    if (!svg) return;
    svg.innerHTML = "";

    const W = 680, H = 260;
    const padL = 44, padR = 24, padT = 28, padB = 54;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const days = sc.days;
    const stepX = plotW / days.length;

    // Horizontal guide lines (Hours: 0h, 4h, 8h, 12h & Wave meters: 0m, 1m, 2m, 3m)
    [0, 0.33, 0.66, 1.0].forEach(function (frac, idx) {
      const y = padT + plotH * (1 - frac);
      svg.appendChild(svgEl("line", {
        x1: padL, y1: y, x2: W - padR, y2: y,
        stroke: "rgba(255,255,255,0.09)", "stroke-dasharray": "3 4"
      }));
      const hLbl = (idx * 4) + "h";
      svg.appendChild(svgEl("text", {
        x: padL - 8, y: y + 3, "text-anchor": "end",
        fill: "rgba(255,255,255,0.48)", "font-size": "9.5", "font-family": "JetBrains Mono, monospace"
      }, hLbl));
    });

    // Stacked bars: Lagoon Play Hours (soft turquoise) & Sailing Hours (warm brass)
    const barW = Math.min(28, stepX * 0.56);
    const wavePts = [];

    days.forEach(function (item, i) {
      const cx = padL + stepX * i + stepX / 2;
      const sailPx = Math.min(plotH, (item.sailH / 12) * plotH);
      const playPx = Math.min(plotH - sailPx, (item.playH / 12) * plotH);

      // Lagoon / Beach / Reef play bar
      svg.appendChild(svgEl("rect", {
        x: cx - barW / 2,
        y: padT + plotH - sailPx - playPx,
        width: barW,
        height: Math.max(0, playPx),
        rx: 4,
        fill: sc.gate === "south" ? "rgba(45, 212, 191, 0.24)" : "rgba(56, 189, 248, 0.26)"
      }));

      // Active Sailing hours bar at bottom
      if (sailPx > 1) {
        svg.appendChild(svgEl("rect", {
          x: cx - barW / 2,
          y: padT + plotH - sailPx,
          width: barW,
          height: sailPx,
          rx: 4,
          fill: "#f2cd88"
        }));
      }

      // Day & Island X-axis labels
      svg.appendChild(svgEl("text", {
        x: cx, y: padT + plotH + 16,
        "text-anchor": "middle",
        fill: "#ffffff", "font-size": "9.5", "font-weight": "700",
        "font-family": "JetBrains Mono, monospace"
      }, item.d));

      svg.appendChild(svgEl("text", {
        x: cx, y: padT + plotH + 30,
        "text-anchor": "middle",
        fill: "rgba(255,255,255,0.66)", "font-size": "8.4",
        "font-family": "Plus Jakarta Sans, sans-serif",
        transform: "rotate(-18 " + cx + " " + (padT + plotH + 30) + ")"
      }, item.lbl));

      // Wave height point (0..3.0 m mapped across plotH)
      const wy = padT + plotH * (1 - Math.min(1, item.waveM / 3.0));
      wavePts.push([cx, wy, item.waveM, item.sailH]);
    });

    // Smooth wave height curve
    let pathD = "M" + wavePts[0][0] + "," + wavePts[0][1];
    for (let i = 1; i < wavePts.length; i++) {
      const p0 = wavePts[i - 1], p1 = wavePts[i];
      const midX = (p0[0] + p1[0]) / 2;
      pathD += " C" + midX + "," + p0[1] + " " + midX + "," + p1[1] + " " + p1[0] + "," + p1[1];
    }

    const strokeColor = sc.gate === "south" ? "#2dd4bf" : "#38bdf8";
    svg.appendChild(svgEl("path", {
      d: pathD,
      fill: "none",
      stroke: strokeColor,
      "stroke-width": "2.8"
    }));

    wavePts.forEach(function (wp) {
      svg.appendChild(svgEl("circle", {
        cx: wp[0], cy: wp[1], r: 4,
        fill: "#04111d", stroke: strokeColor, "stroke-width": "2.2"
      }));
      svg.appendChild(svgEl("text", {
        x: wp[0], y: wp[1] - 8,
        "text-anchor": "middle",
        fill: strokeColor,
        "font-size": "8.5",
        "font-family": "JetBrains Mono, monospace",
        "font-weight": "700"
      }, wp[2].toFixed(1) + "m"));
    });

    // Inline legend top-right
    svg.appendChild(svgEl("rect", { x: W - 365, y: 6, width: 10, height: 10, rx: 2, fill: "#f2cd88" }));
    svg.appendChild(svgEl("text", { x: W - 350, y: 15, fill: "rgba(255,255,255,0.8)", "font-size": "9.5" }, "Godziny pod żaglami"));
    svg.appendChild(svgEl("rect", { x: W - 235, y: 6, width: 10, height: 10, rx: 2, fill: "rgba(56,189,248,0.38)" }));
    svg.appendChild(svgEl("text", { x: W - 220, y: 15, fill: "rgba(255,255,255,0.8)", "font-size": "9.5" }, "Czas w zatoce"));
    svg.appendChild(svgEl("circle", { cx: W - 122, cy: 11, r: 4, fill: strokeColor }));
    svg.appendChild(svgEl("text", { x: W - 113, y: 15, fill: strokeColor, "font-size": "9.5", "font-weight": "700" }, "Fala (m)"));
  }

  function renderRadarChart(southSc, northSc) {
    const svg = document.getElementById("radar-svg");
    if (!svg) return;
    svg.innerHTML = "";

    const cx = 160, cy = 150, maxR = 98;
    const labels = [
      "Gładka woda",
      "Dzika natura",
      "Maluchy 3–8",
      "Nastolatki",
      "Brak tłumów",
      "Korzyść ceny"
    ];

    // Concentric hexagon rings
    [0.33, 0.66, 1.0].forEach(function (ring) {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
        pts.push((cx + Math.cos(ang) * maxR * ring).toFixed(1) + "," + (cy + Math.sin(ang) * maxR * ring).toFixed(1));
      }
      svg.appendChild(svgEl("polygon", {
        points: pts.join(" "),
        fill: "none",
        stroke: "rgba(255,255,255,0.13)",
        "stroke-width": "1"
      }));
    });

    // Spokes & labels
    labels.forEach(function (lbl, i) {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
      const x2 = cx + Math.cos(ang) * maxR;
      const y2 = cy + Math.sin(ang) * maxR;
      svg.appendChild(svgEl("line", { x1: cx, y1: cy, x2: x2, y2: y2, stroke: "rgba(255,255,255,0.12)" }));

      const lx = cx + Math.cos(ang) * (maxR + 24);
      const ly = cy + Math.sin(ang) * (maxR + 20);
      svg.appendChild(svgEl("text", {
        x: lx, y: ly + 3,
        "text-anchor": "middle",
        fill: "rgba(255,255,255,0.82)",
        "font-size": "9.5",
        "font-family": "Plus Jakarta Sans, sans-serif",
        "font-weight": "600"
      }, lbl));
    });

    function drawPoly(vals, fill, stroke) {
      const pts = vals.map(function (v, i) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
        const r = (v / 10) * maxR;
        return (cx + Math.cos(ang) * r).toFixed(1) + "," + (cy + Math.sin(ang) * r).toFixed(1);
      }).join(" ");
      svg.appendChild(svgEl("polygon", {
        points: pts,
        fill: fill,
        stroke: stroke,
        "stroke-width": "2.2"
      }));
    }

    drawPoly(southSc.radar, "rgba(45, 212, 191, 0.24)", "#2dd4bf");
    drawPoly(northSc.radar, "rgba(56, 189, 248, 0.24)", "#38bdf8");

    document.getElementById("radar-lbl-s").textContent = "● Południe (" + southSc.id + ")";
    document.getElementById("radar-lbl-n").textContent = "● Północ (" + northSc.id + ")";
  }

  function selectScenario(id) {
    activeScenarioId = id;
    const sc = SCENARIOS[id];
    if (sc.gate === "south") compareSouthId = id;
    else compareNorthId = id;

    document.querySelectorAll("[data-scenario]").forEach(function (btn) {
      const bid = btn.getAttribute("data-scenario");
      const bsc = SCENARIOS[bid];
      btn.classList.remove("active-south", "active-north");
      if (bid === activeScenarioId) {
        btn.classList.add(bsc.gate === "south" ? "active-south" : "active-north");
      }
    });

    document.getElementById("profile-title").textContent = sc.title;
    document.getElementById("profile-sub").textContent = sc.code + " · " + sc.metrics + " — słupki pokazują dzienny balans żeglugi i relaksu, a krzywa wysokość fali";
    document.getElementById("profile-verdict").innerHTML =
      "<strong>Werdykt Architekta Rejsu:</strong> " + sc.verdict +
      ' <a href="' + sc.chapterTarget + '" data-jump-variant="' + sc.mapVariant + '" style="color:#f2cd88; text-decoration:underline; margin-left:6px; font-weight:700;">Otwórz ten wariant na dużej mapie ↓</a>';

    renderWaveProfile(sc);
    renderRadarChart(SCENARIOS[compareSouthId], SCENARIOS[compareNorthId]);

    const jumpLink = document.querySelector("[data-jump-variant]");
    if (jumpLink) {
      jumpLink.addEventListener("click", function () {
        if (sc.gate === "south") setSouthVariant(sc.mapVariant);
        else setNorthVariant(sc.mapVariant);
      });
    }
  }

  function initScenariosVisualizer() {
    document.querySelectorAll("[data-scenario]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectScenario(btn.getAttribute("data-scenario"));
      });
    });
    selectScenario("P1");
  }

  /* ========================================================================
     CARTOGRAPHY PROJECTION & PIN SEPARATION ENGINE
     ======================================================================== */
  function createProjector(bounds, width, height, pad) {
    const midLatRad = ((bounds.minLat + bounds.maxLat) / 2) * (Math.PI / 180);
    const cosLat = Math.cos(midLatRad);
    const lonSpanScaled = (bounds.maxLon - bounds.minLon) * cosLat;
    const latSpan = bounds.maxLat - bounds.minLat;

    const scale = Math.min((width - pad * 2) / lonSpanScaled, (height - pad * 2) / latSpan);
    const offsetX = (width - lonSpanScaled * scale) / 2;
    const offsetY = (height - latSpan * scale) / 2;

    return function (lon, lat) {
      return [
        Math.round((offsetX + (lon - bounds.minLon) * cosLat * scale) * 10) / 10,
        Math.round((offsetY + (bounds.maxLat - lat) * scale) * 10) / 10
      ];
    };
  }

  function separatePins(anchors, minDist) {
    const pts = anchors.map(function (p) { return [p[0], p[1]]; });
    for (let iter = 0; iter < 45; iter++) {
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          let dx = pts[j][0] - pts[i][0];
          let dy = pts[j][1] - pts[i][1];
          let d = Math.hypot(dx, dy);
          if (d < minDist) {
            if (d < 0.1) { dx = 1; dy = 0.6; d = Math.hypot(dx, dy); }
            const push = (minDist - d) / 2;
            pts[i][0] -= (dx / d) * push;
            pts[i][1] -= (dy / d) * push;
            pts[j][0] += (dx / d) * push;
            pts[j][1] += (dy / d) * push;
          }
        }
      }
    }
    return pts;
  }

  function drawCompass(svg, cx, cy) {
    const g = svgEl("g", { transform: "translate(" + cx + "," + cy + ")", opacity: "0.8" });
    g.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 23, fill: "rgba(4,17,29,0.6)", stroke: "rgba(242,205,136,0.42)" }));
    g.appendChild(svgEl("polygon", { points: "0,-19 4,-4 0,-7 -4,-4", fill: "#f2cd88" }));
    g.appendChild(svgEl("polygon", { points: "0,19 3,4 0,7 -3,4", fill: "rgba(255,255,255,0.4)" }));
    g.appendChild(svgEl("text", { x: 0, y: -26, "text-anchor": "middle", fill: "#f2cd88", "font-size": "9.5", "font-family": "JetBrains Mono, monospace", "font-weight": "700" }, "N"));
    svg.appendChild(g);
  }

  /* ========================================================================
     CHAPTER III: SOUTHERN EXPEDITION (Martinique -> Grenadines -> Grenada)
     ======================================================================== */
  const SOUTH_ISLANDS = [
    { name: "MARTYNIKA", lp: [-60.74, 14.62], pts: [[-61.22,14.84],[-61.02,14.87],[-60.90,14.76],[-60.82,14.60],[-60.84,14.43],[-60.91,14.44],[-61.08,14.53],[-61.09,14.62],[-61.22,14.84]] },
    { name: "ST. LUCIA", lp: [-60.79, 13.92], pts: [[-60.92,14.11],[-60.88,13.98],[-60.89,13.75],[-60.95,13.71],[-61.07,13.79],[-61.07,13.89],[-61.01,14.03],[-60.92,14.11]] },
    { name: "ST. VINCENT", lp: [-61.02, 13.26], pts: [[-61.17,13.38],[-61.12,13.28],[-61.14,13.14],[-61.23,13.16],[-61.27,13.27],[-61.21,13.36],[-61.17,13.38]] },
    { name: "Bequia", lp: [-61.07, 13.01], pts: [[-61.21,13.04],[-61.18,13.01],[-61.25,12.98],[-61.27,13.01],[-61.21,13.04]] },
    { name: "Mustique", lp: [-61.04, 12.88], pts: [[-61.17,12.90],[-61.16,12.86],[-61.19,12.86],[-61.19,12.90],[-61.17,12.90]] },
    { name: "Canouan", lp: [-61.18, 12.73], pts: [[-61.32,12.74],[-61.31,12.70],[-61.35,12.70],[-61.34,12.74],[-61.32,12.74]] },
    { name: "Mayreau & Tobago Cays", lp: [-61.11, 12.63], pts: [[-61.38,12.66],[-61.37,12.63],[-61.40,12.63],[-61.39,12.66],[-61.38,12.66]] },
    { name: "Union Isl.", lp: [-61.58, 12.60], pts: [[-61.41,12.61],[-61.41,12.58],[-61.46,12.59],[-61.45,12.62],[-61.41,12.61]] },
    { name: "Carriacou", lp: [-61.31, 12.47], pts: [[-61.42,12.51],[-61.43,12.45],[-61.50,12.44],[-61.48,12.49],[-61.42,12.51]] },
    { name: "GRENADA", lp: [-61.51, 12.11], pts: [[-61.60,12.23],[-61.59,12.10],[-61.68,12.01],[-61.80,11.99],[-61.75,12.09],[-61.71,12.19],[-61.60,12.23]] }
  ];

  const SOUTH_STOPS = [
    {
      id: 1,
      day: "Rozdział 1 · Martynika",
      name: "Le Marin & Płycizna Sainte-Anne",
      photo: "assets/martinique-sainte-anne.jpg",
      lat: 14.45, lon: -60.88,
      nm: "3,5 NM", time: "35 min", sea: "Gładka zatoka · 0,3 m",
      story: "Francuski prolog wyprawy: z hipermarketu Carrefour w Le Marin na pokład trafiają świeże bagietki, sery AOC i wina w europejskich cenach, a już pół godziny później kotwica opada na turkusową mieliznę pod Sainte-Anne.",
      kids: "Pierwsze popołudnie w wodzie 28°C na trzymetrowej piaszczystej płyciźnie i świeże francuskie wypieki.",
      parents: "Spokojna aklimatyzacja po locie z Paryża w strefie Euro i europejskiego roamingu — zero stresu pierwszego dnia.",
      skipper: "Zrób tu pełną aprowizację bazową w EUR; na małych wyspach Grenadyn dokupujesz już tylko świeże owoce, ryby i homary."
    },
    {
      id: 2,
      day: "Rozdział 2 · Północna St. Lucia",
      name: "Przesmyk Oceaniczny & Fiord Marigot Bay",
      photo: "assets/hero-catamaran.jpg",
      lat: 13.97, lon: -61.03,
      nm: "27 NM", time: "4,0 h", sea: "Półwiatr 20 w. · Fala 1,8 m",
      story: "Pierwszy prawdziwy oddech oceanu: trzy i pół godziny żwawej żeglugi pełnym półwiatrem przez St. Lucia Channel, zakończone wpłynięciem w wąską szyję Marigot Bay — cichego, szmaragdowego fiordu ukrytego wśród namorzynów.",
      kids: "Liczenie ryb latających nad grzywami fal z przewiewnego flybridge’u, a po południu wyścig na SUP-ach pod palmami Marigot.",
      parents: "Kawa w kameralnej przystani Capella Marina otoczonej tropikalnym lasem jak z planu starego filmu przygodowego.",
      skipper: "Podnieś żółtą flagę Q i zgłoś wejście wcześniej w systemie SailClear — odprawa w Marigot Bay lub Rodney Bay trwa ok. 30 minut."
    },
    {
      id: 3,
      day: "Rozdział 3 · Soufrière, St. Lucia",
      name: "Pod Ścianą Bliźniaczych Wulkanów Pitons",
      photo: "assets/st-lucia-pitons.jpg",
      lat: 13.85, lon: -61.06,
      nm: "11 NM", time: "1,5 h", sea: "Cień wyspy · Fala 0,5 m",
      story: "Krótki poranny rejs w cieniu dżungli odsłania najbardziej monumentalny krajobraz Karaibów: niemal ośmiusetmetrowe wulkaniczne stożki Gros Piton i Petit Piton wyrastające pionowo z granatowej głębiny.",
      kids: "Wizyta w dymiącym kraterze Sulphur Springs z bulgoczącym błotem, kąpiel mineralna i zjazd tyrolką w koronach lasu deszczowego!",
      parents: "Zachód słońca w kokpicie dokładnie na osi między dwoma Pitonami — widok wpisany na listę dziedzictwa UNESCO.",
      skipper: "Obowiązkowe boje parku morskiego SMMA (zakaz rzucania kotwicy). Przed snem podnieś i zapnij ponton kłódką na dawitach."
    },
    {
      id: 4,
      day: "Rozdział 4 · St. Vincent & Bequia",
      name: "Dziki Brzeg Cumberland Bay & Żeglarska Bequia",
      photo: "assets/st-vincent-cumberland.jpg",
      lat: 13.01, lon: -61.24,
      nm: "48 NM", time: "7,0 h", sea: "Półwiatr + cień St. Vincent",
      story: "Najdłuższy żeglarski dzień wyprawy (start o świcie) wzdłuż dzikich, zielonych klifów St. Vincent prosto do historycznej wyspy żeglarzy i szkutników — Bequii, gdzie drugi dzień przeznaczamy w całości na leniwy odpoczynek na plaży.",
      kids: "Wypatrywanie stad delfinów długoszczękich i grindwali pod brzegiem St. Vincent oraz wizyta w sanktuarium małych żółwi Old Hegg!",
      parents: "Spacer drewnianą, kwiecistą promenadą Port Elizabeth i popołudnie pod migdałowcami na jedwabistej Princess Margaret Beach.",
      skipper: "Jedna odprawa celna w Port Elizabeth otwiera dla katamaranu cały archipelag St. Vincent i Grenadyn aż po Union Island."
    },
    {
      id: 5,
      day: "Rozdział 5 · Mustique",
      name: "Królewska Laguna Britannia Bay, Mustique",
      photo: "assets/mustique-basils-bar.jpg",
      lat: 12.88, lon: -61.19,
      nm: "8,5 NM", time: "1,2 h", sea: "Łagodny baksztag · 0,9 m",
      story: "Po wielkim przelocie wchodzimy w rytm krótkich, godzinnych skoków! Prywatna wyspa Mustique łączy dzikie, białe plaże z dyskretną elegancją dawnych karaibskich posiadłości brytyjskiej arystokracji i gwiazd muzyki.",
      kids: "Objazd całej wyspy otwartym wózkiem golfowym („mulem”), spotkanie z żółwiami lądowymi i zabawa w przyboju na Macaroni Beach.",
      parents: "Popołudniowy koktajl na drewnianym pomoście legendarnego Basil’s Bar zawieszonym nad turkusową wodą.",
      skipper: "Łap oficjalną boję Mustique Moorings (opłata ok. EC$200 obejmuje aż do 3 nocy postoju!). Omiń dobrze oznaczoną skałę Montezuma Shoal."
    },
    {
      id: 6,
      day: "Rozdział 6 · Mayreau",
      name: "Półksiężyc Dwóch Mórz — Salt Whistle Bay",
      photo: "assets/martinique-sainte-anne.jpg",
      lat: 12.65, lon: -61.39,
      nm: "18 NM", time: "2,4 h", sea: "Pełny baksztag · 1,0 m",
      story: "Zatoka jak z dziecięcego rysunku: wąska na pięćdziesiąt metrów piaszczysta mierzeja porośnięta palmami oddziela idealnie płaską, płytką zatokę kotwiczną od grzmiących po drugiej stronie fal otwartego Atlantyku.",
      kids: "Bezpieczny, płytki basen naturalny do pływania na deskach SUP i piętnastominutowe wejście na wzgórze po panoramę raf Tobago Cays.",
      parents: "Kolacja przy świecach w kolorowym, odbudowanym po 2024 roku drewnianym beach-barze ukrytym w palmowym gaju.",
      skipper: "Kamienny falochron na północnym krańcu zatoki został odbudowany w sezonie 2025/2026. Rzucaj kotwicę wyłącznie na jasnym piasku (3 m)."
    },
    {
      id: 7,
      day: "Rozdział 7 · Tobago Cays (2 Dni)",
      name: "Korona Karaibów: Rafa Horseshoe Reef & Żółwie",
      photo: "assets/grenadines-tobago-cays.jpg",
      lat: 12.63, lon: -61.35,
      nm: "3,5 NM", time: "35 min", sea: "Szklana laguna · 0,3 m",
      story: "Pięć całkowicie bezludnych wysepek zamkniętych od strony oceanu czteromilową podkowiastą barierą koralową Horseshoe Reef. Zostajemy tu na pełne dwa dni pośród najbardziej nierzeczywistego turkusu na półkuli zachodniej.",
      kids: "Snorkeling w wodzie po pas przy wysepce Baradal ramię w ramię z dziesiątkami dzikich zielonych żółwi i płaszczek oraz tropienie legwanów!",
      parents: "Tradycyjne wieczorne Lobster Beach BBQ na bezludnej plaży Petit Bateau — świeże homary z rusztu pod rozgwieżdżonym niebem.",
      skipper: "Wchodź przy wysokim słońcu dla doskonałej czytelności koralowców. Opłata parkowa TCMP: EC$15/os. + EC$60/jacht za dobę."
    },
    {
      id: 8,
      day: "Rozdział 8 · Union & Carriacou",
      name: "Muszlowa Happy Island & Koralowa Sandy Island",
      photo: "assets/anguilla-channel.jpg",
      lat: 12.48, lon: -61.48,
      nm: "15 NM (2 skoki)", time: "2,2 h", sea: "Półwiatr za rafami · 0,8 m",
      story: "Po drodze z Union Island na Carriacou odwiedzamy maleńką wysepkę Happy Island usypaną ręcznie z tysięcy muszli skrzydelnika pośrodku laguny kitesurferów, a po przekroczeniu granicy Grenady stajemy przy śnieżnobiałej ławicy Sandy Island.",
      kids: "Lekcja kitesurfingu dla nastolatków w płytkiej lagunie Union oraz pływanie wokół bezludnej piaszczystej wysepki Sandy Island.",
      parents: "Spokojny wieczór w dzikiej, amfiteatralnej zatoce Chatham Bay lub obserwacja tradycyjnych szkutników budujących drewniane żaglowce na Carriacou.",
      skipper: "Odprawa wyjściowa z SVG w Clifton (Union Isl.) i odprawa wejściowa do państwa Grenada w sąsiedniej zatoce Tyrrel Bay na Carriacou."
    },
    {
      id: 9,
      day: "Rozdział 9 · Grenada (Finał)",
      name: "Podwodny Park Rzeźb Molinière & Wyspa Przypraw",
      photo: "assets/grenada-sculptures.jpg",
      lat: 12.05, lon: -61.75,
      nm: "35 NM", time: "4,8 h", sea: "Baksztag wzdłuż gór · 1,3 m",
      story: "Ostatni, szybki zjazd z wiatrem wzdłuż pachnących gałką muszkatołową stoków Grenady. Zanim zacumujemy w luksusowej Port Louis Marina w St. George’s, stajemy na boi w zatoce Molinière nad słynną podwodną galerią rzeźb.",
      kids: "Snorkeling z powierzchni nad podwodnym kręgiem kamiennych postaci na głębokości 4 m, a na lądzie organiczna fabryka czekolady i małpki Mona!",
      parents: "Pożegnalna kolacja w kolonialnym porcie St. George’s i degustacja rzemieślniczego rumu oraz przypraw przed powrotnym lotem do Europy.",
      skipper: "Mijając północ Grenady, trzymaj się poza 1,5-kilometrową strefą wyłączenia podmorskiego wulkanu Kick 'em Jenny oznaczoną na mapie."
    }
  ];

  let southVariant = "P1"; // P1 (One-Way), P2 (Round-Trip Loop), P3 (Southern Compact Zoom)
  let southIdx = 6;        // Default spotlight: Tobago Cays!

  function renderSouthMap() {
    const svg = document.getElementById("svg-south");
    if (!svg) return;
    svg.innerHTML = "";

    const W = 640, H = 580;
    const isCompact = southVariant === "P3";
    const bounds = isCompact
      ? { minLat: 11.94, maxLat: 13.12, minLon: -61.90, maxLon: -61.00 }
      : { minLat: 11.88, maxLat: 14.92, minLon: -62.15, maxLon: -60.45 };
    const proj = createProjector(bounds, W, H, 38);

    // Lat grid
    const lats = isCompact ? [12.0, 12.3, 12.6, 12.9] : [12.0, 12.5, 13.0, 13.5, 14.0, 14.5];
    lats.forEach(function (lat) {
      const p1 = proj(bounds.minLon, lat), p2 = proj(bounds.maxLon, lat);
      svg.appendChild(svgEl("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "rgba(125,211,252,0.09)", "stroke-dasharray": "3 4" }));
      svg.appendChild(svgEl("text", { x: 10, y: p1[1] - 4, fill: "rgba(125,211,252,0.4)", "font-size": "9", "font-family": "JetBrains Mono, monospace" }, lat.toFixed(1) + "°N"));
    });

    // Trade wind arrows
    const windLats = isCompact ? [12.85, 12.35] : [14.3, 13.55, 12.75];
    windLats.forEach(function (wl) {
      const s = proj(bounds.maxLon - 0.08, wl + 0.05);
      const e = proj(bounds.maxLon - 0.30, wl - 0.02);
      svg.appendChild(svgEl("line", { x1: s[0], y1: s[1], x2: e[0], y2: e[1], stroke: "rgba(45,212,191,0.38)", "stroke-width": "1.6", "stroke-dasharray": "4 3" }));
      svg.appendChild(svgEl("circle", { cx: e[0], cy: e[1], r: 2.3, fill: "#2dd4bf" }));
    });

    // Tobago Cays reef lagoon halo & Kick 'em Jenny
    const tc = proj(-61.35, 12.63);
    svg.appendChild(svgEl("circle", { cx: tc[0], cy: tc[1], r: isCompact ? 26 : 15, fill: "rgba(45,212,191,0.22)", stroke: "#5eead4", "stroke-dasharray": "3 2" }));

    const kej = proj(-61.64, 12.30);
    svg.appendChild(svgEl("circle", { cx: kej[0], cy: kej[1], r: 8, fill: "rgba(212,106,56,0.22)", stroke: "#fb923c", "stroke-dasharray": "2 2" }));
    svg.appendChild(svgEl("text", { x: kej[0] - 11, y: kej[1] + 3, "text-anchor": "end", fill: "#fdba74", "font-size": "8.5", "font-family": "JetBrains Mono, monospace" }, "▲ Kick 'em Jenny"));

    // Islands
    SOUTH_ISLANDS.forEach(function (isl) {
      const inView = isl.pts.some(function (pt) { return pt[1] >= bounds.minLat - 0.12 && pt[1] <= bounds.maxLat + 0.12; });
      if (!inView) return;
      const pts = isl.pts.map(function (pt) { return proj(pt[0], pt[1]).join(","); }).join(" ");
      svg.appendChild(svgEl("polygon", { points: pts, fill: "#1b594d", stroke: "#6ee7b7", "stroke-width": "1.3", "stroke-linejoin": "round" }));
      const lp = proj(isl.lp[0], isl.lp[1]);
      if (lp[1] > 18 && lp[1] < H - 26) {
        svg.appendChild(svgEl("text", {
          x: lp[0], y: lp[1],
          fill: "rgba(255,255,255,0.85)",
          "font-size": isl.name === isl.name.toUpperCase() ? "10.5" : "9.5",
          "font-weight": isl.name === isl.name.toUpperCase() ? "700" : "600"
        }, isl.name));
      }
    });

    // Visible stops for variant
    const vis = SOUTH_STOPS.map(function (s, idx) {
      if (southVariant === "P3" && idx < 3) return null; // P3 starts at Bequia (#4) -> Grenada (#9)
      if (southVariant === "P2" && idx > 6) return null; // P2 turns back north at Tobago Cays (#7)
      return { s: s, idx: idx, anchor: proj(s.lon, s.lat) };
    }).filter(Boolean);

    const anchors = vis.map(function (v) { return v.anchor; });
    const badges = separatePins(anchors, 24);

    // Primary southbound downwind path
    const pathD = anchors.map(function (p, i) { return (i === 0 ? "M" : "L") + p[0] + "," + p[1]; }).join(" ");
    svg.appendChild(svgEl("path", { d: pathD, fill: "none", stroke: "#f2cd88", "stroke-width": "2.4", "stroke-dasharray": "6 5" }));

    // If P2 (Round-Trip Loop), draw curved upwind return track off leeward west side back to Martinique!
    if (southVariant === "P2" && anchors.length > 2) {
      const bot = anchors[anchors.length - 1];
      const top = anchors[0];
      const midWest = proj(-61.55, 13.55);
      svg.appendChild(svgEl("path", {
        d: "M" + bot[0] + "," + bot[1] + " Q" + midWest[0] + "," + midWest[1] + " " + top[0] + "," + top[1],
        fill: "none",
        stroke: "#fb923c",
        "stroke-width": "2.0",
        "stroke-dasharray": "3 5"
      }));
      svg.appendChild(svgEl("text", {
        x: midWest[0] - 8, y: midWest[1],
        "text-anchor": "end",
        fill: "#fdba74",
        "font-size": "9.2",
        "font-family": "JetBrains Mono, monospace"
      }, "↑ Powrót pod pasat (125 NM)"));
    }

    // Active leg highlight + distance callout pill on chart
    const actPos = vis.findIndex(function (v) { return v.idx === southIdx; });
    if (actPos > 0) {
      const p0 = anchors[actPos - 1], p1 = anchors[actPos];
      svg.appendChild(svgEl("line", { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: "#2dd4bf", "stroke-width": "4", "stroke-linecap": "round" }));
      const mx = (p0[0] + p1[0]) / 2 - 52, my = (p0[1] + p1[1]) / 2;
      svg.appendChild(svgEl("rect", { x: mx - 36, y: my - 10, width: 72, height: 18, rx: 9, fill: "rgba(4,17,29,0.88)", stroke: "#2dd4bf", "stroke-width": "1" }));
      svg.appendChild(svgEl("text", { x: mx, y: my + 3, "text-anchor": "middle", fill: "#5eead4", "font-size": "8.8", "font-family": "JetBrains Mono, monospace", "font-weight": "700" }, vis[actPos].s.nm));
    }

    // Leader lines & pins
    vis.forEach(function (v, i) {
      const a = anchors[i], b = badges[i];
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 3) {
        svg.appendChild(svgEl("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "rgba(242,205,136,0.7)", "stroke-width": "1.2" }));
        svg.appendChild(svgEl("circle", { cx: a[0], cy: a[1], r: 2.6, fill: "#f2cd88" }));
      }
    });

    vis.forEach(function (v, i) {
      const bp = badges[i];
      const active = v.idx === southIdx;
      const g = svgEl("g", { class: "wp-pin", transform: "translate(" + bp[0] + "," + bp[1] + ")" });
      if (active) {
        g.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 17, fill: "rgba(45,212,191,0.25)", stroke: "#2dd4bf", "stroke-width": "1.5" }));
      }
      g.appendChild(svgEl("circle", {
        cx: 0, cy: 0, r: active ? 10.5 : 8.5,
        fill: active ? "#2dd4bf" : "#081c2e",
        stroke: active ? "#ffffff" : "#f2cd88",
        "stroke-width": active ? "2.4" : "1.8"
      }));
      g.appendChild(svgEl("text", {
        x: 0, y: 3.5, "text-anchor": "middle",
        fill: active ? "#04111d" : "#ffffff",
        "font-size": "9.5", "font-family": "JetBrains Mono, monospace", "font-weight": "700"
      }, String(v.s.id)));

      g.addEventListener("click", function () {
        southIdx = v.idx;
        renderSouthMap();
        renderSouthReader();
      });
      svg.appendChild(g);
    });

    drawCompass(svg, 54, 58);
  }

  function renderSouthReader() {
    const s = SOUTH_STOPS[southIdx];
    const row = document.getElementById("south-step-pills");
    if (row) {
      row.innerHTML = "";
      SOUTH_STOPS.forEach(function (st, idx) {
        if (southVariant === "P3" && idx < 3) return;
        if (southVariant === "P2" && idx > 6) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "stop-step-btn" + (idx === southIdx ? " active-s" : "");
        b.textContent = st.id + ". " + st.name.split(" ")[0].replace(",", "");
        b.addEventListener("click", function () {
          southIdx = idx;
          renderSouthMap();
          renderSouthReader();
        });
        row.appendChild(b);
      });
    }

    document.getElementById("south-photo").src = s.photo;
    document.getElementById("south-photo").alt = s.name;
    document.getElementById("south-kicker").textContent = s.day;
    document.getElementById("south-title").textContent = s.name;
    document.getElementById("south-nm").textContent = s.nm;
    document.getElementById("south-time").textContent = s.time;
    document.getElementById("south-sea").textContent = s.sea;
    document.getElementById("south-story").textContent = s.story;
    document.getElementById("south-kids").innerHTML = "<strong>Dzieci &amp; Nastolatki:</strong> " + s.kids;
    document.getElementById("south-parents").innerHTML = "<strong>Chwila dla Rodziców:</strong> " + s.parents;
    document.getElementById("south-skipper").innerHTML = "<strong>Notatka Kapitana:</strong> " + s.skipper;
  }

  function setSouthVariant(v) {
    southVariant = v;
    document.querySelectorAll("[data-south-var]").forEach(function (btn) {
      btn.classList.toggle("active-south", btn.getAttribute("data-south-var") === v);
    });
    if (v === "P3" && southIdx < 3) southIdx = 6;
    if (v === "P2" && southIdx > 6) southIdx = 6;
    renderSouthMap();
    renderSouthReader();
  }

  /* ========================================================================
     CHAPTER IV: NORTHERN EXPEDITION (St. Martin -> Anguilla -> BVI)
     ======================================================================== */
  const NORTH_ISLANDS_BVI = [
    { name: "TORTOLA", lp: [-64.63, 18.435], pts: [[-64.70,18.40],[-64.66,18.45],[-64.56,18.46],[-64.53,18.43],[-64.57,18.41],[-64.64,18.39],[-64.70,18.40]] },
    { name: "Scrub / Beef", lp: [-64.50, 18.48], pts: [[-64.54,18.45],[-64.51,18.46],[-64.51,18.44],[-64.54,18.44],[-64.54,18.45]] },
    { name: "Guana", lp: [-64.58, 18.498], pts: [[-64.58,18.485],[-64.56,18.485],[-64.56,18.468],[-64.58,18.47],[-64.58,18.485]] },
    { name: "JOST VAN DYKE", lp: [-64.75, 18.475], pts: [[-64.78,18.45],[-64.73,18.46],[-64.72,18.44],[-64.77,18.435],[-64.78,18.45]] },
    { name: "NORMAN ISL.", lp: [-64.62, 18.293], pts: [[-64.63,18.325],[-64.59,18.325],[-64.60,18.310],[-64.63,18.312],[-64.63,18.325]] },
    { name: "Peter Isl.", lp: [-64.57, 18.334], pts: [[-64.60,18.36],[-64.54,18.36],[-64.55,18.345],[-64.59,18.345],[-64.60,18.36]] },
    { name: "Cooper & Salt", lp: [-64.48, 18.368], pts: [[-64.52,18.39],[-64.50,18.39],[-64.50,18.37],[-64.52,18.37],[-64.52,18.39]] },
    { name: "VIRGIN GORDA", lp: [-64.36, 18.455], pts: [[-64.45,18.43],[-64.42,18.48],[-64.34,18.51],[-64.33,18.49],[-64.40,18.46],[-64.43,18.42],[-64.45,18.43]] },
    { name: "ANEGADA (Atol Flamingów)", lp: [-64.35, 18.755], pts: [[-64.42,18.74],[-64.30,18.74],[-64.28,18.71],[-64.39,18.72],[-64.42,18.74]] }
  ];

  const NORTH_ISLANDS_WIDE = [
    { name: "ST. MARTIN (SXM)", lp: [-63.04, 17.99], pts: [[-63.15,18.06],[-63.04,18.12],[-63.01,18.04],[-63.10,18.02],[-63.15,18.06]] },
    { name: "Tintamarre", lp: [-62.92, 18.13], pts: [[-62.99,18.13],[-62.96,18.13],[-62.96,18.11],[-62.99,18.11],[-62.99,18.13]] },
    { name: "ANGUILLA", lp: [-63.06, 18.28], pts: [[-63.17,18.17],[-62.97,18.27],[-62.96,18.24],[-63.14,18.15],[-63.17,18.17]] },
    { name: "ST. BARTHS", lp: [-62.83, 17.85], pts: [[-62.88,17.92],[-62.80,17.91],[-62.81,17.88],[-62.87,17.89],[-62.88,17.92]] },
    { name: "TORTOLA", lp: [-64.63, 18.49], pts: [[-64.70,18.40],[-64.65,18.46],[-64.54,18.46],[-64.56,18.40],[-64.70,18.40]] },
    { name: "Jost Van Dyke", lp: [-64.77, 18.51], pts: [[-64.78,18.45],[-64.72,18.46],[-64.72,18.43],[-64.78,18.43],[-64.78,18.45]] },
    { name: "Norman & Cooper", lp: [-64.56, 18.25], pts: [[-64.63,18.33],[-64.50,18.39],[-64.50,18.36],[-64.62,18.31],[-64.63,18.33]] },
    { name: "VIRGIN GORDA", lp: [-64.31, 18.42], pts: [[-64.45,18.43],[-64.34,18.51],[-64.32,18.48],[-64.43,18.41],[-64.45,18.43]] },
    { name: "ANEGADA", lp: [-64.35, 18.78], pts: [[-64.42,18.74],[-64.28,18.73],[-64.29,18.70],[-64.41,18.71],[-64.42,18.74]] }
  ];

  const NORTH_STOPS = [
    {
      id: 1,
      variants: ["N1", "N2", "N3"],
      day: "Brama Północy · St. Martin",
      name: "St. Martin (Grand Case / Anse Marcel / SXM)",
      photo: "assets/anguilla-channel.jpg",
      lat: 18.08, lon: -63.07,
      n1Fallback: { lat: 18.43, lon: -64.54 }, // Tortola Beef Isl. landing in N1 BVI zoom
      nm: "Start / Hub", time: "45 min lot lub jacht", sea: "Francusko-holenderski szyk",
      story: "Lądujesz bezpośrednim szerokokadłubowym lotem z Paryża lub Amsterdamu. W wariancie Smart-Hub (N1) po kolacji w Grand Case przeskakujesz rano 45-minutowym lotem widokowym Winair prosto do bazy katamaranów na Tortoli. W wariantach N2 i N3 odcumowujesz bezpośrednio we francuskiej marinie Anse Marcel.",
      kids: "Widowiskowe lądowania samolotów nad plażą Maho oraz pływanie z żółwiami przy bezludnej wysepce Tintamarre.",
      parents: "Kulinarny wieczór w Grand Case — francuskiej stolicy gastronomicznej całych Karaibów — i zakupy w Super U prosto z Paryża.",
      skipper: "Smart-Hub (lot Winair SXM→EIS) oszczędza rodzinie 80 NM otwartego oceanu, opłatę relokacyjną i 4-krotnie wyższy podatek BVI ($16 vs $4/os./dzień)."
    },
    {
      id: 2,
      variants: ["N2", "N3"],
      day: "Riwiera · St. Barths",
      name: "Zatoka Colombier & Port Gustavia, St. Barths",
      photo: "assets/st-barths-colombier.jpg",
      lat: 17.90, lon: -62.85,
      nm: "18 NM", time: "2,4 h", sea: "Półwiatr · Fala 1,3 m",
      story: "Najbardziej elegancka wyspa Karaibów: dostępna wyłącznie od strony morza lub pieszą ścieżką zatoka Anse de Colombier (rezerwat przyrody z krystaliczną wodą) oraz czerwone dachy portu superjachtów Gustavia.",
      kids: "Snorkeling z płaszczkami i żółwiami pod skalnymi klifami Colombier oraz francuskie lody w porcie Gustavia.",
      parents: "Spacer wśród butików i kawiarni przypominających Saint-Tropez przeniesione w tropiki.",
      skipper: "Zarówno St. Martin (część francuska), jak i St. Barths to terytoria francuskie — prosta elektroniczna odprawa w kapitanacie portu."
    },
    {
      id: 3,
      variants: ["N2", "N3"],
      day: "Białe Piaski · Anguilla",
      name: "Road Bay & Rafy Prickly Pear Cays, Anguilla",
      photo: "assets/anguilla-channel.jpg",
      lat: 18.21, lon: -63.10,
      nm: "22 NM", time: "2,8 h", sea: "Baksztag · Fala 1,1 m",
      story: "Brytyjska Anguilla słynie z najbielszego, chłodnego w dotyku koralowego piasku na Karaibach. W wariancie pełnomorskim (N2) z Road Bay o świcie rusza 82-milowy zjazd z pasatem przez Anegada Passage prosto na BVI!",
      kids: "Bezludne koralowe wysepki Prickly Pear Cays z turkusowymi płyciznami i łagodnymi falami do body-boardingu.",
      parents: "Drewniane, bose beach-grille na plaży Sandy Ground z muzyką reggae na żywo i grillowanym homarem.",
      skipper: "Pamiętaj o opłacie Cruising Permit Anguilli dla katamaranów czarterowych; w wariancie N2 wyjście na Anegada Passage o 04:30 rano zapewnia wejście na Virgin Gordę za dnia."
    },
    {
      id: 4,
      variants: ["N1", "N2"],
      day: "Wyspa Skarbów · BVI",
      name: "Jaskinie Piratów The Caves & The Indians (Norman Isl.)",
      photo: "assets/norman-caves.jpg",
      lat: 18.32, lon: -64.62,
      nm: "7,5 NM", time: "1,2 h", sea: "Kanał Drake’a · Fala 0,4 m",
      story: "Witajcie na osłoniętych wodach BVI! Godzinę od Tortoli stajecie pod klifami wyspy, która zainspirowała R.L. Stevensona do napisania „Wyspy Skarbów”. Woda jest tu płaska jak w szmaragdowym basenie.",
      kids: "Wpływanie z wodoodpornymi latarkami w dłoniach do trzech morskich grot The Caves oraz koralowe akwarium wokół skalnych iglic The Indians!",
      parents: "Kolacja na białym piasku w zatoce The Bight i absolutnie nieruchomy, cichy sen na boi cumowniczej bez najmniejszego kołysania.",
      skipper: "Przy jaskiniach i The Indians łapiesz białe boje dzienne National Parks (zakaz kotwiczenia na rafie!). Nocną boję w The Bight zarezerwujesz rano w aplikacji BoatyBall."
    },
    {
      id: 5,
      variants: ["N1", "N2"],
      day: "Eko-Luksus · BVI",
      name: "Wrak RMS Rhone & Gwiazdy nad Cooper Island",
      photo: "assets/bvi-rms-rhone.jpg",
      lat: 18.38, lon: -64.51,
      nm: "7,0 NM", time: "1,0 h", sea: "Gładki półwiatr · 0,4 m",
      story: "Po drodze zaglądamy z maską nad płytką, porośniętą koralowcami rufę XIX-wiecznego brytyjskiego parowca RMS Rhone przy Salt Island, a przed południem cumujemy już przed kameralnym eko-resortem Cooper Island.",
      kids: "Domowe lody mango i kokos w rzemieślniczej lodziarni na plaży oraz żółwie skubiące trawę morską dziesięć metrów od katamaranu.",
      parents: "Degustacja w mikro-browarze zasilanym energią słoneczną i wieczór pod rozgwieżdżonym niebem w strefie wolnej od świateł.",
      skipper: "Manchioneel Bay ma tylko ok. 30 bojek — kliknij rezerwację w aplikacji BoatyBall punktualnie o 07:00 rano ($70/noc)."
    },
    {
      id: 6,
      variants: ["N1", "N2"],
      day: "Cud Natury · Virgin Gorda",
      name: "Granitowa Katedra The Baths & Laguna North Sound",
      photo: "assets/bvi-the-baths.jpg",
      lat: 18.44, lon: -64.42,
      nm: "11 NM", time: "1,5 h", sea: "Spokojny półwiatr · 0,5 m",
      story: "Najbardziej niezwykłe miejsce archipelagu: monumentalne granitowe głazy wielkości kamienic tworzą tu nad brzegiem morza tajemniczy labirynt zalanych słońcem grot i turkusowych basenów pływowych, a godzinę dalej czeka zamknięta rafą laguna North Sound.",
      kids: "Wspinaczka i brodzenie przez skalny szlak The Baths, sporty wodne (SeaBob, eFoil) w North Sound oraz karmienie wielkich tarponów o 17:00 przy Saba Rock!",
      parents: "Poranna kawa z panoramą w Top of the Baths oraz wieczorny rejs pontonem na kolację do odnowionego Bitter End Yacht Club.",
      skipper: "Wpłyń pod The Baths przed 08:30 rano, zanim przypłyną łodzie dzienne. Ponton zostawia się na specjalnej linie pływakowej przed plażą i ostatnie 30 m dopływa wpław."
    },
    {
      id: 7,
      variants: ["N1", "N2"],
      day: "Koralowy Atol · Anegada",
      name: "Płaska Wyspa Różowych Flamingów i Homarów",
      photo: "assets/anegada-flamingos.jpg",
      lat: 18.72, lon: -64.38,
      nm: "15 NM", time: "2,2 h", sea: "Otwarty półwiatr · 1,1 m",
      story: "Jedyny na BVI dwugodzinny skok na północ ku koralowemu atolowi, który wystaje nad ocean zaledwie na osiem metrów. Otaczają go wielokilometrowe, całkowicie puste plaże białego pudru i neonowe laguny.",
      kids: "Safari kolorowymi, otwartymi jeepami Mini-Moke, podglądanie dzikich różowych flamingów i brodzenie w płytkiej Loblolly Bay.",
      parents: "Najsłynniejsza na BVI wieczorna uczta z grillowanego na ogniu z beczek homara karaibskiego przy stolikach ustawionych w piasku.",
      skipper: "Wchodź precyzyjnie między zielonymi i czerwonymi pławami toru do Setting Point — zanurzenie katamaranu 1,2–1,4 m daje tu pełen komfort."
    },
    {
      id: 8,
      variants: ["N1", "N2"],
      day: "Pocztówkowy Finał · JVD",
      name: "Kreskówkowa Wysepka Sandy Spit & White Bay (Jost Van Dyke)",
      photo: "assets/bvi-sandy-spit.jpg",
      lat: 18.44, lon: -64.74,
      nm: "18 NM (przez Guana)", time: "2,5 h", sea: "Pełny baksztag · 0,6 m",
      story: "Finał jak ze snu: rzucamy kotwicę przed mikroskopijną, okrągłą wysepką Sandy Spit z kępką palm na środku turkusu, a chwilę później wpływamy do olśniewającej zatoki White Bay na Jost Van Dyke.",
      kids: "Obiegnięcie własnej bezludnej wyspy Sandy Spit w dwie minuty oraz kąpiel wpław do Soggy Dollar Bar na bezalkoholowe, ananasowo-kokosowe Virgin Painkillers!",
      parents: "Oryginalny koktajl Painkiller ze świeżo startą gałką muszkatołową w hamaku pod palmami i pożegnalny wieczór z muzyką u Foxy’s w Great Harbour.",
      skipper: "Na nocleg zawsze przestaw katamaran z White Bay tuż za przylądek na pewną boję w całkowicie osłoniętym Great Harbour."
    }
  ];

  let northVariant = "N1"; // N1 (BVI Smart-Hub Zoom), N2 (Full SXM -> St Barths -> Anguilla -> Anegada Passage -> BVI), N3 (SXM-Anguilla-St Barths Zoom)
  let northIdx = 5;        // Default spotlight: The Baths!

  function renderNorthMap() {
    const svg = document.getElementById("svg-north");
    if (!svg) return;
    svg.innerHTML = "";

    const W = 640, H = 580;
    let bounds, islands;
    if (northVariant === "N1") {
      bounds = { minLat: 18.25, maxLat: 18.80, minLon: -64.84, maxLon: -64.23 };
      islands = NORTH_ISLANDS_BVI;
    } else if (northVariant === "N3") {
      bounds = { minLat: 17.82, maxLat: 18.32, minLon: -63.24, maxLon: -62.74 };
      islands = NORTH_ISLANDS_WIDE.slice(0, 4);
    } else {
      bounds = { minLat: 17.78, maxLat: 18.86, minLon: -64.90, maxLon: -62.72 };
      islands = NORTH_ISLANDS_WIDE;
    }

    const proj = createProjector(bounds, W, H, 38);

    // Lat grid
    const lats = northVariant === "N1" ? [18.3, 18.45, 18.6, 18.75] : (northVariant === "N3" ? [17.9, 18.05, 18.2] : [17.9, 18.2, 18.5, 18.8]);
    lats.forEach(function (lat) {
      const p1 = proj(bounds.minLon, lat), p2 = proj(bounds.maxLon, lat);
      svg.appendChild(svgEl("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: "rgba(125,211,252,0.09)", "stroke-dasharray": "3 4" }));
      svg.appendChild(svgEl("text", { x: 10, y: p1[1] - 4, fill: "rgba(125,211,252,0.4)", "font-size": "9", "font-family": "JetBrains Mono, monospace" }, lat.toFixed(2) + "°N"));
    });

    if (northVariant === "N1") {
      const dc = proj(-64.56, 18.39);
      svg.appendChild(svgEl("ellipse", {
        cx: dc[0], cy: dc[1], rx: 136, ry: 46,
        transform: "rotate(-18 " + dc[0] + " " + dc[1] + ")",
        fill: "rgba(56,189,248,0.12)", stroke: "rgba(56,189,248,0.38)", "stroke-dasharray": "5 4"
      }));
      svg.appendChild(svgEl("text", { x: dc[0], y: dc[1] + 3, "text-anchor": "middle", fill: "#7dd3fc", "font-size": "9.8", "font-family": "JetBrains Mono, monospace" }, "KANAŁ DRAKE’A · FALA 0.3–0.8 m"));

      const ag = proj(-64.33, 18.71);
      svg.appendChild(svgEl("ellipse", { cx: ag[0], cy: ag[1], rx: 66, ry: 20, fill: "rgba(45,212,191,0.16)", stroke: "#5eead4", "stroke-dasharray": "3 3" }));
    } else if (northVariant === "N2") {
      const ap = proj(-63.76, 18.35);
      svg.appendChild(svgEl("text", { x: ap[0], y: ap[1] - 8, "text-anchor": "middle", fill: "#f2cd88", "font-size": "10.5", "font-weight": "700", "font-family": "JetBrains Mono, monospace" }, "ANEGADA PASSAGE (82 NM · 12 h)"));
      const sxmP = proj(-63.07, 18.08), eisP = proj(-64.54, 18.43);
      const cxM = (sxmP[0] + eisP[0]) / 2, cyM = Math.max(sxmP[1], eisP[1]) + 64;
      svg.appendChild(svgEl("path", { d: "M" + sxmP[0] + "," + sxmP[1] + " Q" + cxM + "," + cyM + " " + eisP[0] + "," + eisP[1], fill: "none", stroke: "rgba(125,211,252,0.55)", "stroke-width": "1.8", "stroke-dasharray": "3 5" }));
      svg.appendChild(svgEl("text", { x: cxM, y: cyM - 12, "text-anchor": "middle", fill: "#7dd3fc", "font-size": "9.2", "font-family": "JetBrains Mono, monospace" }, "✈ Alternatywa Smart-Hub: Lot Winair 45 min (SXM → EIS)"));
    }

    // Islands
    islands.forEach(function (isl) {
      const pts = isl.pts.map(function (pt) { return proj(pt[0], pt[1]).join(","); }).join(" ");
      svg.appendChild(svgEl("polygon", { points: pts, fill: "#194a6b", stroke: "#7dd3fc", "stroke-width": "1.3", "stroke-linejoin": "round" }));
      const lp = proj(isl.lp[0], isl.lp[1]);
      svg.appendChild(svgEl("text", { x: lp[0], y: lp[1], "text-anchor": "middle", fill: "rgba(255,255,255,0.85)", "font-size": "9.8", "font-weight": "600" }, isl.name));
    });

    // Stops for active variant
    const vis = NORTH_STOPS.map(function (s, idx) {
      if (s.variants.indexOf(northVariant) === -1) return null;
      const lon = (northVariant === "N1" && s.n1Fallback) ? s.n1Fallback.lon : s.lon;
      const lat = (northVariant === "N1" && s.n1Fallback) ? s.n1Fallback.lat : s.lat;
      return { s: s, idx: idx, anchor: proj(lon, lat) };
    }).filter(Boolean);

    const anchors = vis.map(function (v) { return v.anchor; });
    const badges = separatePins(anchors, 24);

    // Closed loop for N1 & N3, one-way track for N2
    let pathD = anchors.map(function (p, i) { return (i === 0 ? "M" : "L") + p[0] + "," + p[1]; }).join(" ");
    if ((northVariant === "N1" || northVariant === "N3") && anchors.length > 2) {
      pathD += " L" + anchors[0][0] + "," + anchors[0][1];
    }
    svg.appendChild(svgEl("path", { d: pathD, fill: "none", stroke: "#f2cd88", "stroke-width": "2.3", "stroke-dasharray": "6 5" }));

    const actPos = vis.findIndex(function (v) { return v.idx === northIdx; });
    if (actPos > 0) {
      const p0 = anchors[actPos - 1], p1 = anchors[actPos];
      svg.appendChild(svgEl("line", { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: "#38bdf8", "stroke-width": "4", "stroke-linecap": "round" }));
      const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2 - 12;
      svg.appendChild(svgEl("rect", { x: mx - 38, y: my - 10, width: 76, height: 18, rx: 9, fill: "rgba(4,17,29,0.88)", stroke: "#38bdf8" }));
      svg.appendChild(svgEl("text", { x: mx, y: my + 3, "text-anchor": "middle", fill: "#7dd3fc", "font-size": "8.8", "font-family": "JetBrains Mono, monospace", "font-weight": "700" }, vis[actPos].s.nm));
    }

    vis.forEach(function (v, i) {
      const a = anchors[i], b = badges[i];
      if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 3) {
        svg.appendChild(svgEl("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "rgba(242,205,136,0.7)", "stroke-width": "1.2" }));
        svg.appendChild(svgEl("circle", { cx: a[0], cy: a[1], r: 2.6, fill: "#f2cd88" }));
      }
    });

    vis.forEach(function (v, i) {
      const bp = badges[i];
      const active = v.idx === northIdx;
      const g = svgEl("g", { class: "wp-pin", transform: "translate(" + bp[0] + "," + bp[1] + ")" });
      if (active) {
        g.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 17, fill: "rgba(56,189,248,0.25)", stroke: "#38bdf8", "stroke-width": "1.5" }));
      }
      g.appendChild(svgEl("circle", {
        cx: 0, cy: 0, r: active ? 10.5 : 8.5,
        fill: active ? "#38bdf8" : "#081c2e",
        stroke: active ? "#ffffff" : "#f2cd88",
        "stroke-width": active ? "2.4" : "1.8"
      }));
      g.appendChild(svgEl("text", {
        x: 0, y: 3.5, "text-anchor": "middle",
        fill: active ? "#04111d" : "#ffffff",
        "font-size": "9.5", "font-family": "JetBrains Mono, monospace", "font-weight": "700"
      }, String(v.s.id)));

      g.addEventListener("click", function () {
        northIdx = v.idx;
        renderNorthMap();
        renderNorthReader();
      });
      svg.appendChild(g);
    });

    drawCompass(svg, 584, 58);
  }

  function renderNorthReader() {
    const s = NORTH_STOPS[northIdx];
    const row = document.getElementById("north-step-pills");
    if (row) {
      row.innerHTML = "";
      NORTH_STOPS.forEach(function (st, idx) {
        if (st.variants.indexOf(northVariant) === -1) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "stop-step-btn" + (idx === northIdx ? " active-n" : "");
        b.textContent = st.id + ". " + st.name.split(" ")[0].replace(",", "");
        b.addEventListener("click", function () {
          northIdx = idx;
          renderNorthMap();
          renderNorthReader();
        });
        row.appendChild(b);
      });
    }

    document.getElementById("north-photo").src = s.photo;
    document.getElementById("north-photo").alt = s.name;
    document.getElementById("north-kicker").textContent = s.day;
    document.getElementById("north-title").textContent = s.name;
    document.getElementById("north-nm").textContent = s.nm;
    document.getElementById("north-time").textContent = s.time;
    document.getElementById("north-sea").textContent = s.sea;
    document.getElementById("north-story").textContent = s.story;
    document.getElementById("north-kids").innerHTML = "<strong>Dzieci &amp; Nastolatki:</strong> " + s.kids;
    document.getElementById("north-parents").innerHTML = "<strong>Chwila dla Rodziców:</strong> " + s.parents;
    document.getElementById("north-skipper").innerHTML = "<strong>Notatka Kapitana:</strong> " + s.skipper;
  }

  function setNorthVariant(v) {
    northVariant = v;
    document.querySelectorAll("[data-north-var]").forEach(function (btn) {
      btn.classList.toggle("active-north", btn.getAttribute("data-north-var") === v);
    });
    if (NORTH_STOPS[northIdx].variants.indexOf(v) === -1) {
      northIdx = v === "N3" ? 2 : 5;
    }
    renderNorthMap();
    renderNorthReader();
  }

  /* ========================================================================
     CHAPTER V: DYNAMIC SVG 50-FOOT CATAMARAN ARCHITECTURAL DECK BLUEPRINT
     ======================================================================== */
  const HULL_PROFILES = {
    fp: {
      name: "Fountaine Pajot Aura 51 / Elba 45",
      pills: ["Zanurzenie 1,20–1,30 m", "Dach Solarny 2000W", "Mistrz Fali Grenadyn"],
      desc: "Smukłe dzioby tnące falę i klasyczne siatki przepuszczające rozbryzgi sprawiają, że Fountaine Pajot prowadzi się najpłynniej w otwartych kanałach między Martyniką, St. Lucią i Bequią, a rekordowo małe zanurzenie (1,20 m w Elbie 45) wpuszcza Was najgłębiej w turkusowe laguny Tobago Cays.",
      solidForedeck: false,
      solarRoof: true,
      bigFlybridge: false
    },
    lagoon: {
      name: "Lagoon 46 / Lagoon 51",
      pills: ["Zanurzenie 1,35–1,38 m", "Panoram. Flybridge", "Uniwersalny Król Rodzin"],
      desc: "Najpopularniejszy luksusowy katamaran rodzinny Karaibów: pełnowymiarowy górny pokład Flybridge całkowicie oddziela liny i kabestany od strefy zabawy dzieci, tworząc na kotwicy zjawiskowy taras widokowy na zachody słońca zarówno pod Pitonami, jak i na BVI.",
      solidForedeck: false,
      solarRoof: false,
      bigFlybridge: true
    },
    bali: {
      name: "Bali 4.8 Open Space",
      pills: ["Zanurzenie 1,35 m", "Sztywny Pokład Dziobowy", "Ideał na Płaskie BVI"],
      desc: "Rewolucyjna „pływająca willa”: zamiast siatek ma pełny, sztywny taras słoneczny ze stołem na dziobie, podnoszoną jak brama garażowa tylną ścianę salonu oraz dwudrzwiową domową lodówkę z kostkarką. Genialny na gładkich wodach BVI (na większej fali kanałów Grenadyn sztywny dziób potrafi mocniej uderzać o wodę).",
      solidForedeck: true,
      solarRoof: false,
      bigFlybridge: true
    }
  };

  const DECK_ZONES = [
    {
      id: 1,
      x: 158, y: 155,
      title: "1. Strefa Dziobowa: Siatki nad Falą vs Sztywny Salon Słoneczny",
      text: "W modelach Fountaine Pajot i Lagoon ażurowe siatki pozwalają dzieciom leżeć tuż nad szumiącą wodą i amortyzują falę oceaniczną. W Bali 4.8 cały dziób jest sztywnym tarasem z kanapami — zyskujesz dodatkowe 18 m² salonu na płaskich wodach BVI."
    },
    {
      id: 2,
      x: 330, y: 155,
      title: "2. Górny Pokład Flybridge & Panele Solarne",
      text: "Stanowisko kapitana i materace widokowe 3,5 metra nad wodą. W Aura 51 dach pokrywa 2000 W zintegrowanych ogniw solarnych, dzięki którym w zatoce panuje błoga cisza bez warkotu generatora."
    },
    {
      id: 3,
      x: 365, y: 208,
      title: "3. Panoramiczny Salon, Kuchnia Szefa & Odsalarka 200 l/h",
      text: "Serce autonomii jachtu: odsalarka produkuje 200 litrów słodkiej wody na godzinę, więc dzieci biorą normalny prysznic po każdej kąpieli w morzu, a Wy przez dwa tygodnie nie musicie wchodzić do żadnego portu."
    },
    {
      id: 4,
      x: 280, y: 74,
      title: "4. Cztery Kabiny Rodzinne En-Suite + Osobne Kabiny Załogi",
      text: "Każdy z dwóch pływaków kryje dwie klimatyzowane sypialnie z własnymi łazienkami i prysznicami, a w samych dziobach znajdują się niezależne kabiny dla skippera i kucharza z wejściem z pokładu — 100% prywatności rodziny."
    },
    {
      id: 5,
      x: 528, y: 155,
      title: "5. Hydrauliczna Plaża Rufowa (Tenderlift) & Garaż Zabawek",
      text: "Opuszczany do wody tekowy pomost tworzy bezpieczne schody kąpielowe dla najmłodszych, a w ciągu dnia mieści ponton RIB 35 KM, deski SUP oraz podwodne skutery SeaBob."
    }
  ];

  let activeHull = "lagoon";
  let activeZoneIdx = 0;

  function renderDeckBlueprint() {
    const svg = document.getElementById("deck-blueprint-svg");
    if (!svg) return;
    svg.innerHTML = "";

    const h = HULL_PROFILES[activeHull];

    // Water wake lines
    svg.appendChild(svgEl("path", { d: "M40,85 Q300,75 590,90", fill: "none", stroke: "rgba(56,189,248,0.16)", "stroke-dasharray": "6 6" }));
    svg.appendChild(svgEl("path", { d: "M40,225 Q300,235 590,220", fill: "none", stroke: "rgba(56,189,248,0.16)", "stroke-dasharray": "6 6" }));

    // Port (upper) and Starboard (lower) 50ft catamaran hulls (bow at left x=55, stern at right x=520)
    svg.appendChild(svgEl("path", {
      d: "M55,75 Q140,46 290,46 L505,50 Q518,52 518,65 L518,96 L280,98 Q135,96 55,75 Z",
      fill: "#f4efe6", stroke: "#c89646", "stroke-width": "2"
    }));
    svg.appendChild(svgEl("path", {
      d: "M55,235 Q140,264 290,264 L505,260 Q518,258 518,245 L518,214 L280,212 Q135,214 55,235 Z",
      fill: "#f4efe6", stroke: "#c89646", "stroke-width": "2"
    }));

    // Cabin interior outlines inside both hulls
    [[165, 55], [345, 55], [165, 219], [345, 219]].forEach(function (pos) {
      svg.appendChild(svgEl("rect", { x: pos[0], y: pos[1], width: 115, height: 35, rx: 6, fill: "rgba(12,39,64,0.12)", stroke: "rgba(12,39,64,0.32)" }));
    });
    // Bow crew cabins
    [[96, 60], [96, 224]].forEach(function (pos) {
      svg.appendChild(svgEl("rect", { x: pos[0], y: pos[1], width: 52, height: 25, rx: 5, fill: "rgba(200,150,70,0.22)", stroke: "#c89646" }));
    });

    // Bridge deck connecting hulls (x=120..505, y=96..214)
    if (h.solidForedeck) {
      // Bali solid teak sun lounge & forward table
      svg.appendChild(svgEl("rect", { x: 118, y: 96, width: 132, height: 118, rx: 8, fill: "#dfc59b", stroke: "#c89646", "stroke-width": "1.8" }));
      svg.appendChild(svgEl("rect", { x: 158, y: 130, width: 54, height: 50, rx: 6, fill: "#fbf8f1", stroke: "#9c7332" }));
      svg.appendChild(svgEl("text", { x: 185, y: 158, "text-anchor": "middle", fill: "#5a3f14", "font-size": "8.5", "font-weight": "700" }, "SZTYWNY DZIÓB"));
    } else {
      // Woven trampolines over turquoise water
      svg.appendChild(svgEl("rect", { x: 122, y: 100, width: 110, height: 51, rx: 4, fill: "rgba(45,212,191,0.18)", stroke: "#5eead4", "stroke-dasharray": "4 3" }));
      svg.appendChild(svgEl("rect", { x: 122, y: 159, width: 110, height: 51, rx: 4, fill: "rgba(45,212,191,0.18)", stroke: "#5eead4", "stroke-dasharray": "4 3" }));
      svg.appendChild(svgEl("text", { x: 177, y: 130, "text-anchor": "middle", fill: "#99f6e4", "font-size": "8.5", "font-family": "JetBrains Mono, monospace" }, "SIATKA NAD WODĄ"));
    }

    // Main Coachroof Salon & Aft Teak Cockpit
    svg.appendChild(svgEl("rect", { x: 245, y: 92, width: 258, height: 126, rx: 14, fill: "#e7dac3", stroke: "#081c2e", "stroke-width": "1.5" }));
    // Panoramic wrap-around salon windows
    svg.appendChild(svgEl("rect", { x: 255, y: 102, width: 156, height: 106, rx: 12, fill: "#fbf9f5", stroke: "#183d5f", "stroke-width": "2" }));

    // Flybridge or Solar Array overlay on roof
    if (h.solarRoof) {
      svg.appendChild(svgEl("rect", { x: 278, y: 114, width: 116, height: 82, rx: 8, fill: "#132f4c", stroke: "#38bdf8", "stroke-width": "1.5" }));
      [305, 335, 365].forEach(function (sx) {
        svg.appendChild(svgEl("line", { x1: sx, y1: 114, x2: sx, y2: 196, stroke: "rgba(125,211,252,0.35)" }));
      });
      svg.appendChild(svgEl("text", { x: 336, y: 159, "text-anchor": "middle", fill: "#7dd3fc", "font-size": "8.5", "font-family": "JetBrains Mono, monospace", "font-weight": "700" }, "SOLAR 2000W"));
    } else if (h.bigFlybridge) {
      svg.appendChild(svgEl("rect", { x: 272, y: 112, width: 126, height: 86, rx: 10, fill: "rgba(200,150,70,0.25)", stroke: "#c89646", "stroke-width": "1.6" }));
      svg.appendChild(svgEl("circle", { cx: 382, cy: 132, r: 9, fill: "none", stroke: "#081c2e", "stroke-width": "2" }));
      svg.appendChild(svgEl("text", { x: 326, y: 159, "text-anchor": "middle", fill: "#081c2e", "font-size": "9", "font-weight": "700" }, "FLYBRIDGE LOUNGE"));
    }

    // Aft cockpit teak dining table
    svg.appendChild(svgEl("rect", { x: 428, y: 118, width: 54, height: 74, rx: 6, fill: "#c29254", stroke: "#6e4c1e" }));

    // Lowered Hydraulic Swim Platform (Tenderlift) & Water Toys at Stern
    svg.appendChild(svgEl("rect", { x: 518, y: 98, width: 46, height: 114, rx: 6, fill: "#d2a66c", stroke: "#f2cd88", "stroke-width": "1.8" }));
    // SUP paddleboard floating astern
    svg.appendChild(svgEl("ellipse", { cx: 598, cy: 118, rx: 24, ry: 7, fill: "#38bdf8", stroke: "#ffffff", "stroke-width": "1.2" }));
    svg.appendChild(svgEl("ellipse", { cx: 598, cy: 192, rx: 16, ry: 6, fill: "#f97316", stroke: "#ffffff", "stroke-width": "1.2" }));
    svg.appendChild(svgEl("text", { x: 598, y: 213, "text-anchor": "middle", fill: "rgba(255,255,255,0.7)", "font-size": "8", "font-family": "JetBrains Mono, monospace" }, "SUP & SeaBob"));

    // Interactive Hotspots 1..5
    DECK_ZONES.forEach(function (z, idx) {
      const isAct = idx === activeZoneIdx;
      const g = svgEl("g", { class: "deck-zone-hotspot", transform: "translate(" + z.x + "," + z.y + ")" });
      if (isAct) {
        g.appendChild(svgEl("circle", { cx: 0, cy: 0, r: 17, fill: "rgba(45,212,191,0.30)", stroke: "#2dd4bf", "stroke-width": "1.5" }));
      }
      g.appendChild(svgEl("circle", {
        cx: 0, cy: 0, r: 10.5,
        fill: isAct ? "#2dd4bf" : "#081c2e",
        stroke: "#ffffff", "stroke-width": "2"
      }));
      g.appendChild(svgEl("text", {
        x: 0, y: 3.6, "text-anchor": "middle",
        fill: isAct ? "#04111d" : "#ffffff",
        "font-size": "10", "font-family": "JetBrains Mono, monospace", "font-weight": "700"
      }, String(z.id)));
      g.addEventListener("click", function () {
        activeZoneIdx = idx;
        renderDeckBlueprint();
        updateDeckInspector();
      });
      svg.appendChild(g);
    });
  }

  function updateDeckInspector() {
    const h = HULL_PROFILES[activeHull];
    const z = DECK_ZONES[activeZoneIdx];
    document.getElementById("hull-title").textContent = h.name;
    document.getElementById("hull-desc").textContent = h.desc;

    const pillsWrap = document.getElementById("hull-pills");
    pillsWrap.innerHTML = "";
    h.pills.forEach(function (p) {
      const sp = document.createElement("span");
      sp.className = "hv-pill";
      sp.textContent = p;
      pillsWrap.appendChild(sp);
    });

    document.getElementById("zone-title").textContent = z.title;
    document.getElementById("zone-text").textContent = z.text;
  }

  function initDeckBlueprint() {
    document.querySelectorAll("[data-hull]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeHull = btn.getAttribute("data-hull");
        document.querySelectorAll("[data-hull]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        renderDeckBlueprint();
        updateDeckInspector();
      });
    });
    renderDeckBlueprint();
    updateDeckInspector();
  }

  /* ========================================================================
     CHAPTER V (PART 2): CURATED PACKAGES & BUDGET CONFIGURATOR
     ======================================================================== */
  function recalcBudget() {
    const route = document.getElementById("c-route").value;
    const days = parseInt(document.getElementById("c-days").value, 10);
    const yacht = document.getElementById("c-yacht").value;
    const crew = document.getElementById("c-crew").value;
    const season = document.getElementById("c-season").value;
    const pax = parseInt(document.getElementById("c-pax").value, 10);

    document.getElementById("c-pax-lbl").textContent = pax + " os.";

    const sMult = season === "shoulder" ? 0.78 : (season === "xmas" ? 1.28 : 1.0);
    const rMult = route === "P1" || route === "P2" ? 1.0 : 1.14;

    let baseWeek = yacht === "46" ? 10800 : 15800;
    if (crew === "vip") baseWeek = yacht === "46" ? 24500 : 34500;

    const charter = Math.round((baseWeek * (days / 7)) * sMult * rMult);
    let crewFee = 0;
    if (crew === "skipper") crewFee = days * 245;
    else if (crew === "skipper_chef") crewFee = days * 450;

    let localFees = 0;
    if (route === "P1") localFees = 1150 + 340 + days * 75;
    else if (route === "P2") localFees = 280 + days * 70;
    else if (route === "N1") localFees = Math.round((pax * 4 * days + 180) * 0.92) + days * 95;
    else if (route === "N2") localFees = 2100 + Math.round((350 + pax * 16 * (days - 2) + 200) * 0.92) + days * 95;
    else localFees = 480 + days * 85;

    let food = 0;
    if (crew === "vip") food = Math.round(charter * 0.12) + pax * 140;
    else food = Math.round(pax * days * ((route === "P1" || route === "P2") ? 48 : 66));

    let flightOne = 1040;
    if (route === "P2" || route === "N3") flightOne = 940;
    else if (route === "N1") flightOne = 1280; // KLM/AF SXM + Winair EIS
    else if (route === "N2") flightOne = 1190;
    if (season === "xmas") flightOne = Math.round(flightOne * 1.24);
    const flights = pax * flightOne;

    const total = charter + crewFee + localFees + food + flights;
    const perPax = Math.round(total / pax);
    const pln = Math.round((total * 4.28) / 100) * 100;
    const fmt = function (n) { return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " "); };

    document.getElementById("r-total").textContent = "€" + fmt(total);
    document.getElementById("r-sub").textContent = "€" + fmt(perPax) + " / osobę (ok. " + fmt(pln) + " PLN dla całej załogi z lotami z Polski)";
    document.getElementById("r-charter").textContent = "€" + fmt(charter);
    document.getElementById("r-crew").textContent = crew === "vip" ? "w pakiecie VIP" : "€" + fmt(crewFee);
    document.getElementById("r-fees").textContent = "€" + fmt(localFees);
    document.getElementById("r-food").textContent = "€" + fmt(food);
    document.getElementById("r-flights").textContent = "€" + fmt(flights);
  }

  function initPackagesAndCalc() {
    ["c-route", "c-days", "c-yacht", "c-crew", "c-season", "c-pax"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", recalcBudget);
        el.addEventListener("change", recalcBudget);
      }
    });

    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const p = btn.getAttribute("data-preset");
        if (p === "bvi_family") {
          document.getElementById("c-route").value = "N1";
          document.getElementById("c-days").value = "10";
          document.getElementById("c-yacht").value = "46";
          document.getElementById("c-crew").value = "skipper_chef";
          document.getElementById("c-season").value = "high";
          document.getElementById("c-pax").value = "5";
        } else if (p === "south_expedition") {
          document.getElementById("c-route").value = "P1";
          document.getElementById("c-days").value = "12";
          document.getElementById("c-yacht").value = "46";
          document.getElementById("c-crew").value = "skipper_chef";
          document.getElementById("c-season").value = "high";
          document.getElementById("c-pax").value = "5";
        } else if (p === "two_families_vip") {
          document.getElementById("c-route").value = "P1";
          document.getElementById("c-days").value = "12";
          document.getElementById("c-yacht").value = "51";
          document.getElementById("c-crew").value = "vip";
          document.getElementById("c-season").value = "shoulder";
          document.getElementById("c-pax").value = "8";
        }
        recalcBudget();
        document.getElementById("konfigurator").scrollIntoView({ behavior: "smooth" });
      });
    });

    recalcBudget();
  }

  /* ========================================================================
     18-ISLAND BOUTIQUE DESTINATION ATLAS (9 SOUTH + 9 NORTH)
     Deep-dive cruising pilotage, maritime history, ashore hikes, culinary & rum
     ======================================================================== */
  const DESTINATIONS_SOUTH = [
    {
      num: "01 / 18",
      slug: "isl-martynika",
      shortName: "Martynika",
      name: "Martynika (Madinina)",
      epithet: "Francuska elegancja, kamienna fregata HMS Diamond Rock i wulkaniczne Pompeje z 1902 roku",
      sovereignty: "Francja (UE) · Waluta: EUR · Język: francuski",
      gps: "Le Marin 14°28.1'N 60°52.2'W · Anse d’Arlet 14°29.8'N 61°05.0'W",
      photo: "assets/martinique-diamond-rock.jpg",
      lenses: ["anchorage", "rum", "history", "reef"],
      tagLabels: ["Rhum Agricole AOC", "Żółwie w Anse d'Arlet", "Wraki St-Pierre"],
      spirit: "Znacznie więcej niż tylko marina czarterowa. Na południu z głębiny wyrasta 175-metrowy bazaltowy monolit Rocher du Diamant — jedyna skała na świecie wpisana w 1804 r. do rejestru Royal Navy jako okręt wojenny HMS Diamond Rock, z którego 120 brytyjskich marynarzy przez 17 miesięcy ostrzeliwało francuskie konwoje. Na północy zaś pod wulkanem Montagne Pelée leży Saint-Pierre — „Mały Paryż Antyli” zniszczony w trzy minuty chmurą piroklastyczną w 1902 r., z cmentarzyskiem kilkunastu historycznych wraków na dnie zatoki.",
      specBottom: "Piasek 3,5–6 m (Sainte-Anne i Anse d'Arlet) — żelazne trzymanie",
      specShelter: "Doskonała po zachodniej stronie; uwaga na prąd w kanale Diamant",
      specRules: "Odprawa elektroniczna w kapitanacie Le Marin / St-Pierre (strefa UE)",
      pilotage: [
        "<strong>Le Marin → Sainte-Anne:</strong> Wejście do Le Marin prowadzi świetnie oznakowanym torem między rafami Caye Oti i Banc Crique. Po zakupach uciekaj z gorącej mariny 3,5 NM na jasny piasek pod Sainte-Anne (4 m).",
        "<strong>Grande Anse d’Arlet &amp; Anse Dufour:</strong> 16 NM na zachód wokół skały Diamant. Kotwicz na czystym piasku (5–7 m), omijając oznakowane bojami chronione łąki trawy morskiej. Bliźniacze zatoczki Anse Dufour (biały piasek) i Anse Noire (czarny piasek wulkaniczny!) dzieli jeden skalny cypel.",
        "<strong>Saint-Pierre (dla 14-dniowych tras):</strong> Bardzo wąska półka kotwiczna (7–12 m ciemnego piasku blisko brzegu) — dalej dno spada pionowo w głębię."
      ],
      ashore: [
        "<strong>Habitation Clément (Le François) &amp; Rhum J.M:</strong> Jedynym na świecie rumem z apelacją AOC jest tutejszy <em>rhum agricole</em> z czystego soku trzciny cukrowej. W Clément spacerujecie po spektakularnym parku rzeźb wśród drzew figowych i XVIII-wiecznej rezydencji kreolskiej.",
        "<strong>Snorkeling z żółwiami przy molo Anse d’Arlet:</strong> Południowa część zatoki to pewne spotkanie z pasącymi się żółwiami zielonymi oraz ławicami ryb wokół kamiennego kościółka stojącego na wprost plaży.",
        "<strong>Ruiny Teatru i Muzeum 1902 w Saint-Pierre:</strong> Poruszająca lekcja historii i geologii dla starszych dzieci (cela więzienna Cyparisa — jedynego ocalałego z wybuchu wulkanu)."
      ],
      gastro: [
        "<strong>Ti Sable (Grande Anse d’Arlet):</strong> Stoliki w piasku, wybitny tatar z tuńczyka żółtopłetwego, grillowana langusta i gorące <em>accras de morue</em>.",
        "<strong>Habitation Céron (Północ):</strong> Lunch nad dziką rzeką w cieniu 300-letniego drzewa <em>zamana</em> na dawnej plantacji kakao.",
        "<strong>Aprowizacja Le Marin:</strong> Carrefour Market z dedykowanym pomostem dla pontonów — francuskie sery Comté, bagietki, mus z kaczki i wina w cenach z Francji."
      ],
      insider: "Nie wychodź w St. Lucia Channel w niedzielne popołudnie razem z falą 40 katamaranów z Le Marin. Prześpij noc na północnym skraju Sainte-Anne (pod plażą Salines) i rusz o 06:15 rano — przejdziesz kanał w łagodniejszym porannym pasacie i będziesz pierwszy przy okienku odprawy celnej na St. Lucii."
    },
    {
      num: "02 / 18",
      slug: "isl-stlucia",
      shortName: "Saint Lucia",
      name: "Saint Lucia",
      epithet: "Czternaście wojen o „Helenę Zachodu”, fort admirała Rodneya i pionowe czopy Pitonów",
      sovereignty: "Niepodległe państwo Commonwealthu · Waluta: XCD / USD",
      gps: "Pigeon Isl. 14°05.3'N 60°57.7'W · Marigot Bay 13°57.9'N 61°01.6'W · Pitons 13°50.9'N 61°03.8'W",
      photo: "assets/st-lucia-pitons.jpg",
      lenses: ["anchorage", "history", "reef", "rum"],
      tagLabels: ["UNESCO Pitons", "Ściana Anse Chastanet", "Kuchnia z Kakao"],
      spirit: "Wyspa o najbardziej dramatycznej rzeźbie terenu na całych Małych Antylach. Brytyjczycy i Francuzi odbijali ją sobie czternaście razy — to ze szczytu Fort Rodney na Pigeon Island admirał George Rodney wypatrzył przez lunetę francuską flotę hrabiego de Grasse w kwietniu 1782 roku. Trzydzieści mil na południe pionowo z morza wyrastają na prawie 800 metrów dwa wulkaniczne monolity Gros i Petit Piton, a w głębi kaldery wciąż syczy siarkowa para.",
      specBottom: "Piasek 5 m pod Pigeon Isl. · Gęsty muł 6 m w Marigot · Pod Pitonami głębia (tylko boje!)",
      specShelter: "Marigot Bay = 100% hurricane hole; pod Pitonami silne szkwały spływowe",
      specRules: "W strefie SMMA (Anse Cochon – Soufrière – Pitons) bezwzględny zakaz kotwiczenia!",
      pilotage: [
        "<strong>Pigeon Island zamiast dusznej mariny:</strong> Po odprawie w IGY Rodney Bay rzuć kotwicę na 4–5 m czystego piasku tuż pod historyczną groblą Pigeon Island — masz tam czystą wodę do kąpieli i stałą bryzę bez komarów.",
        "<strong>Marigot Bay:</strong> Alternatywny, niezwykle malowniczy port odprawy celnej (SailClear). Wewnątrz namorzynowej laguny weź pewną boję lub miejsce przy pomoście.",
        "<strong>Boje SMMA pod Pitonami i Anse Chastanet:</strong> Dno opada tu pod kątem 45° do 60 m. Cumujesz wyłącznie na oficjalnych bojach parku SMMA ($20–$25/noc za pokwitowaniem rangera). Na noc zawsze wciągnij ponton na dawity i przypnij stalową linką z kłódką!"
      ],
      ashore: [
        "<strong>Szlak Tet Paul zamiast morderczego Gros Piton:</strong> Wejście na sam Gros Piton to 4–5 h wspinaczki w upale. Z rodziną wybierz 45-minutowy <em>Tet Paul Nature Trail</em> — łatwa ścieżka przez organiczne ogrody prowadzi na przełęcz z zapierającym dech widokiem na oba Pitony i otwarty ocean!",
        "<strong>Kąpiele błotne w kalderze Sulphur Springs &amp; Wodospad Toraille:</strong> Przyjedź przed 09:00 rano przed grupami z hoteli — naturalne mineralne błoto wulkaniczne (38°C) i zimny prysznic pod kaskadą w lesie deszczowym.",
        "<strong>Rafa Anse Chastanet:</strong> Spektakularna podwodna ściana koralowa tuż przy północnym skraju plaży — ogromne gąbki beczkowe, mureny, langusty i chromisy już od 3 metrów głębokości."
      ],
      gastro: [
        "<strong>Boucan by Hotel Chocolat (Rabot Estate):</strong> Absolutny klejnot kulinarny zawieszony na przełęczy dokładnie naprzeciwko Petit Piton! Warsztaty <em>Tree-to-Bar</em> dla dzieci oraz obłędne menu, w którym każde danie wytrawne wzbogacone jest prażonym ziarnem kakao.",
        "<strong>Dasheene at Ladera:</strong> Lunch na drewnianym tarasie zawieszonym 300 m nad rozpadliną między dwoma Pitonami.",
        "<strong>Jacques Waterfront Dining (Rodney Bay):</strong> Wyrafinowana kuchnia francusko-kreolska nad wodą."
      ],
      insider: "Zamiast tłocznego nabrzeża miejskiego w Soufrière, zatrzymaj się na noc na bojach SMMA w zacisznej zatoce Anse Cochon (pod kameralnym Ti Kaye Resort) lub bezpośrednio pod białą plażą Sugar Beach (Jalousie) między oboma Pitonami — rano obudzisz się w cieniu pionowej ściany dżungli bez jednego hałasu z miasta."
    },
    {
      num: "03 / 18",
      slug: "isl-stvincent",
      shortName: "St. Vincent",
      name: "Saint Vincent (Dziki Brzeg)",
      epithet: "Nieujarzmione kaniony dżungli, cumowanie rufą do pnia palmy i wieloryby w rowie oceanicznym",
      sovereignty: "St. Vincent i Grenadyny (SVG) · Waluta: XCD",
      gps: "Cumberland Bay 13°16.0'N 61°16.5'W · Wallilabou Bay 13°14.8'N 61°16.3'W",
      photo: "assets/st-vincent-cumberland.jpg",
      lenses: ["anchorage", "history"],
      tagLabels: ["Cumowanie do Palmy", "Delfiny & Grindwale", "Wodospady w Dżungli"],
      spirit: "Większość załóg czarterowych mija zawietrzny brzeg głównej wyspy St. Vincent z respektem w drodze na Bequię. I właśnie dlatego dla poważnego żeglarza jest to jedno z najbardziej pierwotnych przeżyć na Karaibach: nad chmurami góruje czynny wulkan La Soufrière (1234 m), strome jak w Polinezji zielone wąwozy spadają wprost do szafirowej głębiny, a pół mili od brzegu w spokojnej wodzie pływają stada grindwali, kaszalotów i setki wirujących w powietrzu delfinów.",
      specBottom: "Bardzo strome dno wulkaniczne — kotwica na 12–15 m + dwie cumy rufowe do palm!",
      specShelter: "Świetna osłona od pasatu w Cumberland Bay; całkowita cisza wiatrowa",
      specRules: "Port odprawy w Wallilabou lub wygodniej 18 NM dalej na Bequii",
      pilotage: [
        "<strong>Technika cumowania w Cumberland Bay:</strong> Dno opada tu zbyt stromo na swobodny dryf na łańcuchu. Wchodzisz powoli, rzucasz kotwicę na 12–15 m, a sprawdzony lokalny gospodarz (np. ekipa przy tawernie <em>Beni’s / Space</em>) zabiera Twoje dwie długie cumy rufowe łódką i wiąże je na brzegu do pni palm kokosowych! Stoisz jak przy kei 30 m od ściany lasu deszczowego.",
        "<strong>Strefa ciszy pod wyspą:</strong> Płynąc 1–2 mile od zachodniego brzegu St. Vincent, uważaj na nagłe przeskoki z kompletnej flauty w 22-węzłowe podmuchy z dolin górskich."
      ],
      ashore: [
        "<strong>Wodospady Dark View Falls:</strong> Wyprawa łodzią lub lokalnym busem na północ od Cumberland do dwóch 30-metrowych kaskad spadających po bazaltowych kolumnach, do których przechodzi się po wiszącym moście z bambusa.",
        "<strong>Wallilabou Bay (Plan Piratów z Karaibów):</strong> Sąsiednia zatoka, w której w 2002 roku zbudowano filmowe Port Royal do pierwszej części <em>Piratów z Karaibów</em> — fajny 45-minutowy postój dzienny na zdjęcia z dziećmi.",
        "<strong>Obserwacja waleni:</strong> Miej lornetkę na flybridge’u przez cały 18-milowy trawers wyspy — rów głębokowodny pod samym klifem to szlak migracyjny grindwali (*pilot whales*) i delfinów długoszczękich."
      ],
      gastro: [
        "<strong>Beni’s Riverside / Space Tavern (Cumberland Bay):</strong> Prosta, serdeczna kuchnia lokalna nad ujściem górskiego potoku — pieczona ryba *kingfish*, owoce chlebowca (*breadfruit* pieczony w ognisku — symbol wyspy od czasów kapitana Bligha z HMS Bounty!) i lodowate piwo Hairoun.",
        "<strong>Świeże owoce z pirog:</strong> Soczyste ananasy, papaje i kiście słodkich bananów dostarczane drewnianą łódką pod samą rufę."
      ],
      insider: "Jeśli płyniesz w pętlę P2 z powrotem na Martynikę, Cumberland Bay jest bezcennym taktycznym przystankiem nocnym: rozbija długi, 50-milowy przelot na dwa lekkie etapy i pozwala wyjść w kanał St. Vincent o 05:30 rano, zanim rozbuduje się dzienna fala pasatowa."
    },
    {
      num: "04 / 18",
      slug: "isl-bequia",
      shortName: "Bequia",
      name: "Bequia",
      epithet: "Święta wyspa karaibskich żeglarzy, rzeźbiarzy drewnianych modeli i starej promenady",
      sovereignty: "St. Vincent i Grenadyny · Port Odprawy Północnych Grenadyn",
      gps: "Admiralty Bay 13°00.5'N 61°14.4'W · Moonhole 12°58.8'N 61°15.8'W",
      photo: "assets/martinique-sainte-anne.jpg",
      lenses: ["anchorage", "history", "rum"],
      tagLabels: ["Modele Szkutnicze", "Sanktuarium Żółwi", "Lobster Pizza"],
      spirit: "Bequia ma w sobie niewymuszony urok, którego nie da się kupić za żadne pieniądze deweloperów. Od dwustu lat żyje z morza — budowano tu dwumasztowe szkunery handlowe z białego cedru, a w Port Elizabeth zamiast terminali wycieczkowych znajdziesz wąską, ukwieconą alejkę Belmont Walkway biegnącą nad samą wodą, warsztaty mistrzów strugających wierne modele jachtów oraz księgarnię marynistyczną i stragany pachnące świeżą gałką muszkatołową.",
      specBottom: "Czysty piasek 4–7 m przed Princess Margaret i Lower Bay — wzorowe trzymanie",
      specShelter: "Rozległa zatoka otwarta od zachodu; uwaga jedynie przy zimowym North Swellu",
      specRules: "Wygodna odprawa celna SVG w jednym budynku przy głównym dinghy docku",
      pilotage: [
        "<strong>Gdzie rzucić kotwicę w Admiralty Bay:</strong> Zostaw wolny środek zatoki (tor podejściowy dużych promów z Kingstown!). Najpiękniejsza, przejrzysta woda czeka po południowej stronie naprzeciwko <strong>Princess Margaret Beach</strong> (5–6 m piasku) albo pół mili dalej za skalnym cyplem w sennej <strong>Lower Bay</strong>.",
        "<strong>Zimowy swell północno-zachodni:</strong> Jeśli prognoza zapowiada wysoki *groundswell* z północy, przenieś się na noc pod północny brzeg zatoki (*Tony Gibbons / Hamilton*), gdzie cypel całkowicie wygasza falowanie."
      ],
      ashore: [
        "<strong>Sargeant Brothers Model Boat Shop (Front Street):</strong> Ręcznie rzeźbione i malowane modele tradycyjnych łodzi z Bequii oraz słynnych jachtów — pamiątka na całe życie.",
        "<strong>Old Hegg Turtle Sanctuary:</strong> Prowadzone z pasją przez emerytowanego rybaka Ortona Kinga schronisko na wietrznym północno-wschodnim brzegu, w którym dzieci poznają cykl życia zagrożonych żółwi szylkretowych.",
        "<strong>Skalne domy Moonhole:</strong> Mijając zachodni kraniec wyspy, spójrz na niezwykłe kamienne domostwa wkomponowane w gigantyczny naturalny łuk skalny bez szyb i sieci elektrycznej (widoczne wyłącznie z pokładu jachtu!)."
      ],
      gastro: [
        "<strong>Mac’s Pizza &amp; Kitchen (Belmont Walkway):</strong> Instytucja wśród żeglarzy od 40 lat — kultowa *Lobster Pizza* ze świeżym homarem na cienkim cieście pod drzewami migdałowca.",
        "<strong>Jack’s Beach Bar (Princess Margaret Beach):</strong> Elegancki, drewniany bar plażowy z idealnym tuńczykiem z grilla i widokiem na Twój katamaran stojący 60 metrów od brzegu.",
        "<strong>De Reef (Lower Bay):</strong> Niedzielny karaibski lunch boso na jednej z najpiękniejszych plaż wyspy."
      ],
      insider: "Rano przed wypłynięciem na południe wyślij jedną osobę pontonem na lokalny targ owocowo-warzywny przy porcie w Port Elizabeth oraz do małej francuskiej piekarni przy nabrzeżu — kupisz tam dojrzałe na drzewie mango, awokado wielkości melona i świeży chleb na trzy dni postoju w Tobago Cays."
    },
    {
      num: "05 / 18",
      slug: "isl-mustique",
      shortName: "Mustique",
      name: "Mustique",
      epithet: "Prywatna wyspa-ogród księżniczki Małgorzaty i Davida Bowiego — zero dronów, sto procent klasy",
      sovereignty: "St. Vincent i Grenadyny (Zarząd: The Mustique Company)",
      gps: "Britannia Bay 12°52.7'N 61°11.4'W · Skała Montezuma Shoal 12°52.6'N 61°12.5'W",
      photo: "assets/mustique-basils-bar.jpg",
      lenses: ["anchorage", "rum", "history"],
      tagLabels: ["Basil's Bar", "Żółwie Lądowe", "Macaroni Beach"],
      spirit: "Kiedy w 1958 roku Lord Glenconner kupił Mustique i zlecił teatralnemu scenografowi Oliverowi Messelowi zaprojektowanie pierwszych willi, stworzył miejsce niepodobne do żadnej innej wyspy milionerów. Nie ma tu betonowych marin, kasyn ani ogrodzonych płotami osiedli — po wąskich alejkach spacerują żółwie lądowe, na wzgórzach pasą się konie, a żeglarz z katamaranu na boi w Britannia Bay jest tu tak samo mile widzianym gościem w Basil’s Bar jak właściciel pałacu na wzgórzu.",
      specBottom: "Zakaz kotwiczenia — wyłącznie solidne białe boje Mustique Moorings",
      specShelter: "Otwarta na boczną falę z zachodu/północy (katamaran stoi znacznie stabilniej niż monohull)",
      specRules: "Opłata ok. EC$200–225 za boję pokrywa postój aż do 3 pełnych dób! Zakaz dronów.",
      pilotage: [
        "<strong>UWAGA NA MONTEZUMA SHOAL (`12°52.6'N, 61°12.5'W`)!</strong> Nieoświetlona rafa o głębokości zaledwie 0,9 metra leży dokładnie 0,7 mili na zachód od kotwicowiska Britannia Bay! Nigdy nie ścinaj kursu z Bequii prosto na Basil’s Bar — wejdź szerokim obejściem zachodnim lub czystym torem północnym przy Endeavour Point.",
        "<strong>Cumowanie:</strong> Po wejściu do Britannia Bay patrol na łodzi wskaże Ci wolną boję odpowiednią dla tonażu 50-stopowego katamaranu."
      ],
      ashore: [
        "<strong>Objazd wyspy wózkiem „Mule” na Macaroni Beach:</strong> Wypożycz przy przystani zielony terenowy wózek golfowy na 3–4 godziny. Przejedźcie obok bajkowych willi do dzikiej, oceanicznej <em>Macaroni Beach</em> z turkusowym przybojem i drewnianymi pawilonami piknikowymi w cieniu palm.",
        "<strong>Spotkania z żółwiami żabuti i końmi:</strong> Dzieci są zachwycone dzikimi żółwiami lądowymi skubiącymi trawę wzdłuż dróg prowadzących do Lagoon Bay.",
        "<strong>Mały targ rybny obok Basil’s Bar:</strong> Rano lokalni rybacy filetują tu świeżo złowione mahi-mahi i tuńczyka żółtopłetwego — najświeższa ryba na wieczorny grill na katamaranie!"
      ],
      gastro: [
        "<strong>Basil’s Bar (Britannia Bay):</strong> Ikoniczny drewniany pawilon na palach nad turkusową wodą — na tym tarasie grywał Mick Jagger, a zachody słońca i środy z muzyką bluesową na żywo są częścią żeglarskiej historii Karaibów.",
        "<strong>The Veranda at The Cotton House:</strong> Popołudniowe lody, koktajle lub wyrafinowana kolacja w zabytkowym XVIII-wiecznym kamiennym młynie cukrowym.",
        "<strong>Mała piekarnia i delikatesy w wiosce Lovell:</strong> Znakomite francuskie sery, wypieki i lód w kostkach."
      ],
      insider: "Jeśli w Britannia Bay wchodzi akurat mocniejszy zimowy rozkołys (swell), poproś patrol Mustique Moorings o skrajnie północne boje tuż pod cyplem przy Cotton House albo zrób z Mustique całodniowy przystanek (09:30–16:30) i spłyń przed zmrokiem 2 godziny z wiatrem na gładką jak stół wodę Saline Bay na Mayreau!"
    },
    {
      num: "06 / 18",
      slug: "isl-mayreau",
      shortName: "Canouan & Mayreau",
      name: "Canouan & Mayreau",
      epithet: "Jedna stroma ulica między dwoma morzami i kościółek zawieszony nad panoramą Tobago Cays",
      sovereignty: "St. Vincent i Grenadyny · Serce Archipelagu",
      gps: "Glossy Bay (Canouan) 12°42.0'N 61°19.8'W · Salt Whistle Bay 12°38.9'N 61°23.5'W · Saline Bay 12°38.1'N",
      photo: "assets/anguilla-channel.jpg",
      lenses: ["anchorage", "history", "rum"],
      tagLabels: ["Salt Whistle Bay", "Panorama 360°", "Marina Glossy Bay"],
      spirit: "Dwie sąsiadujące wyspy o biegunowo różnym charakterze. Canouan kryje na południu supernowoczesną Sandy Lane Yacht Club Marina w Glossy Bay (jedyny pełny punkt paliwowo-techniczny dla dużych katamaranów w środkowych Grenadynach), podczas gdy leżąca 5 mil dalej Mayreau nie ma nawet lotniska — jej 300 mieszkańców żyje wzdłuż jednej betonowej drogi spinającej szczyt wzgórza między dwiema bajecznymi zatokami.",
      specBottom: "Czysty biały piasek 2,5–4 m w Salt Whistle Bay oraz 4–6 m w rozległej Saline Bay",
      specShelter: "Salt Whistle Bay osłonięta odbudowanym kamiennym falochronem; Saline Bay pusta i spokojna",
      specRules: "Swobodne kotwiczenie na piasku (bez opłat parkowych poza strefą TCMP)",
      pilotage: [
        "<strong>Salt Whistle Bay (Mayreau):</strong> Wchodząc, trzymaj się środka i rzucaj kotwicę wyłącznie na jasnych łatach piasku (2,5–3,5 m — idealne dla zanurzenia katamaranu!). Kamienny wał ochronny oddzielający zatokę od Atlantyku został odbudowany w 2025/2026 roku po huraganie Beryl.",
        "<strong>Glossy Bay Marina (Canouan):</strong> Jeśli w połowie dwutygodniowego rejsu potrzebujesz uzupełnić paliwo, słodką wodę lub naładować akumulatory przy kei, Glossy Bay to najczystsza i najspokojniejsza marina między St. Lucią a Grenadą."
      ],
      ashore: [
        "<strong>Punkt widokowy za kamiennym kościółkiem na Mayreau:</strong> Obowiązkowy 20-minutowy spacer z plaży na grzbiet wyspy (najlepiej o 16:30 w miękkim świetle popołudnia). Ze skarpy za kościołem z 1930 r. widać z góry całą turkusową podkowę <em>Tobago Cays</em>, Union Island i Carriacou!",
        "<strong>Mierzeja dwóch oceanów w Salt Whistle Bay:</strong> Dzieci kąpią się w stojącej jak lustro wodzie po stronie katamaranu, po czym przechodzą 50 kroków przez gaj palmowy na wietrzną plażę atlantycką zbierać muszle i puszczać latawce."
      ],
      gastro: [
        "<strong>Dennis’ Hideaway (na wzgórzu Mayreau):</strong> Legendarny żeglarski adres z basenem i widokiem na zachód słońca — świeży homar i karaibskie curry.",
        "<strong>Robert Righteous &amp; Sons / Last Bar Before the Jungle:</strong> Kolorowe, pełne dobrej energii rastafariańskie beach-bary z grillowaną rybą i świeżym sokiem z marakui."
      ],
      insider: "Taktyka doświadczonych kapitanów: w szczycie sezonu między 15:00 a 18:00 w małej Salt Whistle Bay potrafi ścisnąć się 25 jachtów. Spędź w Salt Whistle Bay bajkowy poranek i lunch (08:30–14:30), po czym przesuń katamaran o 1 milę na południe do szerokiej Saline Bay — staniesz na 4 metrach kryształowego piasku niemal sam, a do tej samej wioski na wzgórzu dojdziesz z pomostu w 10 minut!"
    },
    {
      num: "07 / 18",
      slug: "isl-tobagocays",
      shortName: "Tobago Cays",
      name: "Tobago Cays Marine Park",
      epithet: "Cztery mile koralowej bariery na środku oceanu, pięć bezludnych wysepek i królestwo zielonych żółwi",
      sovereignty: "Park Morski St. Vincent i Grenadyn (TCMP)",
      gps: "Laguna 12°38.0'N 61°21.4'W · Wyspa Baradal 12°38.1'N 61°21.1'W · Petit Tabac 12°37.4'N 61°20.1'W",
      photo: "assets/grenadines-tobago-cays.jpg",
      lenses: ["anchorage", "reef", "rum"],
      tagLabels: ["Horseshoe Reef", "Rezerwat Żółwi Baradal", "Lobster Beach BBQ"],
      spirit: "Miejsce, dla którego żeglarze przepływają Atlantyk. Wokół na dziesiątki mil nie widać żadnego hotelu, drogi ani linii wysokiego napięcia — tylko potężny, półkolisty wał koralowca Horseshoe Reef rozbijający oceaniczne bałwany na biały pył i zamykający w swoim wnętrzu neonowo błękitną, płytką lagunę pięciu bezludnych wysp: Petit Rameau, Petit Bateau, Baradal, Jamesby oraz wysuniętej za zewnętrzną rafę wyspy Jacka Sparrowa — Petit Tabac.",
      specBottom: "Białe boje parkowe w The Cut lub kotwica na czystym piasku (2,5–4 m) za Jamesby",
      specShelter: "100% osłony od fali oceanicznej za Horseshoe Reef, ale pełny przewiew pasatu 18–22 w.!",
      specRules: "Opłata TCMP: EC$15/os. + EC$60/jacht za dobę · Zakaz połowów i kotwiczenia na trawie",
      pilotage: [
        "<strong>Wejście wyłącznie w wysokim słońcu (09:30–15:00):</strong> Wchodź północnym torem (*North Entrance*) z obserwatorem na dziobie. W okularach polaryzacyjnych biały piasek (3–4 m) świeci jasnym turkusem, a główki koralowe (0,5 m) są wyraźnie ciemnobrązowe.",
        "<strong>Katamaran wygrywa tu wszystko:</strong> Dzięki zanurzeniu 1,25–1,40 m możesz rzucić kotwicę w płytkim, szmaragdowym „basenie” tuż za wysepką <em>Jamesby</em> lub na piaszczystej łacie przed <em>Baradal</em>, gdzie głębsze jachty kilowe nie mają wstępu!",
        "<strong>Prąd przez rafę:</strong> Woda przelewająca się przez Horseshoe Reef tworzy stały prąd 1–1,5 w. na zachód — na zewnętrzną rafę zawsze płyńcie z dziećmi pontonem i dobrze zakotwiczcie ponton na piasku."
      ],
      ashore: [
        "<strong>Sanktuarium żółwi wokół Baradal:</strong> W płytkiej (1,5–2,5 m) wodzie wokół piaszczystego cypla wyspy Baradal pasą się dziesiątki całkowicie niepłochliwych zielonych żółwi morskich, żółwi szylkretowych oraz dużych płaszczek amerykańskich (*southern stingrays*).",
        "<strong>Szlak legwanów na Petit Bateau i Petit Tabac:</strong> Krótka wspinaczka na szczyt Petit Bateau odsłania widok 360° na całą podkowę rafy, a przy spokojnej pogodzie pontonem można wyskoczyć za barierę na bezludną <em>Petit Tabac</em> (plan filmowy *Piratów z Karaibów*).",
        "<strong>Drift-snorkeling po wewnętrznej krawędzi Horseshoe Reef:</strong> Bogactwo koralowców mózgowych, wachlarzy gorgonii, papugoryb i rekinów wąsatych (*nurse sharks*)."
      ],
      gastro: [
        "<strong>Tradycyjne Lobster Beach BBQ na plaży Petit Bateau (np. u Romeo’s):</strong> Zamów rano u podpływającego łódką gospodarza; wieczorem o zachodzie słońca zasiadacie z dziećmi przy drewnianych stołach na bezludnej plaży przed ogromnymi grillowanymi na łupinach kokosa homarami, czosnkowym chlebem, pieczonym plantainem i rybą mahi-mahi!"
      ],
      insider: "Zostań w Tobago Cays na pełne dwie noce. Większość pośpiesznych czarterów wpada tu o 13:00 i ucieka następnego ranka o 09:30 — pomiędzy 10:00 a 13:00 drugiego dnia cała gigantyczna laguna i żółwie przy Baradal należą niemal wyłącznie do Waszej rodziny!"
    },
    {
      num: "08 / 18",
      slug: "isl-union-mopion",
      shortName: "Union & Mopion",
      name: "Union Island, Mopion & Petit St. Vincent",
      epithet: "Muszlowa wysepka na środku rafy, dziki amfiteatr Chatham Bay i czterdziestometrowa ławica piasku na oceanie",
      sovereignty: "Południowe wrota St. Vincent i Grenadyn (Urząd celny w Clifton)",
      gps: "Clifton 12°35.7'N 61°24.9'W · Chatham Bay 12°36.1'N 61°26.9'W · Mopion 12°32.6'N 61°23.8'W",
      photo: "assets/bvi-sandy-spit.jpg",
      lenses: ["anchorage", "reef", "rum"],
      tagLabels: ["Ławica Mopion", "Dzika Chatham Bay", "Kitesurfing & Happy Isl."],
      spirit: "Wulkaniczna sylwetka Union Island nazywana jest „Tahiti Małych Antyli” z racji poszarpanych szczytów Mount Taboi (304 m). W promieniu zaledwie czterech mil morskich spotykają się tu trzy zupełnie różne światy: gwarny, kolorowy port kitesurferów w Clifton, nietknięta drogami dzika zatoka Chatham Bay po stronie zachodniej oraz leżąca na południowym wschodzie surrealistyczna piaszczysta ławica Mopion sąsiadująca z prywatną wyspą Petit St. Vincent.",
      specBottom: "Piasek 4–6 m w Chatham Bay (daj 40 m łańcucha na szkwały z gór!); boje/piasek w Clifton",
      specShelter: "Chatham Bay znakomicie chroni od fali pasatowej; Mopion wyłącznie w dzień przy dobrej pogodzie!",
      specRules: "W Clifton (przy lotnisku) wykonujesz obowiązkową odprawę WYJŚCIOWĄ z państwa SVG",
      pilotage: [
        "<strong>Clifton Harbour:</strong> Wejście między rafami dobrze widoczne w świetle dziennym. Idealne miejsce na 2–3 godziny: odprawa celna wyjściowa, uzupełnienie owoców i wody, wizyta na Happy Island.",
        "<strong>Chatham Bay (Zachodni brzeg):</strong> Ogromna, pusta podkowa pod zieloną ścianą gór — najspokojniejsze nocne kotwicowisko na Union Island (uważaj jedynie na 25-węzłowe podmuchy katabatyczne schodzące ze zboczy).",
        "<strong>Podejście pod Mopion (`12°32.6'N, 61°23.8'W`):</strong> Podchodź wyłącznie od zawietrznej (zachodniej) strony w pełnym słońcu i rzuć kotwicę na czystym piasku na 5–6 m na krótki postój dzienny."
      ],
      ashore: [
        "<strong>Ławica Mopion:</strong> Czterdziestometrowy półksiężyc olśniewająco białego koralowego piasku wystający metr nad poziom oceanu pośrodku okrągłej rafy! *(Uwaga po huraganie Beryl: słynny pojedynczy parasol ze strzechy był zdmuchnięty i bywa okresowo odbudowywany przez lokalnych żeglarzy, ale sama ławica i otaczający ją pierścień koralowców to czysty kosmos na 2-godzinny poranny przystanek!).*",
        "<strong>Happy Island &amp; Ashton Lagoon:</strong> Ręcznie usypana przez Jantiego wysepka z tysięcy muszli skrzydelnika pośrodku rafy w Clifton, skąd z bliska ogląda się skoki kitesurferów ze szkoły *JT Pro Center*."
      ],
      gastro: [
        "<strong>Sparrow’s Beach Club (Chatham Bay):</strong> Kameralny grill na dzikiej zachodniej plaży — wyśmienite ryby i zachód słońca w absolutnej ciszy.",
        "<strong>Petit St. Vincent (PSV — po uprzednim wywołaniu na VHF 16):</strong> Ekskluzywna prywatna wyspa-resort bez telewizorów i zasięgu, słynąca z bambusowych masztów z flagami do zamawiania serwisu (po odbudowie po 2024 r. warto potwierdzić dostępność restauracji plażowej *Goatie’s Bar* przez VHF)."
      ],
      insider: "Złoty schemat dnia po wyjściu z Tobago Cays: o 09:00 rano skocz 4 mile na pustą o tej porze ławicę Mopion na godzinny rodzinny snorkeling, o 11:30 przepłyń do Clifton na odprawę wyjściową i sok na Happy Island, a o 15:00 schowaj katamaran na noc w pustej, dzikiej Chatham Bay — unikniesz hałaśliwego noclegu w porcie Clifton!"
    },
    {
      num: "09 / 18",
      slug: "isl-grenada",
      shortName: "Carriacou & Grenada",
      name: "Carriacou & Grenada („Wyspa Przypraw”)",
      epithet: "Ostatni szkoccy szkutnicy drewnianych slupów, rum z koła wodnego z 1785 roku i podwodne rzeźby w cieniu kakaowców",
      sovereignty: "Państwo Grenada · Waluta: XCD / USD · Lotnisko międzynarodowe GND",
      gps: "Tyrrel Bay 12°27.2'N 61°29.3'W · Molinière 12°05.0'N 61°46.0'W · Port Louis 12°02.7'N 61°44.9'W",
      photo: "assets/grenada-stgeorges-carenage.jpg",
      lenses: ["anchorage", "reef", "rum", "history"],
      tagLabels: ["Podwodne Rzeźby", "Destylarnia z 1785 r.", "Plantacje Czekolady"],
      spirit: "Wielki finał południowego szlaku łączy dwie siostrzane wyspy jednego państwa. Małe Carriacou to kolebka karaibskiego drewnianego szkutnictwa we wsi Windward i bajkowa koralowa ławica Sandy Island. Trzydzieści mil dalej na południe wyrasta bujna, górzysta Grenada, gdzie powietrze naprawdę pachnie suszoną na słońcu gałką muszkatołową, goździkami i dzikim kakao, w dżungli skaczą małpki Mona, a ceglana kolonialna stolica St. George’s uchodzi za najurokliwsze portowe miasto całych Małych Antyli.",
      specBottom: "Piasek/muł 4–6 m w Tyrrel Bay · Boje parkowe na Sandy Isl. i Molinière · Pełna marina Port Louis",
      specShelter: "Zachodni brzeg Grenady całkowicie gładki w cieniu wysokich gór; uwaga na Kick 'em Jenny!",
      specRules: "Odprawa wejściowa do Grenady już w Tyrrel Bay na Carriacou otwiera wszystkie zatoki Grenady",
      pilotage: [
        "<strong>Tyrrel Bay &amp; Sandy Island (Carriacou):</strong> Odpraw się zaraz po wejściu w bezpiecznej, namorzynowej Tyrrel Bay, a następnie przeskocz 2 mile na dzienne białe boje parku morskiego przy śnieżnobiałej <em>Sandy Island</em>.",
        "<strong>Strefa wyłączenia Kick ’em Jenny (`12°18.0'N, 61°38.2'W`):</strong> W połowie drogi na Grenadę omiń oznaczony na mapie okrąg 1,5 km (0,81 NM) nad podmorskim wulkanem Kick ’em Jenny (trzymaj kurs 2 mile na zachód — żegluga jest tam szybka i w 100% bezpieczna).",
        "<strong>Molinière Bay → Port Louis Marina:</strong> Przy Podwodnym Parku Rzeźb w Molinière obowiązuje zakaz rzucania kotwicy — łap białe boje dla jachtów czarterowych. Dwie mile dalej wchodzisz do luksusowej <em>Camper &amp; Nicholsons Port Louis Marina</em>."
      ],
      ashore: [
        "<strong>Molinière Underwater Sculpture Park (w tym nowa instalacja Coral Carnival):</strong> Ponad 80 naturalnej wielkości rzeźb spoczywających na jasnym piasku na głębokości zaledwie 3–7 m (krąg dzieci <em>Vicissitudes</em> oraz nowe postacie w maskach karnawałowych) — niesamowity snorkeling dla całej rodziny!",
        "<strong>Belmont Estate &amp; River Antoine Rum Distillery (1785 r.):</strong> Półdniowa wycieczka z prywatnym kierowcą w głąb wyspy: w XVII-wiecznym Belmont dzieci poznają produkcję organicznej czekolady od strąka kakaowca na drzewie, a 15 minut dalej w <em>River Antoine</em> oglądacie najstarszą na Karaibach destylarnię napędzaną wielkim drewnianym kołem wodnym!",
        "<strong>Wodospady Seven Sisters / Annandale &amp; Małpki Mona:</strong> Krótki spacer w lesie mglistym Grand Etang nad jezioro kraterowe."
      ],
      gastro: [
        "<strong>BB’s Crabback (The Carenage, St. George’s):</strong> Kolacja na drewnianym balkonie nad historycznym portem wewnętrznym — kraby zapiekane w muszli z przyprawami korzennymi i widok na Fort George.",
        "<strong>Belmont Estate Plantation Restaurant:</strong> Tradycyjny kreolski lunch na werandzie wśród ogrodów kakaowych (i lody z gałką muszkatołową!).",
        "<strong>Victory Bar (Port Louis) &amp; Prickly Bay Marina:</strong> Wieczorny relaks żeglarski z muzyką steel-pan na żywo."
      ],
      insider: "Jeśli po zdaniu katamaranu w St. George’s macie wieczorny lot powrotny do Londynu lub Frankfurtu, nie czekajcie na lotnisku — zamówcie na 6 godzin lokalnego przewodnika-kierowcę na pętlę Grand Etang → Belmont Chocolate Estate → River Antoine 1785 → kąpiel na Grand Anse Beach. Zobaczycie lądowe oblicze Karaibów, jakiego nie ma żadna koralowa wysepka na północy!"
    }
  ];

  const DESTINATIONS_NORTH = [
    {
      num: "10 / 18",
      slug: "isl-stmartin",
      shortName: "St. Martin",
      name: "Saint-Martin / Sint Maarten",
      epithet: "Jedna wyspa, dwa narody bez granicy od 1648 roku i kulinarna stolica całych Karaibów",
      sovereignty: "Północ: Francja (EUR) · Południe: Niderlandy (USD/ANG)",
      gps: "Marigot 18°04.2'N 63°05.2'W · Anse Marcel 18°06.8'N 63°02.5'W · Tintamarre 18°07.1'N 62°58.7'W",
      photo: "assets/anguilla-channel.jpg",
      lenses: ["anchorage", "rum", "history", "reef"],
      tagLabels: ["Grand Case Gastronomia", "Rezerwat Tintamarre", "Most Megajachtów"],
      spirit: "Najbardziej kosmopolityczna brama Karaibów. Na przestrzeni zaledwie dziesięciu kilometrów przejeżdżasz z holenderskiego Simpson Bay — gdzie megajachty z całego świata wpływają przez otwierany most zwodzony, a samoloty schodzą do lądowania tuż nad plażą Maho — do francuskiego Marigot i Grand Case, gdzie pachnie gorącymi croissantami, w sklepach Super U leżą sery i wina prosto z paryskiego targu Rungis, a wieczorami nad zatoką dymią grille obok restauracji z francuskimi sommelierami.",
      specBottom: "Piasek 4–6 m w Grand Case i Marigot · Boje rezerwatu na Tintamarre i Rocher Créole",
      specShelter: "Anse Marcel i Laguna Simpson Bay całkowicie zamknięte od fal; uwaga na zimowy North Swell",
      specRules: "Osobne procedury odprawy po stronie francuskiej (Marigot) i holenderskiej (Simpson Bay)",
      pilotage: [
        "<strong>Anse Marcel vs Marigot:</strong> Odbierając katamaran po stronie francuskiej, Anse Marcel na północy jest cichą, butikową zatoką tuż obok rezerwatu Tintamarre; Marina Fort-Louis w Marigot leży z kolei 5 minut spacerem od francuskich piekarni i fortów.",
        "<strong>Île Tintamarre &amp; Rocher Créole:</strong> Strefa parku morskiego *Réserve Naturelle de Saint-Martin* — obowiązuje zakaz rzucania kotwicy, korzystasz wyłącznie z białych bojek parkowych (przy skale Rocher Créole wolno stać wyłącznie w dzień na snorkeling!)."
      ],
      ashore: [
        "<strong>Bezludna Île Tintamarre (3 NM od Anse Marcel):</strong> Kąpiel z dziesiątkami żółwi zielonych na podwodnych łąkach, naturalne glinki mineralne przy klifach oraz spacer z dziećmi wśród zarośniętych ruin dawnego pasa startowego z lat 40.",
        "<strong>Fort Louis nad Marigot &amp; Most Simpson Bay:</strong> Krótka poranna wspinaczka na XVIII-wieczne mury Fort Louis z panoramą na Anguillę, a po południu oglądanie z kawiarni *Sint Maarten Yacht Club* defilady 70-metrowych superjachtów przechodzących o 15:00 lub 17:00 przez wąski most zwodzony!",
        "<strong>Maho Beach:</strong> Pół godziny na plaży u progu pasa SXM — dla dzieci i nastolatków niezapomniane widowisko lotnicze."
      ],
      gastro: [
        "<strong>Bulwar Grand Case — Francuskie Bistro obok Karaibskich „Lolos”:</strong> Unikat na skalę świata: jednego wieczoru jesz wyrafinowaną kolację w *Le Pressoir* lub *L’Auberge Gourmande*, a następnego dnia lunch z grillowanego na bębnie homara i żeberek w kultowym *Talk of the Town Lolo* za ułamek ceny!",
        "<strong>Chez Fernand (Marigot):</strong> Najlepsze maślane bagietki, tarty owocowe i *pain au chocolat* na północnych Antylach."
      ],
      insider: "Nawet jeśli wybierasz rekomendowany wariant Smart-Hub N1 (45-minutowy lot Winair na Tortolę), przyleć z Europy na St. Martin dzień lub dwa wcześniej i zatrzymaj się w małym butikowym hotelu na plaży w Grand Case — dzieci odeśpią zmianę czasu we francuskim komforcie, a Wy unikniecie jakiegokolwiek stresu związanego z opóźnieniem bagażu transatlantyckiego."
    },
    {
      num: "11 / 18",
      slug: "isl-anguilla",
      shortName: "Anguilla",
      name: "Anguilla & Koralowe Cays",
      epithet: "Trzydzieści trzy plaże z białego pudru, zatoczka pod klifem Little Bay i królestwo reggae z wraków łodzi",
      sovereignty: "Brytyjskie Terytorium Zamorskie · Waluta: XCD / USD",
      gps: "Road Bay 18°12.1'N 63°05.7'W · Little Bay 18°13.5'N 63°04.2'W · Prickly Pear 18°15.9'N 63°10.4'W",
      photo: "assets/anegada-flamingos.jpg",
      lenses: ["anchorage", "reef", "rum"],
      tagLabels: ["Prickly Pear Cays", "Klif Little Bay", "Dune Preserve"],
      spirit: "Siedem mil na północ od zielonych gór St. Martin krajobraz zmienia się całkowicie: płaska, koralowo-wapienna Anguilla słynie z najjaśniejszego, chłodnego w dotyku piasku na półkuli zachodniej i świadomego zakazu wpuszczania wielkich wycieczkowców oraz kasyn. Otaczające ją od północy bezludne rafy Prickly Pear Cays i maleńka Sandy Island świecą tak intensywnym błękitem, że wyglądają z pokładu katamaranu jak namalowane akwarelą.",
      specBottom: "Czysty piasek 4–7 m w Road Bay (jedyne pewne kotwicowisko nocne!)",
      specShelter: "Road Bay świetnie chroni; wysepki zewnętrzne odsłonięte na północny swell",
      specRules: "OBOWIĄZKOWY Cruising Permit w Road Bay przed wejściem na rafy · Boje parkowe tylko 06:00–19:00!",
      pilotage: [
        "<strong>Surowe prawo Anguilla Marine Park (Nie daj się zaskoczyć!):</strong> Zanim podejdziesz pod jakąkolwiek wysepkę, musisz wejść prosto do <strong>Road Bay (Sandy Ground)</strong> na odprawę celną i wykupić *Cruising &amp; Marine Park Permit*. Patrole sprawdzają kwity codziennie!",
        "<strong>Little Bay (`18°13.5'N`):</strong> Malutka zatoczka pod pionowym klifem. <strong>100% zakazu rzucania kotwicy i zakaz nocowania!</strong> Łapiesz wyłącznie jedną z kilku białych bojek dziennych (do 19:00). Jeśli są zajęte — płyniesz dalej do Crocus Bay lub Road Bay.",
        "<strong>Prickly Pear Cays &amp; Sandy Island:</strong> Tylko białe boje dzienne (06:00–19:00), po południu powrót na spokojny nocleg na kotwicy w Road Bay."
      ],
      ashore: [
        "<strong>Little Bay o poranku:</strong> Skoki z wygrzanej słońcem skały *Pelican Rock* do przejrzystej na 15 metrów szmaragdowej wody, w której pod klifem pływają żółwie i stada kalmarów rafowych.",
        "<strong>Rafy Prickly Pear Cays:</strong> Bezludna wschodnia wysepka i piaszczysta łacha z koralowymi ogrodami pełnymi płaszczek i ustników tuż za barierą przyboju.",
        "<strong>Shoal Bay East:</strong> Dwukilometrowy łuk pudrowego, różowawo-białego piasku uznawany regularnie za najpiękniejszą plażę lądową Karaibów."
      ],
      gastro: [
        "<strong>Bankie Banx’s Dune Preserve (Rendezvous Bay):</strong> Ikoniczna, wielopoziomowa przystań muzyczna zbudowana własnoręcznie z wyrzuconych przez sztormy starych łodzi i desek — niesamowity klimat i widok na St. Martin.",
        "<strong>Roy’s Bayside Grill &amp; Elvis’ Beach Bar (Sandy Ground / Road Bay):</strong> Elvis’ Bar zbudowany jest z autentycznej drewnianej łodzi wyścigowej Anguilli ustawionej na piasku tuż przy dinghy docku!",
        "<strong>Straw Hat / Blanchard’s (Meads Bay):</strong> Wyśmienity rodzinny obiad nad samą wodą."
      ],
      insider: "Chcesz mieć sekretną zatoczkę Little Bay tylko dla swojej rodziny? Zostań na noc na kotwicy w Road Bay i odcumuj o 07:30 rano — do Little Bay masz zaledwie 2,5 mili (20 minut!). Złapiesz wolną białą boję na dwie godziny porannego pływania w zupełnej ciszy, zanim o 10:30 przypłyną pierwsze łodzie dzienne ze St. Martin."
    },
    {
      num: "12 / 18",
      slug: "isl-stbarths",
      shortName: "St. Barths",
      name: "Saint-Barthélemy (St. Barths)",
      epithet: "Szwedzkie forty Gustawa III, wulkaniczny krater Île Fourchue i dziewiczy rezerwat Colombier bez jednej drogi",
      sovereignty: "Wspólnota Zamorska Francji · Waluta: EUR · Port wolnocłowy",
      gps: "Anse de Colombier 17°55.6'N 62°52.0'W · Gustavia 17°53.9'N 62°51.2'W · Île Fourchue 17°57.5'N 62°54.5'W",
      photo: "assets/st-barths-colombier.jpg",
      lenses: ["anchorage", "history", "reef", "rum"],
      tagLabels: ["Rezerwat Colombier", "Szwedzka Gustavia", "Krater Île Fourchue"],
      spirit: "Wielu żeglarzy myśli o St. Barths wyłącznie przez pryzmat sylwestrowej parady stumetrowych jachtów miliarderów w Gustavii. Tymczasem wystarczy stanąć na boi rezerwatu przyrody w Anse de Colombier lub w zatopionym kraterze bezludnej wyspy Île Fourchue trzy mile wcześniej, by odkryć surowe, skaliste, zdumiewająco dzikie oblicze wyspy, na której prawie stuletnie rządy Szwecji (1784–1878) zostawiły kamienne forty, czerwone dachy i nieskazitelny porządek.",
      specBottom: "Białe boje rezerwatu w Colombier i Île Fourchue · Kotwica 6–10 m na zewnętrznej redzie Gustavii",
      specShelter: "Anse de Colombier idealnie osłonięta od wschodniego pasatu i pozbawiona świateł miasta",
      specRules: "W strefach czerwonych Réserve Naturelle zakaz kotwiczenia — bezpłatne/parkowe białe boje",
      pilotage: [
        "<strong>Przystanek w połowie kanału — Île Fourchue (`17°57.5'N`):</strong> Płynąc 15 NM z SXM na St. Barths, wejdź od południa w podkowę wygasłego wulkanicznego krateru Île Fourchue i złap białą boję rezerwatu na lunch i kąpiel.",
        "<strong>Anse de Colombier vs Reda Gustavii:</strong> Zewnętrzne kotwicowisko przed portem Gustavia jest otwarte na rozkołys od przepływających promów. Na spokojną noc z rodziną zawsze wybieraj białe boje rezerwatu w **Anse de Colombier** (1,5 mili na północ od Gustavii)!"
      ],
      ashore: [
        "<strong>Dzika plaża i szlak skalny Anse de Colombier:</strong> Do zatoki nie prowadzi żadna szosa — tylko 25-minutowa ścieżka wśród kaktusów i agaw z punktem widokowym obok dawnej rezydencji Davida Rockefellera. Pod katamaranem pływają żółwie, langusty i orlenie cętkowane!",
        "<strong>Szwedzka Gustavia &amp; Fort Karl / Fort Gustav:</strong> Poranny spacer czystymi uliczkami o dwujęzycznych szwedzko-francuskich tabliczkach pod latarnię Fort Gustav z panoramą na wyspy Saba i St. Eustatius.",
        "<strong>Shell Beach:</strong> Miejska plaża na południe od portu usypana w całości z milionów drobnych, wygładzonych muszelek."
      ],
      gastro: [
        "<strong>La Petite Colombe / Boulangerie Choisy (Gustavia):</strong> Prawdopodobnie najlepsze francuskie wypieki i eklery na całych Karaibach — warto podpłynąć rano pontonem przed obudzeniem dzieci!",
        "<strong>Shellona (Shell Beach) lub Le Select:</strong> Od śródziemnomorskiego szyku na plaży muszlowej po najstarszy, prosty ogródek *Le Select* z 1949 roku (legendarny *Cheeseburger in Paradise* uwielbiany przez dzieci i załogi!)."
      ],
      insider: "Złap boję w Anse de Colombier po południu na noc. Następnego ranka o 08:00 przepłyń katamaranem 15 minut na redę Gustavii na poranną kawę, świeże bagietki z Boulangerie Choisy i spacer na Fort Gustav, a o 12:30 postaw żagle — przeżyjesz cały urok St. Barths bez jednej niespokojnej, rozkołysanej nocy na redzie!"
    },
    {
      num: "13 / 18",
      slug: "isl-tortola",
      shortName: "Tortola",
      name: "Tortola & Szczyt Sage Mountain",
      epithet: "Zielone serce Wysp Dziewiczych, czterystuletnia kamienna destylarnia rumu i zatoki północnego brzegu",
      sovereignty: "Brytyjskie Wyspy Dziewicze (BVI) · Waluta oficjalna: USD!",
      gps: "Nanny Cay 18°23.9'N 64°38.1'W · Soper’s Hole 18°23.3'N 64°42.2'W · Brewers Bay 18°26.7'N 64°39.2'W",
      photo: "assets/hero-catamaran.jpg",
      lenses: ["anchorage", "rum", "history"],
      tagLabels: ["Destylarnia z XVII w.", "Soper's Hole", "Las Mglisty 523 m"],
      spirit: "Dla pośpiesznych czarterowców Tortola to tylko pomost w Road Town lub Nanny Cay. Doświadczony żeglarz wie jednak, że na jej zachodnim krańcu kryje się malownicza jak z akwareli kolonialna przystań Soper’s Hole (gdzie niegdyś krył się Czarnobrody), za północnym grzbietem w kamiennych murach od czterech stuleci dymi trzcinowa destylarnia rodziny Callwood, a szczyt Sage Mountain (523 m) porasta reliktowy las mglisty, który pamięta czasy przed Kolumbem.",
      specBottom: "Głębokie boje w Soper’s Hole (10–14 m) · Piasek/boje 4–6 m w Cane Garden i Brewers Bay",
      specShelter: "Południowy brzeg (Kanał Drake’a) zawsze bezpieczny; północny brzeg tylko bez North Swellu!",
      specRules: "W wariancie N1 (start na Tortoli) brak jakichkolwiek odpraw celnych przez cały rejs!",
      pilotage: [
        "<strong>Nanny Cay / Hodges Creek / Road Town:</strong> Perfekcyjnie zorganizowane bazy z dostawą zakupów online (*RiteWay Provisioning*) prosto do chłodni katamaranu przed Waszym przylotem z SXM.",
        "<strong>Wejście do Cane Garden Bay i Brewers Bay (Północna Tortola):</strong> Obie zatoki osłania rafa koralowa z wyraźnym głębokim przejściem pośrodku. *Żelazna reguła:* wpływaj na północny brzeg Tortoli wyłącznie wtedy, gdy nie ma zimowego północnego rozkołysu (*North Swell*)."
      ],
      ashore: [
        "<strong>Callwood Rum Distillery (Cane Garden Bay):</strong> Jedna z najstarszych nieprzerwanie działających małych gorzelni na półkuli zachodniej — zabytkowe kamienne mury porośnięte mchem i rum *Arundel* z czystego soku trzciny rosnącej tuż za płotem!",
        "<strong>Szlak Mahoniowy Sage Mountain National Park:</strong> Godzinny spacer chłodnymi kładkami w pierwotnym lesie deszczowym na dachu Wysp Dziewiczych — idealna odskocznia w upalne popołudnie.",
        "<strong>Trellis Bay &amp; Aragorn’s Studio (Beef Island):</strong> Tuż przy lotnisku EIS lokalni artyści tworzą ażurowe żelazne kule ogniste (*fireballs*), które rozpalają nad wodą w wieczory pełni księżyca."
      ],
      gastro: [
        "<strong>Pusser’s Landing (Soper’s Hole, Frenchman’s Cay):</strong> Kolonialna weranda nad samą wodą w pastelowej przystani — miejsce narodzin oficjalnego rumu brytyjskiej Royal Navy (*Pusser’s Rum*).",
        "<strong>Omar’s Fusion &amp; Myett’s (Cane Garden Bay):</strong> Świeże karaibskie owoce morza i zachód słońca prosto do oceanu pod pochylonymi palmami."
      ],
      insider: "Zanim wpłyniesz w południe do popularnej Cane Garden Bay, sprawdź, czy w porcie Road Town nie cumuje tego dnia wielki statek wycieczkowy — jeśli tak, autobusy przywiozą na plażę Cane Garden tłum turystów. Przeskocz wtedy zaledwie 1,5 mili na wschód do zielonej, dzikiej Brewers Bay: zero autobusów, cisza, pelikany i świetna rafa koralowa na środku zatoki!"
    },
    {
      num: "14 / 18",
      slug: "isl-norman-peter",
      shortName: "Norman & Peter Isl.",
      name: "Norman Island & Odrodzony Peter Island",
      epithet: "Hiszpańskie skrzynie srebra z 1750 roku, jaskinie z latarkami i wielki powrót prywatnej wyspy-ikony",
      sovereignty: "Brytyjskie Wyspy Dziewicze (Południowy Pierścień Kanału Drake’a)",
      gps: "The Bight 18°19.1'N 64°37.2'W · The Caves 18°19.9'N 64°37.7'W · Peter Isl. Sprat Bay 18°21.3'N 64°34.5'W",
      photo: "assets/norman-caves.jpg",
      lenses: ["anchorage", "reef", "history", "rum"],
      tagLabels: ["Pirackie Jaskinie", "Rafa The Indians", "Nowy Peter Isl. Resort"],
      spirit: "Godzinę żeglugi na południe od Tortoli leżą dwie bezludne lub prywatne wyspy, które definiują magię BVI. W grotach skalnych Norman Island w 1750 roku naprawdę zakopano i odnaleziono 450 tysięcy srebrnych piastrów z hiszpańskiego galeonu Nuestra Señora de Guadalupe — historia ta dotarła do Roberta Louisa Stevensona i stała się kanwą „Wyspy Skarbów”. Cztery mile na wschód rozciąga się z kolei górzysty Peter Island, gdzie w grudniu 2024 roku po siedmiu latach odbudowy triumfalnie otwarto na nowo najbardziej ekskluzywny wyspiarski Yacht Club archipelagu.",
      specBottom: " dziesiątki bojek BoatyBall i FCFS w The Bight · Czysty piasek w cichej Benures Bay i Little Harbour",
      specShelter: "The Bight i Great Harbour zamknięte od pasatu jak alpejskie jeziora — zero fali w nocy",
      specRules: "Przy The Caves i The Indians wyłącznie 90-minutowe boje dzienne National Parks Trust ($160/tydz.)",
      pilotage: [
        "<strong>The Bight (Norman Island):</strong> Ogromna, głęboko wcięta zatoka. Jeśli płyniesz z małymi dziećmi i cenisz wieczorną ciszę, wybierz boje w północno-wschodnim głębokim narożniku zatoki, z dala od zakotwiczonego po stronie południowej głośniejszego statku-baru *Willy T*.",
        "<strong>Nowa Marina &amp; Boje Sprat Bay (Peter Island):</strong> Od sezonu 2025/2026 dostępny jest zupełnie nowy basen jachtowy i boje odrestaurowanego *Peter Island Resort* (rezerwacja z wyprzedzeniem otwiera dostęp do plaży Deadman’s Beach i restauracji)."
      ],
      ashore: [
        "<strong>Wpłynięcie z latarkami do The Caves:</strong> Trzy jaskinie wyżłobione w wapiennym klifie Norman Island — skrajnie lewa sięga ponad 25 metrów w głąb skały! Zabierzcie małe latarki wodoodporne: ściany pod wodą pokryte są ognistymi gąbkami i ukrytymi w szczelinach czerwonymi hajdukami.",
        "<strong>Skalne Iglice The Indians (`18°19.9'N`):</strong> Cztery pionowe baszty skalne wystające z 10-metrowej, szafirowej wody (10 minut od jaskiń) — podwodny tunel, wachlarze gorgonii i oswojone papugoryby.",
        "<strong>Szlak Sunset Loop na Peter Island i Plaża Deadman’s Bay:</strong> Kilometrowy łuk białego piasku ocieniony setkami palm kokosowych uznawany za najpiękniejszą plażę południowego pierścienia."
      ],
      gastro: [
        "<strong>The Drake Steakhouse &amp; The Drunken Pelican (Nowy Peter Island Resort):</strong> Wielkie kulinarne wydarzenie BVI po otwarciu pod koniec 2024 r. — butikowy luksus pierwszego rzędu.",
        "<strong>Pirates Bight (Norman Island):</strong> Szeroki drewniany taras na białym piasku w głębi zatoki The Bight — świetne żebra z grilla, ryby i bezpieczna plaża dla dzieci na wprost stolika."
      ],
      insider: "Dwa sekrety starych kapitanów BVI: po pierwsze, podpłyń pod The Indians o 07:45 rano lub o 16:00 po południu, gdy wszystkie inne jachty szukają już nocnych bojek — będziesz miał najpiękniejszą rafę na wyłączność. Po drugie, jeśli marzysz o dzikiej nocy bez ani jednego światła cywilizacji, omiń The Bight i rzuć kotwicę w maleńkiej, bezludnej Little Harbour na zachodzie Peter Island albo w Benures Bay za północnym cyplem Norman Island!"
    },
    {
      num: "15 / 18",
      slug: "isl-cooper-rhone",
      shortName: "Salt, Cooper & The Dogs",
      name: "Salt Island (Wrak RMS Rhone), Cooper & The Dogs",
      epithet: "Brytyjski parowiec pocztowy z 1867 roku na siedmiu metrach, 280 rumów i bezludne kaniony The Dogs",
      sovereignty: "Brytyjskie Wyspy Dziewicze · Park Morski RMS Rhone",
      gps: "Wrak RMS Rhone 18°22.0'N 64°32.2'W · Cooper Isl. 18°23.1'N 64°30.8'W · George Dog 18°29.5'N 64°27.5'W",
      photo: "assets/bvi-rms-rhone.jpg",
      lenses: ["anchorage", "reef", "rum", "history"],
      tagLabels: ["Wrak RMS Rhone 1867", "280 Rumów & Gelato", "Rafa Bronco Billy"],
      spirit: "W promieniu kilku mil spotykają się tu dramatyczna wiktoriańska historia morska i nowoczesny, kameralny eko-luksus. Przy skalistym przylądku Salt Island (wyspy, której mieszkańcy przez wieki płacili królowej brytyjskiej czynsz w wysokości jednego worka soli rocznie!) spoczywa w przejrzystej wodzie żelazny szkielet parowca RMS Rhone zniszczonego przez huragan w 1867 r. Milę dalej w Manchioneel Bay na Cooper Island działa zasilany energią słoneczną rodzinny resort z własną lodziarnią i największą na Wyspach Dziewiczych kolekcją rumów.",
      specBottom: "Cooper Isl.: 100% zakaz kotwiczenia (trawa morska!) — wyłącznie 30 bojek BoatyBall!",
      specShelter: "Manchioneel Bay spokojna w standardowym pasacie; przy wietrze z południa lekki przybój",
      specRules: "Przy wraku RMS Rhone i wysepkach The Dogs osobne boje dzienne National Parks dla snorkelerów",
      pilotage: [
        "<strong>Wyścig o boję na Cooper Island:</strong> Ze względu na ochronę podwodnych łąk, na których żerują żółwie zielone, w Manchioneel Bay nie wolno rzucać kotwicy. Nastaw alarm na 06:58 i punktualnie o **07:00 rano** kliknij rezerwację pomarańczowej boi w aplikacji *BoatyBall* ($70).",
        "<strong>Cumowanie nad wrakiem RMS Rhone (Lee Bay, Salt Island):</strong> Nie bierz czerwonych bojek nurkowych nad głębokim dziobem — dla katamaranu i rodzinnego snorkelingu wybierz białe boje bliżej brzegu naprzeciwko płytkiej części rufowej!"
      ],
      ashore: [
        "<strong>Snorkeling nad gigantyczną śrubą RMS Rhone (5–9 m głębokości!):</strong> W krystalicznej wodzie bez żadnej butli nurkowej dzieci widzą z powierzchni porośnięte żółtymi i fioletowymi gąbkami żelazne wręgi, wał napędowy oraz potężną czterołopatową śrubę parowca sprzed 160 lat!",
        "<strong>Bezludny archipelag The Dogs (George Dog — Bronco Billy):</strong> Cztery mile na północny wschód od Cooper Island leżą skaliste wysepki *Great Dog, George Dog i West Dog*. Zatoczka *Bronco Billy* na północno-zachodnim cyplu George Dog kryje spektakularne podwodne łuki i najzdrowsze koralowce łosiowe w tej części BVI!",
        "<strong>Strefa Ciemnego Nieba i Żółwie na Cooper Island:</strong> Po południu pływanie z żółwiami i płaszczkami tuż pod dziobem katamaranu, a w nocy obserwacja Drogi Mlecznej."
      ],
      gastro: [
        "<strong>Cooper Island Ice Cream Parlor &amp; Coffee House:</strong> Prawdziwe rzemieślnicze włoskie gelato i mrożona kawa na drewnianym molo — absolutny hit każdego dziecka na BVI.",
        "<strong>Cooper Island Rum Bar &amp; Microbrewery:</strong> Kolekcja ponad 280 unikalnych rumów z całego basenu Morza Karaibskiego oraz świeże piwo warzone na miejscu przy użyciu wody z odsalarki solarnej!"
      ],
      insider: "Jeśli o 07:01 zabraknie już bojek BoatyBall na Cooper Island, nie martw się ani chwili: stań rano nad wrakiem RMS Rhone, zjedz po drodze lunch i zanurkuj na bezludnej rafie Bronco Billy przy wysepkach The Dogs, a na wieczór wejdź 2 mile dalej na pewne miejsce w Spanish Town lub Leverick Bay na Virgin Gordzie!"
    },
    {
      num: "16 / 18",
      slug: "isl-virgingorda",
      shortName: "Virgin Gorda",
      name: "Virgin Gorda: The Baths & Laguna North Sound",
      epithet: "Przedhistoryczna katedra z granitowych głazów na południu i zamknięte rafami wodne imperium na północy",
      sovereignty: "Brytyjskie Wyspy Dziewicze (Klejnot Koronny Archipelagu)",
      gps: "The Baths 18°25.8'N 64°26.7'W · Saba Rock / BEYC 18°30.2'N 64°21.5'W · Oil Nut Bay 18°30.3'N 64°19.8'W",
      photo: "assets/bvi-the-baths.jpg",
      lenses: ["anchorage", "reef", "rum", "history"],
      tagLabels: ["Granitowe Groty The Baths", "Bitter End & Saba Rock", "Restauracja Nova"],
      spirit: "Virgin Gorda (nazwana przez samego Krzysztofa Kolumba w 1493 roku) to tak naprawdę dwa odrębne światy na jednej wyspie. Jej południowy kraniec to geologiczny cud świata The Baths — spiętrzone na białym piasku granitowe głazy o średnicy kilkunastu metrów tworzące podziemny labirynt świetlistych, szmaragdowych jeziorek. Północny kraniec wyspy rozlewa się natomiast w wielką, osłoniętą ze wszystkich stron barierą koralową lagunę North Sound (Gorda Sound), w której narodziła się kultura luksusowych klubów jachtowych BVI.",
      specBottom: "The Baths: wyłącznie boje dzienne! · North Sound: 100+ pewnych bojek (BEYC, Saba, Leverick) i mariny",
      specShelter: "The Baths otwarte na zachodni swell (tylko dzień!); North Sound to zamknięta twierdza na każdą pogodę",
      specRules: "Przy The Baths zakaz dobijania pontonem na piasek — przypinasz ponton do pływającej liny 30 m od plaży!",
      pilotage: [
        "<strong>Zasada liny pontonowej przy The Baths &amp; Devil’s Bay:</strong> Po złapaniu białej boi National Parks podchodzisz pontonem do pływającej liny z pływakami (*dinghy line*), wpinasz cumę karabińczykiem i ostatnie 30 m dopływasz z dziećmi wpław do brzegu (dzięki temu żaden silnik nie zagraża kąpiącym się dzieciom!).",
        "<strong>Wejście do North Sound i Deep Bay (Oil Nut Bay):</strong> Główny tor wejściowy przy *Colquhoun Reef* obok Prickly Pear Island jest głęboki i świetnie oznakowany; dalszy przeskok na wschód pod *Oil Nut Bay* wykonuj przy wysokim słońcu na widoczność między łatami rafy."
      ],
      ashore: [
        "<strong>Przejście podziemnym labiryntem z The Baths do Devil’s Bay:</strong> Trzydziestominutowy szlak po drewnianych drabinkach, linach i przez płytkie skalne sadzawki rozświetlone snopami słońca jak w gotyckiej katedrze (koniecznie załóżcie lekkie buty do wody!).",
        "<strong>Karmienie metrowych tarponów o 17:00 przy Saba Rock:</strong> Codzienny wieczorny rytuał na maleńkiej wysepce pośrodku North Sound, podczas którego srebrne tarpony wyskakują nad wodę tuż przed oczami dzieci.",
        "<strong>Wodne centrum Bitter End Yacht Club (BEYC) &amp; Ruiny Kopalni Miedzi:</strong> Wypożyczalnia eFoili, Hobie Catów i wing-foili w odbudowanym BEYC oraz XIX-wieczne kamienne kominy kopalni *Copper Mine Point* nad dzikim klifem wschodnim."
      ],
      gastro: [
        "<strong>CocoMaya (Spanish Town):</strong> Najbardziej stylowa restauracja plażowa Virgin Gordy — stoliki między granitowymi głazami, ognisko na plaży i wyśmienite dania fusion do dzielenia dla całej rodziny.",
        "<strong>Nova Overwater Restaurant (Oil Nut Bay, Deep Bay):</strong> Luksusowy taras zawieszony bezpośrednio nad turkusową płytką laguną z basenem i hamakami w wodzie.",
        "<strong>Hog Heaven Bar &amp; Grill:</strong> Taksówką z Leverick Bay na szczyt góry — najlepsze żeberka na wyspie i panorama 300 m w dół na wszystkie rafy North Sound oraz Necker Island!"
      ],
      insider: "Jak uniknąć 300 turystów w The Baths? Nocuj blisko (w marinie Spanish Town lub na Cooper Island) i złap boję przy Devil’s Bay o **07:15 rano**! Wejdziecie w granitowe groty jako pierwsi ludzie tego dnia, gdy ukośne poranne słońce maluje wodę w jaskiniach na złoto-turkusowo, a o 10:15 — kiedy przypływają pierwsze promy wycieczkowe — będziecie już pod pełnymi żaglami w drodze do laguny North Sound!"
    },
    {
      num: "17 / 18",
      slug: "isl-anegada",
      shortName: "Anegada",
      name: "Anegada („Zatopiona Wyspa”)",
      epithet: "Koralowy atol ośmiu metrów nad oceanem, trzysta wraków na Horseshoe Reef, różowe flamingi i góry muszli Arawaków",
      sovereignty: "Brytyjskie Wyspy Dziewicze (14 NM na północ od Virgin Gordy)",
      gps: "Pława podejściowa 18°41.6'N 64°23.3'W · Kotwicowisko Setting Point 18°43.3'N 64°23.0'W",
      photo: "assets/anegada-flamingos.jpg",
      lenses: ["anchorage", "reef", "rum", "history"],
      tagLabels: ["Różowe Flamingi", "300 Wraków Horseshoe Reef", "Homar z Beczki"],
      spirit: "Anegada jest innym światem. Gdy oddalasz się z North Sound na północ, wulkaniczne góry zostają za rufą, a przed dziobem przez długi czas widać wyłącznie błękit nieba — aż nagle z morza wyrasta pas zielonych sosen australijskich na płaskim koralowym atolu wznoszącym się ledwie osiem metrów nad wodę. Otaczająca wyspę osiemnastomilowa Horseshoe Reef posłała na dno ponad trzysta historycznych żaglowców, a na lądzie czekają dwudziestokilometrowe, absolutnie puste plaże, stada dzikich flamingów i najlepszy grillowany homar na półkuli północnej.",
      specBottom: "Płatne boje lub piasek 2,3–3,2 m w Setting Point (uwaga na pojedyncze główki koralowe!)",
      specShelter: "Dobra osłona na zawietrznej w standardowym pasacie; nie płyń przy wietrze >25 w. lub North Swellu",
      specRules: "Podejście wyłącznie oznakowanym torem pław · Na Anegadę dzisiaj zezwalają już prawie wszystkie floty!",
      pilotage: [
        "<strong>Precyzyjne wejście torem pław do Setting Point:</strong> Nigdy nie ścinaj zakrętu przez płytką ławicę *Coral Bank* na zachód od Pomato Point! Idź kursem 355° z North Sound prosto na zewnętrzną boję podejściową (`18°41.6'N, 64°23.3'W`), a dalej ściśle między zielonymi i czerwonymi pławami. Płytkie zanurzenie katamaranu (1,25–1,40 m) daje tu pełen zapas bezpieczeństwa.",
        "<strong>Zamów homara zaraz po rzuceniu cumy!</strong> Na Anegadzie restauracje wyławiają homary pod konkretną liczbę wieczornych gości — wywołaj wybrany lokal na VHF 16 lub podejdź o 13:00 zarezerwować stolik na 19:00."
      ],
      ashore: [
        "<strong>Safari otwartym Mini-Moke do Słonych Stawów Flamingów:</strong> Tuż przy pomoście wypożyczacie kolorowy, otwarty samochód plażowy. Z drewnianego pomostu obserwacyjnego przy *Flamingo Pond* oglądacie stada dzikich różowych flamingów karaibskich, a w miasteczku *The Settlement* — rzadkie endemiczne legwany skalne (*Cyclura pinguis*).",
        "<strong>Bezkresne laguny Loblolly Bay &amp; Cow Wreck Beach:</strong> Po północnej stronie atolu zewnętrzna rafa zatrzymuje falę oceanu 150 m od brzegu, tworząc płytki jak basen, krystaliczny pas pełen koralowych ogrodów i muszli.",
        "<strong>Prehistoryczne Góry Muszli (East End Conch Mounds):</strong> Wyprawa płaskodenną łodzią na wschód wyspy do gigantycznych kopców usypanych z milionów muszli skrzydelnika przez Indian Arawaków przed wiekami!"
      ],
      gastro: [
        "<strong>The Wonky Dog / Anegada Reef Hotel / Potter’s by the Sea:</strong> Rytuał wyspy — ogromny karaibski homar kolczasty (*spiny lobster*) rozkrojony na pół i pieczony na otwartym ogniu w przeciętych stalowych beczkach nad samym brzegiem morza, podawany z gorącym masłem czosnkowo-limonkowym!",
        "<strong>Cow Wreck Beach Bar &amp; Big Bamboo (Loblolly):</strong> Leniwy lunch boso na północnym końcu świata."
      ],
      insider: "Większość jachtów przypływa na Anegadę około 13:00 i ucieka już o 09:30 rano. Wypłyń z North Sound o 07:30 rano — o 09:45 będziesz już na Anegadzie, dostaniesz najlepsze otwarte auto Mini-Moke przy kei i spędzisz pełny, niespieszny dzień na pustym wschodnim krańcu Loblolly Bay (Flash of Beauty), gdzie nie ma dosłownie żywej duszy!"
    },
    {
      num: "18 / 18",
      slug: "isl-jostvandyke",
      shortName: "Jost Van Dyke & Sandy Spit",
      name: "Guana, Sandy Spit & Jost Van Dyke",
      epithet: "Bezludna obręcz piasku z kreskówki, naturalne skalne jacuzzi Bubbly Pool i kolebka koktajlu Painkiller",
      sovereignty: "Brytyjskie Wyspy Dziewicze (Zachodnie Skrzydło)",
      gps: "Monkey Point 18°27.9'N 64°34.3'W · Sandy Spit 18°27.0'N 64°42.5'W · Great Harbour 18°26.5'N 64°45.1'W",
      photo: "assets/bvi-sandy-spit.jpg",
      lenses: ["anchorage", "reef", "rum"],
      tagLabels: ["Wysepka Sandy Spit", "Jacuzzi Bubbly Pool", "Soggy Dollar & Foxy's"],
      spirit: "Nazwana na cześć XVII-wiecznego holenderskiego korsarza Josta Van Dyk’a wyspa liczy niespełna trzystu stałych mieszkańców, a główną ulicą jej stolicy w Great Harbour jest do dziś czysty, ciepły piasek plaży! U jej wschodniego podnóża rozsypały się maleńkie, niezamieszkane klejnoty — darowana parkom narodowym przez Rockefellerów Sandy Cay oraz mikroskopijna Sandy Spit — podczas gdy za zachodnim przylądkiem lśni White Bay, gdzie w latach 70. narodził się najsłynniejszy żeglarski napój Karaibów.",
      specBottom: "Boje BoatyBall w Great Harbour i Diamond Cay · Piasek 4–6 m w White Bay i przy Sandy Spit",
      specShelter: "Great Harbour bezpieczny na każdą noc; White Bay i Sandy Spit omijaj przy zimowym North Swellu!",
      specRules: "Przy Monkey Point (Guana) i Sandy Cay białe boje dzienne National Parks (zakaz kotwiczenia na rafie)",
      pilotage: [
        "<strong>Przejście przez rafę do White Bay:</strong> Całą zatokę zamyka płytka bariera koralowa z jednym wyraźnym, głębokim na 4–5 m wejściem pośrodku (na wprost restauracji *Hendo’s Hideout*). Wchodź wyłącznie w dzień przy dobrej widoczności, a na noc **zawsze** przestaw katamaran 1 milę na wschód na pewną boję w całkowicie osłoniętym **Great Harbour**!",
        "<strong>Diamond Cay (Wschodni JVD):</strong> Wygodne pole bojek tuż obok Sandy Spit, Sandy Cay i wejścia na ścieżkę do Bubbly Pool."
      ],
      ashore: [
        "<strong>Naturalne skalne jacuzzi — The Bubbly Pool (Little Jost Van Dyke):</strong> Dziesięć minut spacerem od przystani *Foxy’s Taboo* w Diamond Cay. Fala z otwartego Atlantyku przeciska się tu przez wąskie skalne wrota do płytkiej, piaszczystej niecki, zamieniając ją co kilkanaście sekund w pieniące się, naturalne jacuzzi — dzieci nie chcą stąd wychodzić przez dwie godziny!",
        "<strong>Sandy Spit &amp; Ścieżka Botaniczna Sandy Cay:</strong> Dopłynięcie wpław do 40-metrowej bezludnej wysepki Sandy Spit (którą obiega się boso w 90 sekund!) oraz spacer wśród palm i kaktusów na sąsiedniej Sandy Cay.",
        "<strong>Monkey Point (Guana Island):</strong> Najpłytsze i najbardziej spektakularne ławice oswojonych ryb koralowych i żółwi po drodze na Jost Van Dyke."
      ],
      gastro: [
        "<strong>Soggy Dollar Bar &amp; Hendo’s Hideout (White Bay):</strong> Dopływasz wpław z katamaranu na białą plażę — dla dzieci gęsty ananasowo-kokosowy *Virgin Painkiller* ze świeżą gałką muszkatołową i gry plażowe pod palmami, a sto metrów obok u *Hendo’s* wyśmienity, butikowy lunch (tacos z tuńczykiem i ceviche w cieniu mahoniowej werandy).",
        "<strong>Foxy’s Tamarind Bar &amp; Corsairs (Great Harbour):</strong> Spotkanie z legendarnym gospodarzem Foxy’m Callwoodem przy muzyce gitary akustycznej i kolacja boso na piasku."
      ],
      insider: "Zamiast pchać się o 13:30 do zatłoczonej łodziami motorowymi z USVI zatoki White Bay, zakotwicz najpierw o 08:30 rano przy całkowicie pustej o świcie wysepce Sandy Spit i odwiedź z dziećmi Bubbly Pool, a do White Bay wpłyń dopiero o **15:30 po południu**, gdy łodzie jednodniowe odpływają na St. Thomas — plaża przed Soggy Dollar pustoszeje w oczach i macie najpiękniejsze złote światło dnia!"
    }
  ];

  /* 18 Custom Harbour Pilotage Micro-Charts (Doyle Cruising Guide Blueprint Style) */
  const PILOT_SKETCHES = {
    "isl-martynika": {
      harbour: "Sainte-Anne & Tor Le Marin",
      note: "Tor IALA-B: czerwona pława po PRAWEJ przy wejściu! Kotwicz na 4m piasku pod Sainte-Anne.",
      land: "M150,10 L215,10 L215,150 L155,150 Q135,115 162,88 Q182,65 148,42 Z",
      reef: "M78,28 Q105,34 108,52 Q88,60 74,44 Z",
      sand: [122, 112, 28, 22],
      track: "M18,75 L105,68 L124,108",
      anch: [124, 110, "4m Piasek"],
      hazard: [88, 24, "Rafa Caye Oti (IALA-B)"],
      wind: "ENE 18w"
    },
    "isl-stlucia": {
      harbour: "Boje SMMA między Pitonami",
      note: "Dno spada do 60m pod kątem 45° — 100% zakaz kotwiczenia, wyłącznie boje SMMA!",
      land: "M145,8 L215,8 L215,152 L140,152 Q168,118 166,78 Q165,42 145,8 Z",
      reef: "M134,15 L152,15 L164,145 L136,145 Z",
      sand: [124, 80, 18, 34],
      track: "M25,35 Q78,68 122,78",
      anch: [122, 78, "Boje SMMA"],
      hazard: [152, 42, "Gros & Petit Piton (szkwały!)"],
      wind: "Katabat. 25w"
    },
    "isl-stvincent": {
      harbour: "Cumberland Bay (Cuma do Palmy)",
      note: "Stromy stok wulkaniczny: rzuć kotwicę na 14m i podaj dwie cumy rufowe do pni palm!",
      land: "M125,8 L215,8 L215,152 L120,152 Q178,118 176,78 Q175,38 125,8 Z",
      reef: "",
      sand: [145, 80, 24, 24],
      track: "M24,80 L142,80 L174,80",
      anch: [142, 80, "14m + Cuma"],
      hazard: [122, 26, "Stromy kanion dżungli"],
      wind: "Cisza / Spływ"
    },
    "isl-bequia": {
      harbour: "Admiralty Bay & Princess Margaret",
      note: "Zostaw środek zatoki dla promów! Stawaj po płd. stronie na 5m piasku pod Princess Margaret.",
      land: "M95,10 L215,10 L215,150 L85,150 Q115,126 156,118 Q182,80 155,40 Q120,28 95,10 Z",
      reef: "M76,128 Q98,125 104,142 L78,146 Z",
      sand: [138, 104, 26, 17],
      track: "M18,82 L112,84 L138,104",
      anch: [138, 104, "5.5m Piasek"],
      hazard: [92, 66, "Tor promu (nie kotwiczyć!)"],
      wind: "ENE 18w"
    },
    "isl-mustique": {
      harbour: "Britannia Bay & Montezuma Shoal",
      note: "UWAGA: 0.7 NM na zachód leży nieoświetlona rafa Montezuma Shoal (0.9m)! Omiń szeroko.",
      land: "M148,14 L208,14 L205,146 L142,146 Q162,102 158,76 Q155,44 148,14 Z",
      reef: "M52,66 Q72,60 76,78 Q62,88 48,76 Z",
      sand: [132, 78, 18, 28],
      track: "M22,22 Q95,24 130,74",
      anch: [132, 78, "Boje Mustique"],
      hazard: [64, 54, "▲ MONTEZUMA 0.9m!"],
      wind: "E 18–22w"
    },
    "isl-mayreau": {
      harbour: "Salt Whistle Bay vs Saline Bay",
      note: "Rano kąpiel na 3m w Salt Whistle, a przed tłokiem o 15:00 skok 1 NM na pustą Saline Bay!",
      land: "M138,18 L195,18 Q175,78 188,144 L128,144 Q156,116 154,82 Q132,52 138,18 Z",
      reef: "M118,16 Q136,16 136,30 L118,28 Z",
      sand: [126, 46, 18, 14],
      track: "M34,36 L124,46 L96,92 L134,118",
      anch: [134, 118, "Saline 4.5m"],
      hazard: [106, 44, "Salt Whistle 3m"],
      wind: "ENE 20w"
    },
    "isl-tobagocays": {
      harbour: "Laguna za Horseshoe Reef",
      note: "Wchodź w słońcu (North Entrance)! Zanurzenie katamaranu 1.3m wpuszcza na piasek za Jamesby.",
      land: "M102,56 L118,56 L116,74 L100,72 Z M105,86 L122,86 L120,104 L104,102 Z",
      reef: "M92,20 Q188,26 192,86 Q186,140 98,144 Q168,124 170,84 Q168,42 92,20 Z",
      sand: [136, 84, 24, 34],
      track: "M35,18 L92,38 L134,84",
      anch: [134, 84, "Laguna 2.8m"],
      hazard: [152, 20, "Horseshoe Reef + Żółwie"],
      wind: "Prąd W 1.2w"
    },
    "isl-union-mopion": {
      harbour: "Dzika Chatham Bay & Ławica Mopion",
      note: "Odprawa w Clifton, ale na noc uciekaj na zachód do górzystej Chatham Bay (40m łańcucha!).",
      land: "M118,20 L205,24 L200,140 L115,138 Q155,108 154,78 Q152,48 118,20 Z",
      reef: "M36,112 Q54,106 58,122 Q44,132 34,120 Z",
      sand: [128, 78, 22, 28],
      track: "M28,78 L126,78",
      anch: [126, 78, "Chatham 5m"],
      hazard: [58, 102, "Mopion (tylko w dzień)"],
      wind: "Szkwały 26w"
    },
    "isl-grenada": {
      harbour: "Molinière Park & Port Louis",
      note: "Omiń okrąg 1.5 km Kick 'em Jenny! W Molinière białe boje nad rzeźbami, finał w Port Louis.",
      land: "M145,10 L215,10 L215,150 L132,150 Q162,120 144,98 Q165,68 145,10 Z",
      reef: "M44,24 Q64,20 66,38 Q50,44 42,32 Z",
      sand: [126, 62, 16, 18],
      track: "M24,52 L124,62 L144,118",
      anch: [124, 62, "Boje Rzeźby"],
      hazard: [62, 18, "Kick 'em Jenny 1.5km"],
      wind: "Cień gór 12w"
    },
    "isl-stmartin": {
      harbour: "Anse Marcel & Rezerwat Tintamarre",
      note: "Anse Marcel daje 100% ciszy na północy; 3 NM dalej na Tintamarre wyłącznie białe boje parku!",
      land: "M20,105 Q78,86 135,102 L155,148 L20,148 Z",
      reef: "M154,28 L194,24 L198,44 L156,46 Z",
      sand: [82, 86, 22, 13],
      track: "M82,88 Q115,55 162,48",
      anch: [162, 48, "Boje Żółwie"],
      hazard: [82, 74, "Anse Marcel Marina"],
      wind: "ENE 16w"
    },
    "isl-anguilla": {
      harbour: "Road Bay vs Klif Little Bay",
      note: "Najpierw odprawa i Permit w Road Bay! W Little Bay i Prickly Pear zakaz kotwicy (boje do 19:00).",
      land: "M35,112 L208,92 L208,148 L35,148 Z",
      reef: "M46,28 L88,26 L86,42 L46,42 Z",
      sand: [95, 92, 28, 15],
      track: "M22,74 L94,90 L164,84",
      anch: [94, 90, "Road Bay 5m"],
      hazard: [164, 70, "Little Bay (zakaz kotw.!)"],
      wind: "E 16w"
    },
    "isl-stbarths": {
      harbour: "Rezerwat Anse de Colombier",
      note: "Zamiast rozkołysanej redy Gustavii bierz białe boje rezerwatu w dzikiej podkowie Colombier!",
      land: "M96,18 L210,18 L210,144 L98,144 L98,116 Q165,110 165,80 Q164,48 96,44 Z",
      reef: "M82,18 L98,18 L98,44 L84,38 Z",
      sand: [134, 80, 26, 24],
      track: "M22,80 L132,80",
      anch: [132, 80, "Boje Parku"],
      hazard: [115, 16, "Brak dróg = 100% ciszy"],
      wind: "Osłona E"
    },
    "isl-tortola": {
      harbour: "Soper’s Hole & Dzika Brewers Bay",
      note: "Gdy w Road Town stoi wycieczkowiec, omiń Cane Garden i wejdź przez przerwę w rafie do Brewers Bay!",
      land: "M20,104 L208,104 L208,150 L20,150 Z",
      reef: "M32,68 L94,68 L94,76 L32,76 Z M134,68 L196,68 L196,76 L134,76 Z",
      sand: [114, 92, 28, 12],
      track: "M114,20 L114,90",
      anch: [114, 90, "Brewers 5m"],
      hazard: [64, 58, "Przerwa w rafie (bez Swellu!)"],
      wind: "ENE 15w"
    },
    "isl-norman-peter": {
      harbour: "Norman: The Bight & The Caves",
      note: "Przy jaskiniach The Caves i The Indians białe boje 90-min; nocleg w głębi The Bight lub Benures Bay.",
      land: "M75,20 L208,20 L208,146 L68,146 L72,118 Q168,108 168,78 Q165,46 75,42 Z",
      reef: "M30,42 L48,42 L48,56 L30,56 Z",
      sand: [142, 80, 24, 20],
      track: "M22,82 L68,108 L142,80",
      anch: [142, 80, "BoatyBall"],
      hazard: [54, 134, "The Caves (latarki!)"],
      wind: "Fala 0.3m"
    },
    "isl-cooper-rhone": {
      harbour: "Śruba RMS Rhone & Manchioneel Bay",
      note: "Rano snorkeling nad płytką rufą RMS Rhone (5–9m), o 07:00 rezerwacja 1 z 30 bojek na Cooper Isl.!",
      land: "M154,16 L210,16 L210,146 L152,146 Q170,104 166,76 Q164,45 154,16 Z",
      reef: "M42,86 L82,76 L86,92 L46,100 Z",
      sand: [136, 78, 17, 28],
      track: "M24,52 L66,82 L134,78",
      anch: [134, 78, "30 Bojek!"],
      hazard: [64, 68, "Wrak Rhone (rufa 6m)"],
      wind: "Zakaz kotw."
    },
    "isl-virgingorda": {
      harbour: "The Baths (07:15!) & North Sound",
      note: "Pod The Baths przypnij ponton do liny pływakowej o 07:15 rano; na noc bezpieczna twierdza North Sound.",
      land: "M148,14 L212,14 L212,148 L146,148 Q162,98 154,78 Q162,48 148,14 Z",
      reef: "M132,52 L144,52 L144,112 L132,112 Z",
      sand: [108, 80, 20, 28],
      track: "M24,80 L106,80",
      anch: [106, 80, "Boje Dzienne"],
      hazard: [125, 42, "Lina pontonowa (wpław 30m)"],
      wind: "Start 07:15!"
    },
    "isl-anegada": {
      harbour: "Tor IALA-B Setting Point (Anegada)",
      note: "Płaski atol + 300 wraków na Horseshoe Reef! Wchodź ściśle torem pław (czerwona po PRAWEJ!).",
      land: "M24,18 L204,18 L204,48 Q115,56 24,46 Z",
      reef: "M142,66 Q198,84 206,144 L176,146 Q168,98 134,82 Z",
      sand: [106, 68, 28, 15],
      track: "M82,148 L96,104 L106,68",
      anch: [106, 68, "2.6m Piasek"],
      hazard: [148, 118, "Horseshoe Reef + Główki"],
      wind: "IALA-B Tor!"
    },
    "isl-jostvandyke": {
      harbour: "Przesmyk White Bay & Great Harbour",
      note: "Do White Bay wchodź czystą przerwą w środku rafy o 15:30; na noc zawsze za cypel do Great Harbour!",
      land: "M18,14 L208,14 L208,64 Q165,36 135,62 Q88,36 52,64 L18,64 Z",
      reef: "M22,86 L56,86 L56,94 L22,94 Z M88,86 L124,86 L124,94 L88,94 Z",
      sand: [72, 68, 20, 13],
      track: "M72,142 L72,68 M72,118 L166,108 L166,64",
      anch: [166, 66, "Noc: Great H."],
      hazard: [72, 106, "Wejście White Bay (dzień)"],
      wind: "Bez Swellu"
    }
  };

  function buildPilotSketchHtml(slug) {
    const sk = PILOT_SKETCHES[slug];
    if (!sk) return "";
    const reefSvg = sk.reef
      ? '<path d="' + sk.reef + '" fill="rgba(249,115,22,0.28)" stroke="#fb923c" stroke-width="1.2" stroke-dasharray="3 2" />'
      : "";
    const sandSvg = sk.sand
      ? '<ellipse cx="' + sk.sand[0] + '" cy="' + sk.sand[1] + '" rx="' + sk.sand[2] + '" ry="' + sk.sand[3] + '" fill="rgba(45,212,191,0.22)" stroke="rgba(94,234,212,0.55)" stroke-dasharray="3 3" />'
      : "";

    return (
      '<div class="pilot-sketch-box">' +
        '<div class="pilot-sketch-head"><span>Szkic Locyjny</span><span>' + sk.wind + '</span></div>' +
        '<svg class="pilot-sketch-svg" viewBox="0 0 220 156" role="img" aria-label="Szkic locyjny kotwicowiska ' + sk.harbour + '">' +
          '<line x1="0" y1="52" x2="220" y2="52" stroke="rgba(125,211,252,0.08)" stroke-dasharray="2 3" />' +
          '<line x1="0" y1="104" x2="220" y2="104" stroke="rgba(125,211,252,0.08)" stroke-dasharray="2 3" />' +
          sandSvg +
          reefSvg +
          '<path d="' + sk.land + '" fill="#1d5b4f" stroke="#6ee7b7" stroke-width="1.4" stroke-linejoin="round" />' +
          '<path d="' + sk.track + '" fill="none" stroke="#f2cd88" stroke-width="1.8" stroke-dasharray="4 3" />' +
          '<circle cx="' + sk.anch[0] + '" cy="' + sk.anch[1] + '" r="5.5" fill="#2dd4bf" stroke="#ffffff" stroke-width="1.5" />' +
          '<text x="' + sk.anch[0] + '" y="' + (sk.anch[1] - 9) + '" text-anchor="middle" fill="#ffffff" font-size="8.5" font-family="JetBrains Mono, monospace" font-weight="700">' + sk.anch[2] + '</text>' +
          '<text x="' + sk.hazard[0] + '" y="' + sk.hazard[1] + '" text-anchor="middle" fill="#fdba74" font-size="8" font-family="JetBrains Mono, monospace">' + sk.hazard[2] + '</text>' +
          '<text x="8" y="148" fill="rgba(255,255,255,0.55)" font-size="7.8" font-family="Plus Jakarta Sans, sans-serif">' + sk.harbour + '</text>' +
        '</svg>' +
        '<div class="pilot-sketch-note">' + sk.note + '</div>' +
      '</div>'
    );
  }
  function renderAtlasGroup(items, containerId, jumpStripId, activeLens) {
    const box = document.getElementById(containerId);
    const jump = document.getElementById(jumpStripId);
    if (!box) return;

    if (jump && jump.children.length === 0) {
      items.forEach(function (d) {
        const a = document.createElement("a");
        a.href = "#" + d.slug;
        a.className = "island-jump-pill";
        a.innerHTML = "<span>" + d.num.split(" ")[0] + "</span> " + d.shortName;
        jump.appendChild(a);
      });
    }

    box.innerHTML = "";
    items.filter(function (d) {
      return activeLens === "all" || d.lenses.indexOf(activeLens) !== -1;
    }).forEach(function (d) {
      const art = document.createElement("article");
      art.className = "island-folio";
      art.id = d.slug;

      const tagsHtml = d.tagLabels.map(function (t) { return '<span class="f-tag">' + t + '</span>'; }).join("");
      const pilotHtml = d.pilotage.map(function (li) { return "<li>" + li + "</li>"; }).join("");
      const ashoreHtml = d.ashore.map(function (li) { return "<li>" + li + "</li>"; }).join("");
      const gastroHtml = d.gastro.map(function (li) { return "<li>" + li + "</li>"; }).join("");
      const sketchHtml = buildPilotSketchHtml(d.slug);

      art.innerHTML =
        '<div class="folio-hero-row">' +
          '<div class="folio-media">' +
            '<img src="' + d.photo + '" alt="' + d.name + '" loading="lazy" />' +
            '<span class="folio-num-badge">Destynacja ' + d.num + '</span>' +
            '<div class="folio-gps-tag"><span>GPS: ' + d.gps + '</span></div>' +
          '</div>' +
          '<div class="folio-intro-col">' +
            '<div class="folio-meta-top">' +
              '<span class="folio-sovereignty">' + d.sovereignty + '</span>' +
              '<div class="folio-tags">' + tagsHtml + '</div>' +
            '</div>' +
            '<h4 class="folio-title">' + d.name + '</h4>' +
            '<p class="folio-epithet">' + d.epithet + '</p>' +
            '<p class="folio-spirit">' + d.spirit + '</p>' +
            '<div class="folio-pilot-specs">' +
              '<div class="fp-cell"><span>Dno i trzymanie</span><strong>' + d.specBottom + '</strong></div>' +
              '<div class="fp-cell"><span>Osłona i fala</span><strong>' + d.specShelter + '</strong></div>' +
              '<div class="fp-cell"><span>Boje i przepisy</span><strong>' + d.specRules + '</strong></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="folio-deep-grid">' +
          sketchHtml +
          '<div class="deep-col">' +
            '<h5>⚓ Locja Kapitańska &amp; Kotwicowiska</h5>' +
            '<ul>' + pilotHtml + '</ul>' +
          '</div>' +
          '<div class="deep-col">' +
            '<h5>🧭 Na Lądzie i Pod Wodą (Odkrycia)</h5>' +
            '<ul>' + ashoreHtml + '</ul>' +
          '</div>' +
          '<div class="deep-col">' +
            '<h5>🥂 Złota Lista: Kuchnia, Rum &amp; Przystanie</h5>' +
            '<ul>' + gastroHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="folio-insider-bar">' +
          '<span class="insider-badge">Manewr Wyprzedzający Tłum</span>' +
          '<span>' + d.insider + '</span>' +
        '</div>';

      box.appendChild(art);
    });
  }

  function initDestinationAtlas() {
    renderAtlasGroup(DESTINATIONS_SOUTH, "south-folios-stack", "south-jump-strip", "all");
    renderAtlasGroup(DESTINATIONS_NORTH, "north-folios-stack", "north-jump-strip", "all");

    document.querySelectorAll("[data-south-lens]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-south-lens]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderAtlasGroup(DESTINATIONS_SOUTH, "south-folios-stack", "south-jump-strip", btn.getAttribute("data-south-lens"));
      });
    });

    document.querySelectorAll("[data-north-lens]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll("[data-north-lens]").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        renderAtlasGroup(DESTINATIONS_NORTH, "north-folios-stack", "north-jump-strip", btn.getAttribute("data-north-lens"));
      });
    });
  }

  /* ========================================================================
     BOOTSTRAP ALL CHAPTERS
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initDayAboard();
    initScenariosVisualizer();
    initDestinationAtlas();

    // Chapter III: South
    renderSouthMap();
    renderSouthReader();
    document.querySelectorAll("[data-south-var]").forEach(function (btn) {
      btn.addEventListener("click", function () { setSouthVariant(btn.getAttribute("data-south-var")); });
    });
    document.getElementById("south-prev").addEventListener("click", function () {
      const minI = southVariant === "P3" ? 3 : 0;
      const maxI = southVariant === "P2" ? 6 : SOUTH_STOPS.length - 1;
      southIdx = southIdx <= minI ? maxI : southIdx - 1;
      renderSouthMap();
      renderSouthReader();
    });
    document.getElementById("south-next").addEventListener("click", function () {
      const minI = southVariant === "P3" ? 3 : 0;
      const maxI = southVariant === "P2" ? 6 : SOUTH_STOPS.length - 1;
      southIdx = southIdx >= maxI ? minI : southIdx + 1;
      renderSouthMap();
      renderSouthReader();
    });

    // Chapter IV: North
    renderNorthMap();
    renderNorthReader();
    document.querySelectorAll("[data-north-var]").forEach(function (btn) {
      btn.addEventListener("click", function () { setNorthVariant(btn.getAttribute("data-north-var")); });
    });
    document.getElementById("north-prev").addEventListener("click", function () {
      const valid = NORTH_STOPS.map(function (s, i) { return s.variants.indexOf(northVariant) !== -1 ? i : -1; }).filter(function (i) { return i >= 0; });
      const pos = valid.indexOf(northIdx);
      northIdx = valid[(pos - 1 + valid.length) % valid.length];
      renderNorthMap();
      renderNorthReader();
    });
    document.getElementById("north-next").addEventListener("click", function () {
      const valid = NORTH_STOPS.map(function (s, i) { return s.variants.indexOf(northVariant) !== -1 ? i : -1; }).filter(function (i) { return i >= 0; });
      const pos = valid.indexOf(northIdx);
      northIdx = valid[(pos + 1) % valid.length];
      renderNorthMap();
      renderNorthReader();
    });

    // Chapter V: Blueprint & Packages
    initDeckBlueprint();
    initPackagesAndCalc();
  });
})();
