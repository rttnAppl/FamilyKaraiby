/* ==========================================================================
   KARAIBY 2027 — content (Polish). Facts verified December 2026.
   ========================================================================== */
window.DATA = {

  /* ------------------------------------------------------------------ MODES */
  modes: {
    kids: {
      adults: 9, kids: 2, crew: 2, rooms: 6, people: 12,
      crewLine: "Na pokładzie 9 dorosłych, dwoje dzieci (5 i 8 lat) i skipper. Ocean ten sam, tylko tempo dopasowane do pięciolatka.",
      stats: [["12", "osób: 9 dorosłych, 2 dzieci i skipper"], ["2", "trasy: Południe i Północ"], ["12 / 9", "nocy na jachcie (Południe / Północ)"], ["Luty", "ferie zimowe, najlepsze okno"]]
    },
    adults: {
      adults: 9, kids: 0, crew: 2, rooms: 5, people: 10,
      crewLine: "Na pokładzie 9 dorosłych i skipper. Dłuższe przeloty, nurkowanie, rum z destylarni i kolacje do północy.",
      stats: [["10", "osób: 9 dorosłych i skipper"], ["2", "trasy: Południe i Północ"], ["12 / 9", "nocy na jachcie (Południe / Północ)"], ["6", "kabin: jedna zostaje wolna"]]
    }
  },

  /* ------------------------------------------------------------------ VERDICT */
  verdict: {
    kids: {
      south: {
        best: false, tag: "Da się, ale z wysiłkiem",
        title: "Południe: Martynika → Grenada",
        text: "Najpiękniejsza żegluga na Karaibach. Dwa otwarte kanały (4 h i 7 h, fala do 2–3 m) to jednak sporo dla pięciolatka. Zadziała, jeśli wyjdziecie przed świtem i dzieci prześpią pierwsze godziny.",
        pros: ["Tobago Cays: żółwie w wodzie po pas", "Czekolada, wulkaniczne błoto, małpki Mona", "Mało jachtów, autentyczny klimat"],
        cons: ["Dwa długie dni na otwartym morzu", "4 kraje, 4 odprawy"]
      },
      north: {
        best: true, tag: "Mój wybór z dziećmi",
        title: "Północ: BVI z Tortoli",
        text: "Osłonięty Kanał Drake'a, przeloty po 1–2 h i następna wyspa zawsze w zasięgu wzroku. Do tego jaskinie piratów, labirynt granitowych głazów, flamingi i naturalne jacuzzi z fal. Dla dzieci w tym wieku lepszego akwenu nie znam.",
        pros: ["Fala 0,3–0,8 m, nikt nie choruje", "Ani jednej odprawy przez cały rejs", "Pełnia 20 II: Fireball Party w Trellis Bay"],
        cons: ["Drożej (ceny w USD) i tłoczniej", "Boje rezerwuje się w aplikacji o 7:00 rano"]
      },
      banner: {
        title: "Z dziećmi: BVI na dwóch jachtach, pierwsza noc na St. Martin.",
        text: "Jacht „rodzinny” (dzieci, cisza po 20:00) płynie razem z jachtem „towarzyskim”, a spotykacie się w każdej zatoce. Dwa pontony oznaczają, że nikt nie czeka na trzeci kurs na plażę. Południe zostawcie na rejs, kiedy dzieci podrosną. Jeśli budżet pozwala tylko na jeden jacht, Lagoon 50 też da radę."
      }
    },
    adults: {
      south: {
        best: true, tag: "Mój wybór bez dzieci",
        title: "Południe: Martynika → Grenada",
        text: "Prawdziwa żegluga półwiatrem przez cztery kraje. Rum AOC prosto z destylarni, świt na Gros Pitonie, środowy jump-up w Basil's na Mustique i homar z grilla na plaży w Tobago Cays. Tu Karaiby wciąż należą do żeglarzy, nie do statków wycieczkowych.",
        pros: ["One-way z wiatrem, bez halsowania pod pasat", "Kuchnia francuska, kreolska i plażowe BBQ", "Nurkowania: Diament, Pitony, Bequia, rzeźby"],
        cons: ["Dwa dni po 4–7 h na otwartym morzu", "Petit St Vincent i Palm Island wciąż zamknięte"]
      },
      north: {
        best: false, tag: "Świetna alternatywa",
        title: "Północ: St. Barths → BVI",
        text: "Dwie noce w willi na St. Barths (Colombier, Loulou, Zuma), lot czarterowy na Tortolę i 9 nocy na BVI. Nurkowanie na wraku Rhone, tarpony przy Saba Rock, kite i homar na Anegadzie, Soggy Dollar i pełnia w Trellis Bay.",
        pros: ["Najlepsze nurkowanie wrakowe na trasie", "Kolacje: Nova, The Drake, Zuma", "Krótkie przeloty, więcej czasu na brzegu"],
        cons: ["W szczycie tłoczno, ceny jak w USA", "St. Barths dużo kosztuje"]
      },
      banner: {
        title: "Bez dzieci: Południe one-way, jeden Lagoon 50 z hostessą-kucharką.",
        text: "Sześć kabin na 9 osób, więc jedna zostaje na sprzęt i drzemki. Start w środę ustawia kalendarz idealnie: w piątek Gros Islet Street Party na St. Lucii, w kolejną środę jump-up w Basil's na Mustique, a na koniec niedzielny grill w The Aquarium na Grenadzie."
      }
    }
  },

  /* ------------------------------------------------------------------ BOATS */
  boats: [
    {
      id: "one", badge: "Najlepsza cena za komfort", reco: ["adults"],
      name: "Jeden duży katamaran", models: "Lagoon 50 · Bali 5.4 · Lagoon 51",
      price: "€11–14 tys.", priceNote: "za tydzień, bareboat, luty (stawki 2026)",
      specs: [["Kabiny", "6 + 2 kajuty załogi"], ["Limit pasażerów", "12 (dzieci się liczą)"], ["Zanurzenie", "1,4–1,5 m"], ["Bazy", "Le Marin, Tortola, St. Martin"]],
      text: "",
      kids: { text: "Wszyscy się zmieszczą, tylko że ośmioro dorosłych w kokpicie o północy i pięciolatek za ścianą to słabe połączenie. Do tego jeden ponton na 12 osób, czyli 2–3 kursy na każdą plażę." },
      adults: { text: "Złoty środek. Każda para ma kabinę z łazienką, singiel ma swoją, a szósta służy za garderobę i magazyn sprzętu. Skipper i hostessa śpią w dziobowych kajutach z osobnym wejściem z pokładu." },
      pros: ["Cała ekipa przy jednym stole", "Najniższy koszt na osobę", "Lagoon 50 łatwo dostać w Le Marin"],
      cons: ["Jeden ponton na 12 osób", "W lutym jachtów z 6 kabinami jest mało, rezerwacja od razu"]
    },
    {
      id: "two", badge: "Najwięcej prywatności", reco: ["kids"],
      name: "Dwa katamarany w tandemie", models: "2 × Lagoon 46 · Bali 4.6 · Leopard 45",
      price: "€17–22 tys.", priceNote: "za tydzień za oba jachty, bareboat, luty",
      specs: [["Kabiny", "2 × 4"], ["Załoga", "2 skipperów (+ hostessa)"], ["Pontony", "2, koniec z kolejką"], ["Elastyczność", "Można się rozdzielić na pół dnia"]],
      text: "",
      kids: { text: "To polecam przy dzieciach. Na jachcie „rodzinnym” płyną dzieci, ich rodzice i para, która lubi spokój. Na „towarzyskim” reszta. Płyniecie razem i razem jecie kolacje, ale o 20:00 na jednym gasną światła, a na drugim dopiero otwiera się rum." },
      adults: { text: "Ma sens, gdy w ekipie są dwa różne rytmy dnia (nurkowie wstający o 6:00 i nocne marki) albo gdy chcecie się ścigać. Kosztuje ok. 40% więcej niż jeden jacht." },
      pros: ["Dzieci śpią, dorośli się bawią", "Dwa pontony i dwóch skipperów, czyli zapas na awarię", "Mniejsze jachty łatwiej znaleźć"],
      cons: ["Ok. 40% drożej", "Wszystko podwójnie: boje, paliwo, zakupy"]
    },
    {
      id: "crewed", badge: "Bez kompromisów", reco: [],
      name: "Superkatamaran z pełną załogą", models: "Lagoon 620 · Sunreef 60–70 · Lagoon Seventy 7",
      price: "$45–95 tys.", priceNote: "za tydzień, zwykle all-inclusive + 15–20% napiwku",
      specs: [["Kabiny", "5–6 z łazienkami"], ["Załoga", "Kapitan, szef kuchni, stewardessa, marynarz"], ["Zabawki", "SeaBob, eFoil, sprzęt do nurkowania"], ["Dostępność", "Dla 12 gości bardzo mała"]],
      text: "Pięciogwiazdkowy hotel na wodzie. Menu ustalacie z szefem kuchni przed rejsem, w cenie open bar, kajaki i SeaBoby. Dla 10 osób to realna opcja. Dla 12 trudniej, bo większość załogowych katamaranów przyjmuje 8–10 gości, więc broker musi zacząć szukać od razu.",
      pros: ["Zero obowiązków", "Kuchnia na poziomie restauracji", "Na części jachtów nurkowanie z pokładu"],
      cons: ["2–4 razy drożej", "Mniej żeglowania, więcej hotelu"]
    }
  ],

  /* ------------------------------------------------------------------ CABINS */
  cabins: {
    kids: {
      text: "<p>Zakładam, że 9 dorosłych to 4 pary i jedna osoba solo. Rodzice śpią po tej samej stronie co dzieci, drzwi w drzwi. Przy dwóch jachtach podział wygląda tak: <b>jacht 1</b> to rodzice z dziećmi i spokojna para, <b>jacht 2</b> to dwie pary i singiel. Na każdym zostaje jedna wolna kabina.</p><p class='small'>Przepisy (limit 12 pasażerów) liczą dzieci, ale nie załogę. 11 pasażerów, skipper i hostessa to układ legalny, o ile tratwa ratunkowa i dopuszczenie jachtu obejmują 13 osób. Niech to będzie zapisane w umowie.</p>",
      cabins: [
        { where: "Dziób L", who: "Skipper", cls: "crew peak" },
        { where: "Dziób P", who: "Hostessa", cls: "crew peak" },
        { where: "Lewa · przód", who: "Para A" },
        { where: "Prawa · przód", who: "Rodzice", cls: "kids" },
        { where: "Lewa · środek", who: "Para B" },
        { where: "Prawa · środek", who: "Dzieci 5 i 8", cls: "kids" },
        { where: "Lewa · rufa", who: "Para C" },
        { where: "Prawa · rufa", who: "Singiel" }
      ]
    },
    adults: {
      text: "<p>9 dorosłych to 4 pary i jedna osoba solo. Każdy ma własną kabinę z łazienką, a szósta zostaje wolna. Przy 10 osobach to luksus, którego na jachcie 46 ft się nie kupi.</p><p class='small'>Gdyby w ekipie były dwie osoby solo, które nie chcą dzielić kabiny, szósta kabina rozwiązuje sprawę bez dopłaty.</p>",
      cabins: [
        { where: "Dziób L", who: "Skipper", cls: "crew peak" },
        { where: "Dziób P", who: "Hostessa", cls: "crew peak" },
        { where: "Lewa · przód", who: "Para A" },
        { where: "Prawa · przód", who: "Para C" },
        { where: "Lewa · środek", who: "Para B" },
        { where: "Prawa · środek", who: "Para D" },
        { where: "Lewa · rufa", who: "Singiel" },
        { where: "Prawa · rufa", who: "Wolna: sprzęt, drzemki", cls: "spare" }
      ]
    }
  },

  /* ------------------------------------------------------------------ ROUTES */
  routes: {
    south: {
      eyebrow: "Południe · ≈ 195 NM one-way z pasatem",
      adults: {
        title: "Martynika → Grenada. 12 nocy, cztery kraje, cały czas z wiatrem.",
        summary: "Przykładowo 17 II – 1 III 2027 (środa–poniedziałek). Płyniecie tylko z wiatrem, z północy na południe: odbiór jachtu w Le Marin, zdanie na Grenadzie. Start w środę sprawia, że trafiacie na dwie najlepsze imprezy tygodnia.",
        chips: [["≈ 195 NM", "łącznie"], ["12", "nocy na jachcie"], ["2", "dłuższe przeloty (4 h i 7 h)"], ["4", "kraje"], ["Start", "śr 17 II"]],
        days: [
          {
            d: 0, label: "Wt 16 II", title: "Przylot i noc w Cap Est", leg: "Warszawa → Paryż CDG → Fort-de-France · transfer 35 min",
            at: [14.587, -60.857], stop: "Cap Est, Le François",
            plan: [["14:30", "Lądowanie w FDF (Air France z CDG). Zamówcie wcześniej dwa vany, bo 10 osób z bagażem nie zmieści się w taksówkach."], ["16:00", "Hotel na wschodnim wybrzeżu (Cap Est Lagoon albo French Coco). Basen i ti' punch, na dziś wystarczy."], ["20:00", "Kolacja w hotelu i wcześnie spać. Jacht przejmujecie jutro, wyspani."]],
            local: "Nie nocujcie w marinie Le Marin: jest tam gorąco, głośno i pełno komarów. Le François leży 30 minut od bazy i 10 minut od destylarni Clément.",
            chips: [["book", "Hotel + 2 vany"]]
          },
          {
            d: 1, label: "Śr 17 II", title: "Rum AOC na śniadanie, jacht po południu", leg: "Habitation Clément → Le Marin → Sainte-Anne",
            nm: 3.5, h: "30 min", at: [14.433, -60.885], flight: true, stop: "Sainte-Anne",
            plan: [["09:30", "Habitation Clément: ogród rzeźb, piwnice i degustacja rumów rocznikowych. W lutym trwają żniwa trzciny i destylarnie pracują pełną parą."], ["13:00", "Przejęcie jachtu w Le Marin. Zakupy zamówione 3 tygodnie wcześniej czekają na pokładzie. Sery i wino dokupcie na miejscu."], ["16:30", "Pół godziny do Sainte-Anne: kotwica w piasku na 4 m i pierwsza kąpiel."], ["20:00", "Kolacja na pokładzie. Briefing skippera: kamizelki, ponton, drzewo manchineel."]],
            local: "Prawdziwi koneserzy mogą zamienić Clément na Neisson w Le Carbet (degustacja starych roczników w „Salle Paradis”). To jednak 1 h 15 min jazdy na drugi koniec wyspy, więc tylko przy dodatkowym dniu.",
            tip: "Zanim odbijecie od kei, sprawdźcie odsalarkę, generator, silnik pontonu i liczbę kamizelek. Reklamacja na morzu kosztuje cały dzień."
          },
          {
            d: 2, label: "Czw 18 II", title: "Diament, żółwie i zachodnie wybrzeże", leg: "Sainte-Anne → Rocher du Diamant → Grande Anse d'Arlet",
            nm: 20, h: "3,5 h", at: [14.502, -61.087], via: [[14.39, -60.89], [14.405, -60.98], [14.428, -61.045]], stop: "Grande Anse d'Arlet",
            plan: [["08:00", "Wyjście wokół Pointe des Salines. Pod wiatr tylko przez pierwszą godzinę."], ["11:00", "Rocher du Diamant, 175-metrowa skała, którą Royal Navy w 1804 r. wpisała do floty jako okręt HMS Diamond Rock. Nurkowie płyną do jaskini pod skałą (centra z Le Diamant podpływają na jacht)."], ["15:00", "Grande Anse d'Arlet: boje ZMEL (VHF 09), bo kotwiczenie ograniczają tu chronione łąki trawy morskiej."], ["20:00", "Kolacja na plaży: tatar z tuńczyka i accras, a na koniec rum w barze przy molo."]],
            local: "Żółwie w Anse Dufour i Anse Noire najlepiej oglądać o 7–9 rano, zanim przypłyną łodzie wycieczkowe. Trzymajcie 5 m odstępu: dotknięcie żółwia to przestępstwo (kara do €150 tys.).",
            chips: [["book", "Nurkowanie Diamond Rock"]]
          },
          {
            d: 3, label: "Pt 19 II", title: "Kanał St. Lucia i piątkowy Jump-Up", leg: "Anse Dufour → Rodney Bay (St. Lucia)",
            nm: 25, h: "4 h", at: [14.085, -60.958], stop: "Rodney Bay / Pigeon Island",
            plan: [["07:00", "Pontonem do Anse Dufour na żółwie, przed tłumem."], ["08:30", "Kanał St. Lucia: półwiatr 18–22 kn, fala ok. 2 m. Najlepsza żegluga tygodnia."], ["13:00", "Skipper robi odprawę w Rodney Bay. Kotwica pod Pigeon Island zamiast mariny: więcej wiatru, czystsza woda, zero komarów."], ["17:00", "Fort Rodney na Pigeon Island: 20 minut pod górę, widać stąd Martynikę."], ["21:00", "Gros Islet Friday Street Party: grill na ulicy, soca, rum za kilka EC$. Prawdziwa St. Lucia, nie hotel."]],
            local: "Na Jump-Up idźcie z gotówką w EC$, bez biżuterii, trzymajcie się razem. Ponton zostawcie w marinie Rodney Bay i weźcie taksówkę na 5 minut.",
            tip: "Jeśli wieje powyżej 25 kn, wychodzimy o 6:00 i odpuszczamy Anse Dufour."
          },
          {
            d: 4, label: "Sob 20 II", title: "Marigot Bay i noc pod Pitonami", leg: "Rodney Bay → Marigot Bay → Soufrière",
            nm: 20, h: "3 h", at: [13.826, -61.066], via: [[14.03, -61.025], [13.966, -61.04], [13.9, -61.085]], stop: "Pitony · Sugar Beach",
            plan: [["09:00", "Woda i lód w Rodney Bay."], ["11:00", "Marigot Bay: lunch w zatoce wśród namorzynów."], ["15:00", "Boja SMMA między Pitonami: $20 za noc, płacicie rangerowi w mundurze i bierzecie pokwitowanie."], ["18:30", "Drink o zachodzie słońca w Dasheene (Ladera): stolik nad przepaścią, oba Pitony na wprost. Rezerwacja przez OpenTable."], ["Noc", "Pełnia (20 II): księżyc wschodzi nad Gros Pitonem."]],
            local: "Do Jade Mountain Club wchodzą tylko goście hotelu. Z zewnątrz zjecie w Anse Chastanet (Treehouse albo Trou au Diable) lub w Hotel Chocolat na Rabot Estate.",
            tip: "„Boat boys” to nie są rangerzy SMMA. Jeśli bierzecie od nich pomoc przy boi, stawkę ustalcie przed podaniem liny. Na noc ponton w górę i zamknięty. Na Anse Cochon nie nocujemy.",
            chips: [["book", "Dasheene"], ["warn", "Ponton na noc w górę"]]
          },
          {
            d: 5, label: "Nd 21 II", title: "Gros Piton o świcie, rafa po południu", leg: "Postój pod Pitonami",
            h: "postój", at: [13.826, -61.066], stop: "Pitony · Sugar Beach",
            plan: [["06:00", "Gros Piton (798 m) z obowiązkowym przewodnikiem z Fond Gens Libre (ok. $50/os.). Góra i powrót to 3,5–4 h. Szlak jest otwarty 7:00–14:00, więc start najpóźniej przed 9:00."], ["11:30", "Po zejściu kąpiel pod wodospadem Toraille."], ["14:30", "Anse Chastanet: ściana rafy od 2 do 40 m z gąbkami beczkowymi. Nurkowie robią dryf Superman's Flight pod Petit Pitonem."], ["19:30", "Kolacja w Hotel Chocolat (Rabot Estate): kakao jest w każdym daniu, także w wytrawnych."]],
            local: "Sulphur Springs odwiedźcie przed 9:00, zanim przyjadą autokary. Kąpiel w ciepłym błocie wulkanicznym zajmuje pół godziny, a po Gros Pitonie przyjemnie rozluźnia.",
            chips: [["book", "Przewodnik Gros Piton"], ["book", "Hotel Chocolat"]]
          },
          {
            d: 6, label: "Pn 22 II", title: "Wielki przelot: wzdłuż St. Vincent na Bequię", leg: "Pitony → zawietrzna St. Vincent (bez postoju) → Admiralty Bay",
            nm: 45, h: "6,5–7 h", at: [13.005, -61.245], via: [[13.62, -61.13], [13.38, -61.265], [13.2, -61.3], [13.06, -61.275]], stop: "Admiralty Bay, Bequia",
            plan: [["06:00", "Wyjście. St. Vincent Passage to 22 NM otwartego morza, potem zawietrzna strona St. Vincent."], ["10:00", "Pod klifami St. Vincent wypatrujcie delfinów i grindwali. Przez godzinę płyniecie po płaskiej wodzie."], ["13:30", "Admiralty Bay. Odprawa wejściowa do SVG w Port Elizabeth (SailClear wypełniony wcześniej). Kotwica przed Princess Margaret Beach."], ["20:00", "Kolacja: Fig Tree albo Mac's (pizza z homarem to tutejszy klasyk)."]],
            local: "22 lutego St. Lucia obchodzi Dzień Niepodległości i urzędy mogą być zamknięte. Skipper niech zrobi odprawę wyjściową dzień wcześniej (biuro celne jest w Soufrière).",
            tip: "Północno-zachodnie zatoki St. Vincent (Cumberland, Wallilabou, Chateaubelair) mijamy bez zatrzymania. CSSN odnotował w styczniu 2025 próbę napadu z bronią w Kearton's Bay.",
            chips: [["warn", "Bez noclegu na St. Vincent"]]
          },
          {
            d: 7, label: "Wt 23 II", title: "Bequia, wyspa szkutników", leg: "Postój w Admiralty Bay",
            h: "postój", at: [13.005, -61.245], stop: "Admiralty Bay, Bequia",
            plan: [["08:00", "Pontonem wzdłuż zachodniego cypla do Moonhole: kamienne domy z lat 60. wbudowane w skałę, bez szyb w oknach. To teren prywatny, oglądamy z wody."], ["10:30", "Belmont Walkway i pracownie modeli łodzi (Sargeant Brothers). Ręcznie strugany model łodzi wielorybniczej to najlepsza pamiątka z rejsu."], ["13:00", "Lunch w Firefly Bequia na starej plantacji (tu produkują sól Grenadine Sea Salt)."], ["16:00", "Princess Margaret Beach i Lower Bay. Nurkowie: Devil's Table albo The Wall."], ["20:00", "Sugar Reef na Crescent Beach, kolacja przy świecach."]],
            local: "Old Hegg Turtle Sanctuary działa nieregularnie, odkąd Brother King się wycofał. Zanim pojedziecie taksówką na drugą stronę wyspy, zadzwońcie.",
            chips: [["book", "Sugar Reef"]]
          },
          {
            d: 8, label: "Śr 24 II", title: "Mustique i środowy jump-up w Basil's", leg: "Bequia → Britannia Bay, Mustique",
            nm: 9, h: "1,5 h", at: [12.879, -61.19], via: [[12.985, -61.262], [12.95, -61.225]], stop: "Britannia Bay, Mustique",
            plan: [["09:00", "Krótki przelot. Mieliznę Montezuma Shoal (0,9 m!) omijamy szerokim łukiem od zachodu."], ["10:30", "Boja Mustique Moorings: EC$200–220, opłata obejmuje do 3 nocy."], ["11:30", "Mule, czyli wózki terenowe. Kierowca musi mieć 17 lat, prawo jazdy i tymczasowe pozwolenie SVG (ok. $38). Jedziemy na Macaroni Beach, po drodze żółwie lądowe na poboczach."], ["13:30", "Lunch w Firefly albo na werandzie Cotton House."], ["19:00", "Basil's Bar: kolacja na palach, ok. 21:30 zespół na żywo i jump-up do późna."]],
            local: "Na Mustique drony są zakazane, a wille się nie fotografuje. Załogi jachtów są tu przyjmowane bardzo dobrze, o ile zachowują dyskrecję. Stolik w Basil's na środę rezerwujcie z tygodniowym wyprzedzeniem.",
            chips: [["book", "Basil's (środa)"], ["book", "Mule"]]
          },
          {
            d: 9, label: "Czw 25 II", title: "Lunch na Canouan, zachód słońca na Mayreau", leg: "Mustique → Canouan → Salt Whistle Bay",
            nm: 18, h: "3 h", at: [12.648, -61.392], via: [[12.708, -61.335]], stop: "Salt Whistle Bay, Mayreau",
            plan: [["09:30", "Pełny baksztag na południowy zachód."], ["11:30", "Canouan, Sandy Lane Yacht Club (marina superjachtów, port wejścia). Lunch w Shenanigans albo, po rezerwacji, w Mandarin Oriental."], ["15:30", "Salt Whistle Bay: półksiężyc piasku, a 50 m dalej Atlantyk. Przesmyk przerwany przez huragan Beryl został odbudowany."], ["17:30", "15 minut pod górę przez wioskę do kościółka. Stamtąd jest najlepszy widok na Tobago Cays. Po drodze bar Righteous & Sons."], ["Noc", "Gdy w Salt Whistle Bay jest tłok, na noc przenosimy się do Saline Bay, 1 NM na południe."]],
            local: "Mayreau ma ok. 300 mieszkańców i jedną betonową drogę. Kupując u lokalnych sprzedawców, realnie pomagacie wyspie odbudować się po Berylu.",
            tip: "Boja w Salt Whistle Bay kosztuje EC$60. Kotwiczymy tylko na piasku, nigdy na trawie morskiej."
          },
          {
            d: 10, label: "Pt 26 II", title: "Tobago Cays: cały dzień za rafą", leg: "Mayreau → Tobago Cays (wejście północne)",
            nm: 4, h: "45 min", at: [12.633, -61.357], stop: "Tobago Cays",
            plan: [["09:30", "Wpływamy tylko przy wysokim słońcu (9:30–15:30), bo rafę czyta się wzrokiem z dziobu."], ["10:30", "Baradal: żółwie zielone pasą się na trawie morskiej. Potem dryf przy Horseshoe Reef z pontonem obok (prąd 1–1,5 kn)."], ["14:00", "Petit Tabac, wysepka, na której w „Piratach z Karaibów” porzucono Jacka Sparrowa i Elizabeth."], ["18:30", "Homar z grilla na plaży Petit Bateau. Zamawiacie rano u Romea (albo u Alphonso czy Big Mamy), a o 18:30 ich łódź zabiera was z rufy."]],
            local: "Opłaty: EC$15 za osobę na dobę plus EC$60 za boję. Dla 10 osób wychodzi ok. EC$210 dziennie, płatne rangerowi albo przez TCMP Pay. Sezon na homary trwa do kwietnia, później grillują już tylko ryby.",
            chips: [["book", "BBQ zamówić rano"]]
          },
          {
            d: 11, label: "Sob 27 II", title: "Union, Happy Island i wejście do Grenady", leg: "Tobago Cays → Clifton → Sandy Island → Tyrrel Bay, Carriacou",
            nm: 14, h: "2,5 h", at: [12.455, -61.49], via: [[12.596, -61.411], [12.56, -61.45], [12.49, -61.497]], stop: "Tyrrel Bay, Carriacou",
            plan: [["08:00", "Ostatnia kąpiel z żółwiami."], ["10:00", "Clifton: odprawa wyjściowa z SVG. Potem rum punch na Happy Island, wysepce z muszli, którą Janti odbudował po Berylu ze zbiórki wśród żeglarzy (sprawdźcie na miejscu, czy jest otwarta)."], ["13:00", "Sandy Island: lunch na boi parku i snorkeling."], ["16:00", "Tyrrel Bay: odprawa wejściowa do Grenady, ważna dla całego kraju."], ["20:00", "Paradise Beach: kolacja na plaży (Paradise Beach Club albo Off the Hook)."]],
            local: "Petit St Vincent i Palm Island po Berylu wciąż są zamknięte. PSV nie podało daty otwarcia, Palm Island ma wrócić jako Voaara w 2027. Kolacji tam nie planujemy.",
            tip: "Na Union i Carriacou nadal widać ślady huraganu. Wydawajcie pieniądze w lokalnych barach i u rybaków, tam to naprawdę się liczy."
          },
          {
            d: 12, label: "Nd 28 II", title: "Rzeźby pod wodą i niedziela w Aquarium", leg: "Carriacou → obok Kick 'em Jenny → Molinière → Port Louis",
            nm: 36, h: "5 h", at: [12.047, -61.749], via: [[12.33, -61.6], [12.29, -61.685], [12.17, -61.77], [12.085, -61.772]], stop: "Port Louis Marina, St. George's",
            plan: [["07:30", "Wyjście. Wokół podwodnego wulkanu Kick 'em Jenny obowiązuje stała strefa 1,5 km (alert żółty). Skipper sprawdza uwiseismic.com przed wypłynięciem."], ["12:00", "Molinière Bay: „Vicissitudes” Jasona deCaires Taylora i kolorowy „Coral Carnival”, czyli postacie z karnawału Spicemas na głębokości 3–8 m. Opłata parku $7/os., boja $10."], ["15:00", "Port Louis Marina (Camper & Nicholsons): basen, prysznice, wieczór w mieście."], ["17:00", "Niedzielny grill w The Aquarium (Magazine Beach): muzyka na żywo, przychodzą ludzie z całej wyspy."]],
            chips: [["book", "Aquarium (niedziela)"]]
          },
          {
            d: 13, label: "Pn 1 III", title: "Na lądzie: czekolada, rum z 1785 roku i wraki samolotów", leg: "Zdanie jachtu o 9:00 → wycieczka → hotel",
            h: "ląd",
            plan: [["09:00", "Zdanie jachtu. Kierowca z vanem na cały dzień."], ["10:30", "River Antoine: XVIII-wieczne koło wodne miażdży trzcinę, a sok gotuje się nad ogniem z wytłoków. Kupcie rum 69%, bo 75% nie wejdzie do samolotu."], ["12:00", "Pearls Airport: w trawie stoją wraki kubańskiego An-26 i dwupłatowca An-2 z czasów inwazji w 1983 r. Mało kto tu dociera."], ["13:30", "Belmont Estate: kreolski lunch i czekolada tree-to-bar."], ["16:00", "Grand Etang: jezioro w kraterze i małpki mona."], ["19:30", "Nocleg w Silversands (Grand Anse) albo Six Senses La Sagesse. Kolacja w BB's Crabback na Carenage."]],
            local: "Gouyave Fish Friday to piątkowa uliczna smażalnia ryb od 18:00, mniejsza niż przed pandemią. Jeśli przedłużacie pobyt do piątku, nie odpuszczajcie.",
            chips: [["book", "Kierowca na cały dzień"], ["book", "Hotel"]]
          },
          {
            d: 14, label: "Wt 2 III", title: "Powrót", leg: "GND → Londyn → Warszawa",
            plan: [["Rano", "Ostatnia kąpiel na Grand Anse."], ["Popołudnie", "Lot British Airways z Gatwick albo Virgin Atlantic z Heathrow. W Londynie przesiadka bez wychodzenia ze strefy tranzytowej, wtedy ETA nie jest potrzebne."]],
            local: "Między ostatnim nurkowaniem a lotem potrzeba 24 h. Ostatnie nurkowanie wypada w niedzielę w Molinière, więc wszystko się zgadza."
          }
        ]
      },
      kids: {
        title: "Martynika → Grenada z dziećmi: wolniej, z zapasem i z żółwiami.",
        summary: "Te same daty (17 II – 1 III 2027). Prawie każdy przelot trwa poniżej 4 h. Jedyny długi (Pitony → Bequia) zaczyna się przed świtem, żeby dzieci go przespały. Codziennie jest jedna przygoda dla dzieci i chwila tylko dla dorosłych.",
        chips: [["≈ 195 NM", "łącznie"], ["12", "nocy na jachcie"], ["1", "długi przelot o świcie"], ["Codziennie", "plaża przed 16:00"], ["Start", "śr 17 II"]],
        days: [
          {
            d: 0, label: "Wt 16 II", title: "Przylot i hotel z basenem", leg: "Warszawa → Paryż CDG → Fort-de-France · transfer 35 min",
            at: [14.587, -60.857], stop: "Cap Est, Le François",
            plan: [["14:30", "Lądowanie w FDF. Dwa vany z fotelikami dla dzieci zamówione wcześniej."], ["16:00", "Cap Est Lagoon: płytka laguna i basen. Po 11 h lotu dzieci potrzebują wody, nie atrakcji."], ["19:00", "Wczesna kolacja i spać."]],
            local: "Hotel zamiast jachtu pierwszej nocy to najlepsza decyzja całego wyjazdu. Jacht przejmujecie z wyspanymi dziećmi i bez nerwów.",
            chips: [["book", "Hotel + vany z fotelikami"]]
          },
          {
            d: 1, label: "Śr 17 II", title: "Ogród rzeźb, jacht i pierwsza kąpiel", leg: "Habitation Clément → Le Marin → Sainte-Anne",
            nm: 3.5, h: "30 min", at: [14.433, -60.885], flight: true, stop: "Sainte-Anne",
            plan: [["09:30", "Habitation Clément: dzieci biegają między wielkimi figowcami i rzeźbami, dorośli degustują rum."], ["13:00", "Przejęcie jachtu. Siatki na relingach i dziecięce kamizelki sprawdzamy, zanim podpiszemy protokół."], ["16:30", "30 min do Sainte-Anne: płytki piasek, woda 27°C."], ["18:30", "Pierwsza lekcja dla dzieci: kamizelka, „jedna ręka dla siebie, druga dla jachtu” i drzewo manchineel, którego nie dotykamy."]],
            tip: "Wyznaczcie na każdy dzień „dyżurnego dorosłego” od dzieci w wodzie. Przy 9 dorosłych łatwo założyć, że ktoś inny patrzy."
          },
          {
            d: 2, label: "Czw 18 II", title: "Skała-okręt i żółwie przy molo", leg: "Sainte-Anne → Rocher du Diamant → Grande Anse d'Arlet",
            nm: 20, h: "3,5 h", at: [14.502, -61.087], via: [[14.39, -60.89], [14.405, -60.98], [14.428, -61.045]], stop: "Grande Anse d'Arlet",
            plan: [["09:00", "Opływamy Pointe des Salines. Pierwsza godzina może bujać, więc dzieci siedzą w salonie albo w kokpicie i patrzą na horyzont."], ["11:30", "Rocher du Diamant z bliska i opowieść o skale, którą Anglicy zrobili okrętem. Dzieci ją uwielbiają."], ["14:00", "Grande Anse d'Arlet: płytka woda przy molo, a na trawie morskiej po południowej stronie zatoki żółwie."], ["18:00", "Wczesna kolacja na plaży z nogami w piasku."]],
            local: "Pięciolatek w kamizelce do snorkelingu zobaczy żółwia z odległości 3–5 metrów. Nie dotykamy go: na Martynice to przestępstwo.",
            chips: [["kids", "Żółwie z powierzchni"]]
          },
          {
            d: 3, label: "Pt 19 II", title: "Pierwszy kanał i fort z armatami", leg: "Grande Anse d'Arlet → Rodney Bay (St. Lucia)",
            nm: 25, h: "4 h", at: [14.085, -60.958], stop: "Rodney Bay / Pigeon Island",
            plan: [["07:30", "Śniadanie i leki na chorobę morską 45 min przed wyjściem (dawkę ustalcie z pediatrą)."], ["08:30", "Kanał St. Lucia, 4 h. W tym czasie tablet, krakersy i patrzenie na horyzont, a na dziób nie wchodzimy."], ["13:00", "Kotwica pod Pigeon Island i kąpiel na płytkiej plaży."], ["16:00", "Fort Rodney: armaty, ruiny i widok na Martynikę."], ["21:00", "Dwie–trzy osoby dorosłe idą na Gros Islet Street Party, reszta zostaje z dziećmi na jachcie."]],
            tip: "Przy wietrze powyżej 22 kn przesuwamy wyjście na 6:00, żeby dzieci przespały połowę kanału."
          },
          {
            d: 4, label: "Sob 20 II", title: "Zatoka z filmu i noc pod Pitonami", leg: "Rodney Bay → Marigot Bay → Soufrière",
            nm: 20, h: "3 h", at: [13.826, -61.066], via: [[14.03, -61.025], [13.966, -61.04], [13.9, -61.085]], stop: "Pitony · Sugar Beach",
            plan: [["10:00", "Płyniemy wzdłuż zawietrznego brzegu, po płaskiej wodzie."], ["11:00", "Marigot Bay: lody i pływanie w spokojnej zatoce."], ["15:00", "Boja SMMA między Pitonami. Dzieci kąpią się przy Sugar Beach."], ["19:00", "Pizza i kino pod gwiazdami na flybridge'u. Pełnia, księżyc wschodzi nad Gros Pitonem."], ["20:30", "Jedna para na zmianę idzie na drinka do Dasheene, hostessa zostaje z dziećmi."]],
            chips: [["book", "Dasheene (dla jednej pary)"], ["warn", "Ponton na noc w górę"]]
          },
          {
            d: 5, label: "Nd 21 II", title: "Wulkaniczne błoto, wodospad i własna czekolada", leg: "Postój pod Pitonami",
            h: "postój", at: [13.826, -61.066], stop: "Pitony · Sugar Beach",
            plan: [["06:00", "Dla chętnych dorosłych osobno: Gros Piton z przewodnikiem, powrót przed lunchem. Reszta zostaje z dziećmi."], ["08:30", "Sulphur Springs: przejazd przez krater i kąpiel w ciepłym błocie. Dzieci są wniebowzięte."], ["10:30", "Wodospad Toraille, żeby spłukać błoto."], ["12:30", "Hotel Chocolat, Rabot Estate: warsztat tree-to-bar, każdy robi własną tabliczkę czekolady."], ["16:00", "Tet Paul, 45-minutowy spacer z widokiem na oba Pitony. Pięciolatek da radę."]],
            chips: [["kids", "Warsztat czekolady"], ["book", "Hotel Chocolat"]]
          },
          {
            d: 6, label: "Pn 22 II", title: "Długi przelot przed świtem", leg: "Pitony → zawietrzna St. Vincent → Admiralty Bay, Bequia",
            nm: 45, h: "6,5–7 h", at: [13.005, -61.245], via: [[13.62, -61.13], [13.38, -61.265], [13.2, -61.3], [13.06, -61.275]], stop: "Admiralty Bay, Bequia",
            plan: [["05:30", "Wyjście. Dzieci śpią w kabinach, kanał St. Vincent mija, zanim się obudzą."], ["09:00", "Śniadanie po zawietrznej stronie St. Vincent, gdzie woda jest płaska. Wszyscy wypatrują delfinów."], ["10:30", "Drugi kanał (Bequia Channel) zajmuje tylko godzinę."], ["12:30", "Admiralty Bay. Popołudnie na Princess Margaret Beach."], ["18:30", "Mac's: pizza z homarem dla dorosłych, margherita dla dzieci."]],
            tip: "Plan B przy wietrze powyżej 25 kn: dzień czekania pod Pitonami. Z dziećmi nie płyniemy tego odcinka „na siłę”. Na St. Vincent nie nocujemy (bezpieczeństwo).",
            chips: [["warn", "Jedyny długi dzień"]]
          },
          {
            d: 7, label: "Wt 23 II", title: "Żółwie szylkretowe i modele łodzi", leg: "Postój w Admiralty Bay",
            h: "postój", at: [13.005, -61.245], stop: "Admiralty Bay, Bequia",
            plan: [["09:00", "Old Hegg Turtle Sanctuary (zadzwońcie wcześniej, działa nieregularnie): małe żółwie szylkretowe."], ["11:00", "Sargeant Brothers: każde dziecko wybiera ręcznie strugany model łodzi."], ["13:00", "Lunch w Jack's Beach Bar na Princess Margaret Beach."], ["15:00", "Pontonem pod Moonhole: kamienne „domy hobbitów” w skale (oglądamy z wody)."], ["20:00", "Dzieci śpią, dorośli wychodzą do Sugar Reef albo Fig Tree."]],
            chips: [["kids", "Żółwie i modele łodzi"]]
          },
          {
            d: 8, label: "Śr 24 II", title: "Safari wózkiem i żółwie lądowe", leg: "Bequia → Britannia Bay, Mustique",
            nm: 9, h: "1,5 h", at: [12.879, -61.19], via: [[12.985, -61.262], [12.95, -61.225]], stop: "Britannia Bay, Mustique",
            plan: [["09:00", "Półtorej godziny żeglugi."], ["11:00", "Mule (wózki terenowe): dzieci liczą żółwie lądowe na poboczach."], ["12:30", "Piknik w altanach na Macaroni Beach. Fale bywają duże, więc dzieci bawią się przy brzegu."], ["15:30", "Lody na werandzie Cotton House."], ["18:00", "Wczesna kolacja w Basil's. Dzieci kładą się spać, rodzice wracają pontonem na jump-up o 21:30."]],
            chips: [["book", "Basil's (środa)"], ["book", "Mule"]]
          },
          {
            d: 9, label: "Czw 25 II", title: "Plaża jak z obrazka i kościółek na wzgórzu", leg: "Mustique → Canouan → Salt Whistle Bay",
            nm: 18, h: "3 h", at: [12.648, -61.392], via: [[12.708, -61.335]], stop: "Salt Whistle Bay, Mayreau",
            plan: [["09:30", "Baksztag, płasko i szybko."], ["11:30", "Canouan: lunch i plaża (Shenanigans przy Sandy Lane Yacht Club)."], ["15:00", "Salt Whistle Bay: od strony zatoki woda spokojna jak w basenie, po drugiej stronie palm szumi Atlantyk."], ["17:30", "15 minut pod górę do kościółka. Z góry widać Tobago Cays, czyli jutrzejszy cel."]],
            chips: [["kids", "Spacer o zachodzie słońca"]]
          },
          {
            d: 10, label: "Pt 26 II", title: "Tobago Cays: żółwie w wodzie po pas", leg: "Mayreau → Tobago Cays",
            nm: 4, h: "45 min", at: [12.633, -61.357], stop: "Tobago Cays",
            plan: [["09:30", "45 minut płynięcia i jesteśmy w lagunie za rafą."], ["10:00", "Baradal: w wodzie po pas, z kamizelką i trzymając się za ręce, oglądamy żółwie zielone metr od siebie. Najlepsza godzina całego wyjazdu."], ["12:00", "Legwany na wysepce Baradal."], ["14:30", "Petit Tabac i opowieść o Jacku Sparrowie porzuconym na bezludnej wyspie."], ["18:00", "BBQ na plaży Petit Bateau: homar dla dorosłych, ryba albo kurczak dla dzieci. Zaczynamy wcześnie."]],
            local: "Na zewnętrzną rafę nigdy nie płyniemy wpław z jachtu. Prąd ma 1–1,5 kn, więc tylko pontonem i z dorosłym w pontonie.",
            chips: [["kids", "Żółwie na wyciągnięcie ręki"], ["book", "BBQ zamówić rano"]]
          },
          {
            d: 11, label: "Sob 27 II", title: "Bar z muszli i bezludna wyspa", leg: "Tobago Cays → Clifton → Sandy Island → Tyrrel Bay",
            nm: 14, h: "2,5 h", at: [12.455, -61.49], via: [[12.596, -61.411], [12.56, -61.45], [12.49, -61.497]], stop: "Tyrrel Bay, Carriacou",
            plan: [["10:00", "Clifton: odprawa (zajmuje się nią skipper). Dzieci płyną pontonem na Happy Island, wysepkę zbudowaną z muszli (sprawdźcie, czy jest otwarta)."], ["13:00", "Sandy Island: biały piasek i rafa tuż przy brzegu. Wygląda jak z kreskówki."], ["16:00", "Tyrrel Bay: odprawa wejściowa do Grenady."], ["18:30", "Kolacja na Paradise Beach."]],
            chips: [["kids", "Bezludna wyspa"]]
          },
          {
            d: 12, label: "Nd 28 II", title: "Podwodne posągi i basen w marinie", leg: "Carriacou → Molinière → Port Louis",
            nm: 36, h: "5 h", at: [12.047, -61.749], via: [[12.33, -61.6], [12.29, -61.685], [12.17, -61.77], [12.085, -61.772]], stop: "Port Louis Marina, St. George's",
            plan: [["07:30", "Wyjście. Baksztag wzdłuż wyspy, po zawietrznej woda jest płaska."], ["12:00", "Molinière: posągi na 3–5 m widać z powierzchni. Dzieci płyną w kamizelkach, a kolorowe postacie z karnawału Spicemas robią na nich duże wrażenie."], ["15:00", "Port Louis Marina: basen i prysznice bez limitu."], ["17:00", "Niedzielny grill w The Aquarium, z plażą dla dzieci."]],
            chips: [["kids", "Snorkeling nad posągami"]]
          },
          {
            d: 13, label: "Pn 1 III", title: "Dzień czekolady i małpek", leg: "Zdanie jachtu → wycieczka → hotel z basenem",
            h: "ląd",
            plan: [["09:00", "Zdanie jachtu. Van z fotelikami."], ["10:30", "Belmont Estate: dzieci „tańczą kakao”, czyli depczą ziarna w suszarni, i piją gorącą czekoladę z gałką muszkatołową."], ["13:00", "Grand Etang: jezioro w kraterze i małpki mona."], ["14:30", "Annandale Falls: miejscowi skaczą z wodospadu do wody."], ["16:30", "Hotel z basenem (Silversands albo Spice Island). Dorośli w drodze robią przystanek na Pearls Airport z wrakami samolotów."]],
            chips: [["kids", "Czekolada i małpki"], ["book", "Hotel z basenem"]]
          },
          {
            d: 14, label: "Wt 2 III", title: "Powrót", leg: "GND → Londyn → Warszawa",
            plan: [["Rano", "Ostatnia kąpiel na Grand Anse."], ["Popołudnie", "Lot przez Londyn. W samolocie przydadzą się słuchawki i ulubiona przekąska."]]
          }
        ]
      }
    },

    north: {
      eyebrow: "Północ · St. Martin / St. Barths + BVI",
      kids: {
        title: "BVI z dziećmi: 9 nocy, a żaden przelot nie trwa dłużej niż 2,5 h.",
        summary: "Przykładowo 13–23 II 2027 (ferie). Pierwsza noc na St. Martin, rano lot czarterowy na Tortolę i pętla po Kanale Drake'a z Anegadą. Pełnia 20 II wypada w Trellis Bay, na Fireball Full Moon Party.",
        chips: [["≈ 95 NM", "łącznie"], ["9", "nocy na jachcie"], ["max 2,5 h", "jeden przelot"], ["0", "odpraw w trakcie rejsu"], ["Pełnia", "sob 20 II"]],
        days: [
          {
            d: 0, label: "Sob 13 II", title: "St. Martin i kolacja w lolo", leg: "Warszawa → CDG → St. Martin (Air France)",
            at: [18.103, -63.057], stop: "Grand Case, St. Martin",
            plan: [["15:30", "Lądowanie na SXM. Samoloty przelatują tuż nad plażą Maho."], ["16:30", "Hotel w Grand Case albo willa w Terres Basses."], ["19:00", "Kolacja w lolo (np. Sky's the Limit): homar z grilla, żeberka, johnny cakes. Pasuje i dzieciom, i dorosłym."]],
            local: "W szczytowe wieczory bulwar w Grand Case zamyka się dla aut. Vany zostawcie na parkingu na końcu ulicy.",
            chips: [["book", "Hotel / willa"]]
          },
          {
            d: 1, label: "Nd 14 II", title: "Lot czarterowy i pierwsza noc na Norman Island", leg: "SXM → EIS (czarter, 45 min) → baza → The Bight",
            nm: 6, h: "1 h", at: [18.318, -64.618], via: [[18.4, -64.62], [18.34, -64.632]], flight: true, stop: "The Bight, Norman Island",
            plan: [["10:00", "Lot czarterowy z SXM. Cała grupa w jednym samolocie, bagaż razem z wami, nic nie leci „standby”."], ["11:30", "Ok. $10/os. opłaty na lotnisku. ED card wypełniona online 72 h wcześniej."], ["13:00", "Przejęcie jachtu w bazie. Zakupy już na pokładzie, kamizelki dla dzieci przymierzone."], ["16:30", "Godzina do The Bight na Norman Island."], ["18:00", "Wczesna kolacja w Pirates Bight na plaży."]],
            local: "Willy T, czyli głośny statek-bar, stoi w The Bight. Z dziećmi bierzcie boję w północno-wschodniej części zatoki, z dala od muzyki.",
            chips: [["book", "Lot czarterowy SXM → EIS"]]
          },
          {
            d: 2, label: "Pn 15 II", title: "Jaskinie piratów z latarkami i lody na Cooper", leg: "Norman (Caves, Indians) → Salt Island → Cooper Island",
            nm: 9, h: "1,5 h", at: [18.386, -64.513], via: [[18.33, -64.628], [18.37, -64.6], [18.37, -64.545]], stop: "Cooper Island",
            plan: [["08:00", "The Caves: wpływamy z wodoodpornymi latarkami w głąb groty. Pomarańczowe gąbki na ścianach wyglądają jak skarb."], ["10:00", "The Indians: płytki ogród koralowy (boja dzienna, limit 90 min)."], ["13:00", "Salt Island i wrak RMS Rhone. Rufę na 6–10 m zobaczą z powierzchni dorośli i ośmiolatek, ale tylko przy spokojnej wodzie."], ["16:00", "Cooper Island: lody z Coffee Box i żółwie w płytkiej trawie morskiej tuż przed plażą."]],
            tip: "Boja na Cooper Island: rezerwacja w BoatyBall o 7:00 rano (pomarańczowa, $70). Wolne miejsca znikają w kilka sekund, dlatego dane jachtu i kartę zapiszcie w aplikacji wcześniej.",
            chips: [["kids", "Jaskinie z latarkami"]]
          },
          {
            d: 3, label: "Wt 16 II", title: "The Baths o świcie i tarpony o 17:00", leg: "Cooper → The Baths → North Sound (Saba Rock)",
            nm: 16, h: "2,5 h", at: [18.503, -64.358], via: [[18.43, -64.448], [18.47, -64.458], [18.506, -64.42], [18.512, -64.385]], stop: "North Sound · Saba Rock",
            plan: [["06:45", "Odcumowanie. Dzieci jedzą śniadanie w drodze."], ["07:15", "Boja przy The Baths (najpierw sprawdzamy bathsflagstatus.com, czerwona flaga oznacza zamknięte). Ponton przypinamy do liny, do brzegu płyniemy wpław."], ["07:30", "Labirynt granitowych głazów, w którym nie ma jeszcze nikogo. Liny, drabinki i świetliste baseny to dla dzieci najlepszy plac zabaw na świecie."], ["10:15", "Kiedy przypływają promy, my już stawiamy żagle na północ."], ["17:00", "Saba Rock: karmienie metrowych tarponów przy pomoście."]],
            local: "Na skały koniecznie buty do wody. Opłata to $10 od dorosłego i $5 od dziecka. Aparat w wodoszczelnym etui.",
            chips: [["kids", "Labirynt głazów"], ["kids", "Tarpony 17:00"]]
          },
          {
            d: 4, label: "Śr 17 II", title: "Dzień w lagunie i pokaz piratów", leg: "Postój w North Sound",
            h: "postój", at: [18.498, -64.388], stop: "Leverick Bay",
            plan: [["09:00", "Bitter End: kajaki, SUP i pierwsza lekcja żeglowania na Hobie Cat (ośmiolatek z instruktorem)."], ["12:30", "Lunch w Hog Heaven, 300 m nad laguną. Widać Necker i płaską Anegadę."], ["15:00", "Przeprowadzka na boję w Leverick Bay (BoatyBall)."], ["17:00", "Leverick Bay: pokaz Michaela Beansa „Happy Arrrr”, piraci, piosenki i konkursy dla dzieci."]],
            chips: [["kids", "Pokaz piratów"]]
          },
          {
            d: 5, label: "Czw 18 II", title: "Anegada: flamingi i legwany", leg: "North Sound → Setting Point, Anegada",
            nm: 14, h: "2 h", at: [18.722, -64.383], via: [[18.53, -64.372], [18.7, -64.39]], stop: "Setting Point, Anegada",
            plan: [["08:30", "Dwie godziny półwiatrem. Wyspę widać dopiero z 4–5 mil, bo ma najwyżej 8 m wysokości."], ["11:00", "Otwarte auto plażowe. Flamingo Pond (jest luneta) i ośrodek hodowli legwanów skalnych w The Settlement (wstęp wolny, datki mile widziane)."], ["13:00", "Loblolly Bay: rafa zatrzymuje fale 100 m od brzegu, a przy plaży jest płytki, bezpieczny brodzik."], ["16:00", "Zamawiamy homara na kolację: Wonky Dog albo Neptune's Treasure, najpóźniej do 16:00."], ["18:30", "Kolacja z grilla na plaży, ze stopami w piasku."]],
            tip: "Na Anegadę wypływamy tylko przy wietrze poniżej 25 kn i bez północnej fali. Wchodzimy torem przy wysokim słońcu.",
            chips: [["kids", "Flamingi i legwany"], ["book", "Homar do 16:00"]]
          },
          {
            d: 6, label: "Pt 19 II", title: "Ryby z bliska i basen ze zjeżdżalnią", leg: "Anegada → Monkey Point (Guana) → Marina Cay",
            nm: 17, h: "2,5 h", at: [18.46, -64.53], via: [[18.52, -64.47], [18.47, -64.575]], stop: "Marina Cay",
            plan: [["08:30", "Z wiatrem, z powrotem pod osłonę wysp."], ["11:00", "Monkey Point: najlepszy snorkeling dla pięciolatka na BVI. Ławice ryb, tarpony i żółwie tuż pod powierzchnią."], ["14:00", "Marina Cay (boja BoatyBall) i obok Scrub Island: basen resortu dostępny przez ResortPass."], ["19:00", "Kolacja w Marina Cay Bar & Grill."]],
            chips: [["kids", "Monkey Point"]]
          },
          {
            d: 7, label: "Sob 20 II", title: "Pełnia: kule ognia w Trellis Bay", leg: "Marina Cay → Trellis Bay",
            nm: 1, h: "15 min", at: [18.447, -64.533], stop: "Trellis Bay",
            plan: [["09:00", "Spokojny poranek, SUP i kąpiel."], ["12:00", "Trellis Bay: targ i Aragorn's Studio (rzemiosło, warsztaty)."], ["18:00", "Fireball Full Moon Party: impreza rodzinna i darmowa. Moko jumbies na szczudłach."], ["20:00", "Na wodzie płoną metalowe rzeźby. Dzieci zapamiętają to na zawsze."]],
            tip: "Boję w Trellis Bay rezerwujemy rano w BoatyBall. W noc pełni zatoka jest pełna. Pełnia przypada 20 lutego (±1 dzień), datę potwierdźcie na trellisbaymarket.com.",
            chips: [["kids", "Fireball Party"]]
          },
          {
            d: 8, label: "Nd 21 II", title: "Wyspa z kreskówki i jacuzzi z fal", leg: "Trellis Bay → Sandy Spit → Diamond Cay → Great Harbour, Jost Van Dyke",
            nm: 16, h: "2,5 h", at: [18.441, -64.751], via: [[18.475, -64.555], [18.49, -64.6], [18.462, -64.66], [18.452, -64.705]], stop: "Great Harbour, Jost Van Dyke",
            plan: [["08:00", "Wzdłuż północnego brzegu Tortoli."], ["10:30", "Sandy Spit: obręcz białego piasku z kilkoma palmami. Dzieci obiegają całą wyspę w 2 minuty."], ["12:30", "Diamond Cay: lunch w Foxy's Taboo i 15 minut spacerem do Bubbly Pool. Fale wpadają przez skalną bramę i robią naturalne jacuzzi."], ["17:00", "Great Harbour: ulica z piasku i Foxy's."]],
            local: "Do Bubbly Pool idziemy tylko przy umiarkowanej fali. Przy dużym swellu kąpiel jest niebezpieczna.",
            chips: [["kids", "Bubbly Pool"]]
          },
          {
            d: 9, label: "Pn 22 II", title: "Soggy Dollar i basen na Peter Island", leg: "Great Harbour → White Bay → Peter Island (Sprat Bay)",
            nm: 11, h: "2 h", at: [18.355, -64.574], via: [[18.443, -64.756], [18.42, -64.735], [18.385, -64.715], [18.37, -64.65]], stop: "Peter Island · Sprat Bay",
            plan: [["09:00", "White Bay: do baru wpław (stąd nazwa Soggy Dollar). Dzieci dostają Virgin Painkiller z gałką muszkatołową."], ["12:00", "Przez West End na wschód, po płaskiej wodzie Kanału Drake'a."], ["14:00", "Peter Island Yacht Club: boja ok. $60, pakiet Yacht Club Experience ok. $50/os. z basenem, plażą Deadman's i barem Drunken Pelican."], ["19:00", "Ostatnia kolacja na pokładzie i rozdanie „dyplomów młodego żeglarza”."]],
            chips: [["kids", "Virgin Painkiller"]]
          },
          {
            d: 10, label: "Wt 23 II", title: "Powrót", leg: "Peter Island → baza → EIS → SXM → CDG",
            nm: 5, h: "1 h", at: [18.425, -64.615], via: [[18.39, -64.6]], stop: "Road Town, Tortola",
            plan: [["07:30", "Godzina do bazy, zdanie jachtu o 9:00."], ["12:00", "Lot EIS → SXM (Winair/interCaribbean albo czarter)."], ["Wieczór", "Air France SXM → CDG nocnym lotem."]],
            local: "Na powrót zostawcie co najmniej 4 h zapasu między lądowaniem na SXM a odlotem do Paryża."
          }
        ]
      },
      adults: {
        title: "St. Barths i BVI: 2 noce w willi, 9 nocy pod żaglami.",
        summary: "Przykładowo 12–23 II 2027. Na początek St. Barths: willa dla 10 osób, Colombier, Loulou i Zuma. Potem lot czarterowy na Tortolę i 9 nocy na BVI z nurkowaniem na Rhone, kitem na Anegadzie i pełnią w Trellis Bay.",
        chips: [["≈ 100 NM", "łącznie"], ["2 + 9", "nocy (willa + jacht)"], ["3", "nurkowania do wyboru"], ["Pełnia", "sob 20 II"], ["Start", "pt 12 II"]],
        days: [
          {
            d: 0, label: "Pt 12 II", title: "St. Martin → St. Barths", leg: "Warszawa → CDG → SXM → St. Barths (15 min samolotem albo 45 min promem)",
            at: [17.897, -62.851], stop: "Gustavia, St. Barths",
            plan: [["15:30", "Lądowanie na SXM. Przesiadka do awionetki (Winair, St Barth Commuter) albo prom Great Bay Express z Philipsburga."], ["17:30", "Willa z 5 sypialniami na wzgórzach Lurin albo Gustavii (Wimco, Sibarth)."], ["21:00", "Kolacja w Zuma (Gustavia) albo Bonito. Bez rezerwacji nie ma szans."]],
            local: "Shellona już nie istnieje: Shell Beach przejął Loulou, beach club hotelu Fouquet's (dawny Carl Gustaf). Do Le Toiny i Gyp Sea jedzie się samochodem, pontonem tam nie dopłyniecie.",
            chips: [["book", "Willa"], ["book", "Zuma / Bonito"]]
          },
          {
            d: 1, label: "Sob 13 II", title: "Colombier, Loulou i Saline", leg: "Dzień na St. Barths",
            at: [17.925, -62.868], via: [[17.9, -62.87]], stop: "Anse de Colombier",
            plan: [["08:30", "Szlak z Flamands do Anse de Colombier (30 min). Do zatoki nie prowadzi żadna droga, w wodzie żółwie i orleń cętkowany."], ["12:00", "Wynajęta łódź dzienna zabiera was z Colombier na lunch w Loulou na Shell Beach."], ["16:30", "Saline albo Gouverneur na zachód słońca."], ["21:00", "Kolacja w Le Tamarin albo Langosteria (Cheval Blanc)."]],
            local: "Boje w Colombier są darmowe: kto pierwszy, ten lepszy, maksymalnie 96 h i 25 m długości. W marcu (17–21 III) przypływa flota St. Barths Bucket, w lutym jest jeszcze spokojnie. Les Voiles de St Barth odwołano od 2024 roku.",
            chips: [["book", "Day boat"], ["book", "Loulou"]]
          },
          {
            d: 2, label: "Nd 14 II", title: "Lot czarterowy, jacht i Walentynki w The Drake", leg: "SBH → EIS (czarter) → baza → Peter Island",
            nm: 6, h: "1 h", at: [18.355, -64.574], flight: true, stop: "Peter Island · Sprat Bay",
            plan: [["10:00", "Czarter z St. Barths: dwie Cessny Caravan po 9 miejsc albo Twin Otter."], ["12:30", "Przejęcie jachtu. Zakupy i wino już na pokładzie."], ["16:00", "Peter Island Yacht Club: boja ok. $60, pakiet Yacht Club Experience ok. $50/os. (basen, korty, plaża Deadman's)."], ["20:00", "Walentynkowa kolacja w The Drake, steakhouse resortu otwartego po 7 latach odbudowy w grudniu 2024."]],
            chips: [["book", "Lot czarterowy"], ["book", "The Drake"]]
          },
          {
            d: 3, label: "Pn 15 II", title: "Indians o 7:30, Willy T wieczorem", leg: "Peter Island → Norman Island",
            nm: 5, h: "45 min", at: [18.318, -64.618], via: [[18.345, -64.6], [18.33, -64.628]], stop: "The Bight, Norman Island",
            plan: [["07:30", "The Indians przed wszystkimi: boja NPT, limit 90 min, ściana od 2 do 15 m."], ["10:00", "The Caves z latarkami. Najgłębsza grota jest po lewej."], ["13:00", "Lunch w Pirates Bight."], ["15:30", "Benures Bay: cisza i pływanie."], ["21:00", "Willy T: skoki z górnego pokładu dla odważnych i najgłośniejszy bar na BVI."]],
            tip: "Na kolację zamykamy jacht na klucz. The Bight to jedno z miejsc, gdzie CSSN notuje kradzieże gotówki z jachtów, kiedy załoga jest na brzegu."
          },
          {
            d: 4, label: "Wt 16 II", title: "Nurkowanie na RMS Rhone i 280 rumów", leg: "Norman → Salt Island → Cooper Island",
            nm: 8, h: "1,5 h", at: [18.386, -64.513], via: [[18.33, -64.628], [18.37, -64.6], [18.37, -64.545]], stop: "Cooper Island",
            plan: [["08:00", "RMS Rhone (1867): dziób na 24 m dla nurków (Blue Water Divers albo Sail Caribbean Divers podpływają na jacht), rufa i śruba na 6–10 m dla snorkelujących."], ["12:00", "Cooper Island Beach Club: lunch i piwo z solarnego mikrobrowaru."], ["17:00", "Rum bar z ponad 280 butelkami: degustacja z barmanem o zachodzie słońca."]],
            tip: "Boja na Cooper: BoatyBall o 7:00 rano (pomarańczowa $70, biała z kodem QR $50 bez rezerwacji).",
            chips: [["book", "Nurkowanie Rhone"], ["adults", "280 rumów"]]
          },
          {
            d: 5, label: "Śr 17 II", title: "The Baths o 7:15, kolacja w Nova", leg: "Cooper → The Baths → Oil Nut Bay (North Sound)",
            nm: 17, h: "2,5 h", at: [18.507, -64.333], via: [[18.43, -64.448], [18.47, -64.458], [18.506, -64.42], [18.512, -64.38]], stop: "Oil Nut Bay",
            plan: [["06:30", "Odcumowanie. O 7:15 boja NPT przy The Baths albo Devil's Bay (czerwona flaga na bathsflagstatus.com oznacza zamknięte)."], ["07:30", "Szlak przez głazy w ciszy, śniadanie w Top of the Baths."], ["10:00", "Gdy przypływają promy, stawiamy żagle na północ."], ["15:00", "Oil Nut Bay: marina, Marina Village i beach club na day pass (rezerwacja przez marina@oilnutbay.com)."], ["20:00", "Kolacja w Nova, restauracji nad wodą."]],
            chips: [["book", "Nova + day pass"]]
          },
          {
            d: 6, label: "Czw 18 II", title: "North Sound: eFoil, kite i tarpony", leg: "Postój w North Sound",
            h: "postój", at: [18.498, -64.359], stop: "Bitter End · Saba Rock",
            plan: [["09:00", "Bitter End: eFoil, kite, Hobie Cat."], ["12:30", "Lunch w Hog Heaven, 300 m nad laguną z widokiem na Necker i Anegadę."], ["17:00", "Saba Rock: karmienie tarponów, potem drinki."], ["20:00", "Kolacja w Bitter End Clubhouse."]],
            local: "Na Necker nie da się wpaść z wizytą. Zostaje wynajęcie całej wyspy albo pobyt w ramach „Celebration Weeks”. Necker Cup odbywa się na przełomie listopada i grudnia, więc w lutym go nie ma."
          },
          {
            d: 7, label: "Pt 19 II", title: "Anegada: kite, flamingi i homar", leg: "North Sound → Setting Point, Anegada",
            nm: 14, h: "2 h", at: [18.722, -64.383], via: [[18.53, -64.372], [18.7, -64.39]], stop: "Setting Point, Anegada",
            plan: [["08:00", "14 NM półwiatrem, do toru wejściowego wchodzimy w pełnym słońcu."], ["10:30", "Auto terenowe: Flamingo Pond (luneta), potem Cow Wreck Beach."], ["13:00", "Loblolly Bay: snorkeling na rafie i lunch w Big Bamboo."], ["15:00", "Kite w Anegada Beach Club (lekcje i sprzęt na miejscu)."], ["16:00", "Do tej godziny trzeba zamówić homara (Wonky Dog albo Neptune's Treasure)."]],
            local: "Na wschodnim krańcu wyspy leżą kilkumetrowe kopce z muszli conch, usypywane przez wieki. Dopłyniecie tam z lokalnym przewodnikiem. Horseshoe Reef pochłonęła ponad 300 statków.",
            chips: [["book", "Homar do 16:00"], ["adults", "Kite"]]
          },
          {
            d: 8, label: "Sob 20 II", title: "Wrak Chikuzen i pełnia w Trellis Bay", leg: "Anegada → (Chikuzen) → Monkey Point → Trellis Bay",
            nm: 18, h: "2,5 h", at: [18.447, -64.533], via: [[18.52, -64.47], [18.47, -64.575]], stop: "Trellis Bay",
            plan: [["08:00", "Nurkowie: wrak Chikuzen na 23–27 m, otwarta woda, ławice barakud. Nurkowanie dla zaawansowanych, z centrum nurkowym."], ["12:00", "Monkey Point (Guana): snorkeling z tarponami."], ["15:00", "Trellis Bay: Aragorn's Studio (boję trzeba zarezerwować o 7:00)."], ["20:00", "Fireball Full Moon: metalowe kule płonące na wodzie, moko jumbies i rum punch."]],
            chips: [["adults", "Nurkowanie Chikuzen"]]
          },
          {
            d: 9, label: "Nd 21 II", title: "Sandy Spit, Bubbly Pool i Soggy Dollar", leg: "Trellis Bay → Sandy Spit → Diamond Cay → White Bay → Great Harbour",
            nm: 17, h: "2,5 h", at: [18.441, -64.751], via: [[18.475, -64.555], [18.49, -64.6], [18.462, -64.66], [18.452, -64.705]], stop: "Great Harbour, Jost Van Dyke",
            plan: [["08:30", "Sandy Spit przed 10:00, kiedy na wysepce nie ma nikogo."], ["10:30", "Diamond Cay: 15 minut ścieżką do Bubbly Pool, potem lunch w Foxy's Taboo."], ["14:00", "White Bay: wpław do Soggy Dollar na Painkillera, wymyślonego właśnie tutaj w latach 70. Spokojniej i elegancko jest obok, w Hendo's Hideout."], ["18:00", "Great Harbour: Foxy's (Foxy Callwood, rocznik 1938, wciąż śpiewa piosenki o załogach), kolacja w Corsairs."]],
            chips: [["adults", "Painkiller u źródła"]]
          },
          {
            d: 10, label: "Pn 22 II", title: "Rum z Callwood i rafa w Brewers Bay", leg: "Great Harbour → Cane Garden Bay → West End → baza",
            nm: 16, h: "2,5 h", at: [18.425, -64.615], via: [[18.432, -64.662], [18.445, -64.7], [18.395, -64.725], [18.375, -64.66], [18.39, -64.625]], stop: "Road Town, Tortola",
            plan: [["09:00", "Cane Garden Bay: Callwood Distillery, ok. 400 lat tradycji (pon.–sob., w niedziele zamknięte)."], ["11:00", "Brewers Bay: rafa bez tłumów."], ["14:00", "Przez West End do bazy, tankowanie."], ["20:00", "Pożegnalna kolacja od hostessy na pokładzie i rum z Callwood."]],
            chips: [["adults", "Destylarnia Callwood"]]
          },
          {
            d: 11, label: "Wt 23 II", title: "Powrót", leg: "Baza → EIS → SXM → CDG",
            plan: [["09:00", "Zdanie jachtu."], ["12:00", "EIS → SXM (Winair, interCaribbean albo czarter)."], ["Wieczór", "Air France SXM → CDG."]],
            local: "Między ostatnim nurkowaniem (sobota, Chikuzen) a lotem we wtorek jest ponad 24 h, więc zasada zachowana."
          }
        ]
      }
    }
  },

  /* ------------------------------------------------------------------ DESTINATIONS */
  destinations: [
    {
      id: "martinique", region: "south", name: "Martynika", country: "Francja · UE · EUR", img: "assets/martinique-diamond-rock.jpg",
      tag: "Francuska kuchnia i rum AOC u stóp wulkanu z listy UNESCO.", hook: "Start trasy południowej",
      facts: ["Baza: Le Marin", "Lot: AF z CDG", "Rum AOC", "UNESCO 2023"],
      why: "To jedyne miejsce na świecie, gdzie rum ma apelację AOC (rhum agricole robi się ze świeżego soku z trzciny, a nie z melasy). Od 2023 r. wulkany i lasy północy, z Montagne Pelée, są na liście UNESCO. Le Marin to największa baza czarterowa francuskich Karaibów, z europejskimi supermarketami i najłatwiejszym w regionie wyborem jachtów z 6 kabinami.",
      insider: ["Luty to sezon żniw trzciny, więc destylarnie naprawdę pracują. Neisson (Le Carbet) prowadzi rezerwowane degustacje starych roczników w „Salle Paradis”. La Favorite to ostatnia rodzinna destylarnia napędzana parą.", "Żółwie w Anse Dufour i Anse Noire są najlepsze o 7–9 rano. Dotknięcie żółwia jest karane grzywną do €150 tys.", "W Grande Anse d'Arlet kotwiczenie jest ograniczone, a boje ZMEL rezerwuje się przez VHF 09.", "Rocher du Diamant to jedyna skała, którą Royal Navy wpisała do floty jako okręt (HMS Diamond Rock, 1804)."],
      kids: ["Habitation Clément: ogród rzeźb i figowców, w którym można biegać", "Sainte-Anne: płytki piasek, idealny na pierwszy dzień", "Żółwie w Anse d'Arlet widoczne z powierzchni"],
      adults: ["Degustacja w Neisson albo HSE (masterclass na zapisy)", "Nurkowanie w jaskini pod Rocher du Diamant", "Le Petibonum (Le Carbet): bar z rumem i zachody słońca szefa Guya Ferdinanda"],
      eat: ["Le Petibonum, Le Carbet (rezerwacja)", "Le Belem w Cap Est", "Kolacja z nogami w piasku w Grande Anse d'Arlet"],
      skipper: "Nie nocujcie w marinie. Pierwsza noc w Sainte-Anne. Do St. Lucii najlepiej wyjść rano z Anse d'Arlet, wtedy kanał przechodzi się półwiatrem."
    },
    {
      id: "stlucia", region: "south", name: "St. Lucia", country: "Niepodległa · XCD", img: "assets/st-lucia-pitons.jpg",
      tag: "Dwa wulkaniczne stożki z listy UNESCO, ciepłe błoto i piątkowe imprezy na ulicy.", hook: "Pitony i Jump-Up",
      facts: ["Boja SMMA $20/noc", "Gros Piton: z przewodnikiem", "Jump-Up: piątki"],
      why: "Gros Piton (798 m) i Petit Piton wyrastają prosto z głębokiej wody, a jacht cumuje na boi dokładnie między nimi. Wyspa czternaście razy przechodziła z rąk do rąk między Anglią i Francją. Kreolska kuchnia jest tu najlepsza na całej trasie.",
      insider: ["Gros Islet Friday Street Party odbywa się co piątek. Anse La Raye Fish Fry to dziś głównie ostatni piątek miesiąca, a Dennery Fish Fiesta jest w soboty.", "Do Jade Mountain Club wchodzą tylko goście hotelu (16+). Na kolację z widokiem z zewnątrz idźcie do Dasheene w Ladera (OpenTable) albo do Anse Chastanet.", "Ranger SMMA to nie „boat boy”: ranger chodzi w mundurze i wypisuje pokwitowanie, ceny boat boya ustala się z góry.", "W lipcu 2026 na Anse Cochon zderzyły się łodzie imprezowe, a na zakotwiczony jacht ktoś wtargnął. Nie nocujemy tam."],
      kids: ["Sulphur Springs: kąpiel w ciepłym błocie przed 9:00", "Hotel Chocolat: robienie własnej tabliczki czekolady", "Tet Paul: 45 minut spaceru z widokiem na Pitony"],
      adults: ["Gros Piton o świcie z przewodnikiem (ok. $50/os., start przed 9:00)", "Dryf Superman's Flight pod Petit Pitonem", "Gros Islet Jump-Up w piątek"],
      eat: ["Dasheene, Ladera (zachód słońca)", "Hotel Chocolat, Rabot Estate", "Treehouse, Anse Chastanet"],
      skipper: "Na kotwicę stajemy pod Pigeon Island, nie w marinie. Pod Pitonami spadają z gór szkwały, więc boję bierzemy na długiej linie, a ponton na noc idzie w górę. Odprawę wyjściową da się zrobić w Soufrière."
    },
    {
      id: "stvincent", region: "south", name: "St. Vincent", country: "SVG · XCD", img: "assets/st-vincent-cumberland.jpg",
      tag: "Dziki wulkaniczny gigant. Najlepiej oglądać go z wody.", hook: "Delfiny, nie nocleg",
      facts: ["La Soufrière 1234 m", "Erupcja 2021", "Tylko przelotem"],
      why: "Zawietrzny brzeg wygląda jak park jurajski: zielone kaniony bez dróg i czarne plaże. Rów oceaniczny zaczyna się pół mili od klifów, więc często pływają tu delfiny długoszczękie i grindwale. To najpiękniejsza godzina długiego przelotu na Bequię.",
      insider: ["CSSN: w styczniu 2025 była próba napadu z bronią w Kearton's Bay. W 2025 SVG miało 12 incydentów z jachtami (wzrost o 71%). Zatoki NW tylko w dzień, a najlepiej wcale.", "Dark View Falls otwarto ponownie po erupcji w 2021. Jeśli chcecie je zobaczyć, jedźcie z Bequii łodzią z przewodnikiem, a nie jachtem na noc.", "Wallilabou to plan filmowy „Piratów z Karaibów”, dziś mocno podniszczony."],
      kids: ["Delfiny przy dziobie: dzieci siedzą w kokpicie w kamizelkach", "Wypatrywanie wielorybów przez lornetkę"],
      adults: ["Dark View Falls przy dodatkowym dniu, z przewodnikiem z Bequii", "Wędka trollingowa: mahi-mahi na kolację"],
      eat: ["Nie planujemy (jedzenie na pokładzie w trakcie przelotu)"],
      skipper: "Płyniemy 1–1,5 mili od brzegu, gdzie jest wiatr spływający z dolin i płaska woda. Pod wysokimi klifami czasem zupełnie siada wiatr, wtedy na godzinę włączamy silnik."
    },
    {
      id: "bequia", region: "south", name: "Bequia", country: "SVG · port wejścia", img: "assets/bequia-admiralty-bay.jpg",
      tag: "Wyspa szkutników i wielorybników. Najsympatyczniejsza zatoka na Grenadynach.", hook: "Stara dusza żeglarstwa",
      facts: ["Odprawa SVG", "Moonhole: tylko z wody", "Regaty: Wielkanoc"],
      why: "Na 18 km² nie ma sieciowych hoteli. Jest Belmont Walkway nad wodą, warsztaty modeli łodzi i Admiralty Bay pełna jachtów z całego świata. Tu najłatwiej zrobić odprawę do SVG i zjeść najlepszą pizzę na Karaibach.",
      insider: ["Moonhole to prywatne osiedle z lat 60.: kamienne domy w skalnym łuku, bez szyb w oknach. Zwiedzania nie ma, ale z pontonu wszystko dobrze widać.", "Old Hegg Turtle Sanctuary działa nieregularnie, odkąd Brother King się wycofał. Dzwońcie przed wizytą.", "Bequia Music Fest: 27–31 I 2027. Easter Regatta: 25–29 III 2027 (w zatoce będzie tłoczno).", "W 2025 CSSN odnotował 5 incydentów w Admiralty Bay. Ponton na noc w górę, jacht zamykamy."],
      kids: ["Model łodzi ze Sargeant Brothers", "Princess Margaret Beach: płytko i z cieniem", "Pizza w Mac's"],
      adults: ["Lunch w Firefly Bequia (plantacja i sól Grenadine Sea Salt)", "Nurkowanie: Devil's Table, The Wall", "Kolacja w Sugar Reef na Crescent Beach"],
      eat: ["Mac's Pizza & Kitchen", "Fig Tree (Cheryl Johnson)", "Sugar Reef, Firefly Bequia", "Jack's Beach Bar"],
      skipper: "Kotwiczymy przed Princess Margaret albo w Lower Bay, z dala od toru promu. Zimą przy północnym swellu spokojniej jest w północnej części zatoki."
    },
    {
      id: "mustique", region: "south", name: "Mustique", country: "SVG · prywatna wyspa", img: "assets/mustique-basils-bar.jpg",
      tag: "Prywatna wyspa księżniczki Małgorzaty, Jaggera i Bowiego. Pod warunkiem dyskrecji goście z jachtów są tu mile widziani.", hook: "Środa w Basil's",
      facts: ["Boja EC$200–220 / do 3 nocy", "Drony zakazane", "Blues Fest 20 I – 4 II"],
      why: "W 1958 r. Colin Tennant kupił wyspę za 45 tys. funtów i podarował działkę księżniczce Małgorzacie. Dziś stoi tu ok. 100 willi, nie ma paparazzich ani dronów, a drogi przypominają zadbany park. Basil's Bar to jeden z najsłynniejszych barów na Karaibach.",
      insider: ["Jump-up w Basil's jest w każdą środę: kolacja od 18:00, zespół ok. 21:30. Rezerwacja obowiązkowa.", "Mustique Blues Festival 2027: 20 I – 4 II w Basil's.", "Mule (wózek): kierowca 17+ z prawem jazdy i tymczasowym pozwoleniem SVG (ok. $38).", "Montezuma Shoal (0,9 m) leży 0,7 mili na zachód od Britannia Bay. Co sezon ktoś na niej kończy rejs."],
      kids: ["Żółwie lądowe na poboczach dróg", "Piknik w altanach na Macaroni Beach", "Lody w Cotton House"],
      adults: ["Środowy jump-up w Basil's", "Lunch w Firefly Mustique", "Popołudnie na werandzie Cotton House"],
      eat: ["Basil's Bar (środa)", "Cotton House: Veranda, Beach Café", "Firefly"],
      skipper: "Kotwiczenie jest zakazane, tylko boje Mustique Moorings. Przy wietrze z północy Britannia Bay buja, więc wszystko w kambuzie trzeba zabezpieczyć."
    },
    {
      id: "mayreau", region: "south", name: "Canouan & Mayreau", country: "SVG", img: "assets/mayreau-salt-whistle.jpg",
      tag: "Marina superjachtów i wyspa z jedną drogą. Dzień kontrastów.", hook: "Widok na Tobago Cays",
      facts: ["SWB boja EC$60", "Sandy Lane YC: port wejścia", "~300 mieszkańców"],
      why: "Canouan to Mandarin Oriental i Sandy Lane Yacht Club, marina dla jachtów do 100 m. Mayreau ma jedną betonową drogę, kościółek na wzgórzu i Salt Whistle Bay, chyba najbardziej fotogeniczne kotwicowisko Grenadyn. Przesmyk przerwany przez huragan Beryl został odbudowany.",
      insider: ["Ze wzgórza przy kościele na Mayreau widać całą mozaikę raf Tobago Cays. Najlepiej o zachodzie słońca.", "Gdy Salt Whistle Bay jest pełna, nocujemy w Saline Bay, 1 milę dalej, gdzie jest pusto.", "W Mandarin Oriental zjecie także bez nocowania, ale trzeba zarezerwować (Tides, Lagoon Café). W Sandy Lane YC jest Shenanigans i Foxy Jack's."],
      kids: ["Salt Whistle Bay: spokojna woda jak w basenie", "Spacer pod kościółek"],
      adults: ["Last Bar Before the Jungle", "Righteous & Sons (rastafariański bar w wiosce)", "Lunch w Mandarin Oriental"],
      eat: ["Shenanigans / Foxy Jack's (Canouan)", "Mandarin Oriental (rezerwacja)", "Last Bar Before the Jungle (SWB)"],
      skipper: "Canouan to też port wejścia SVG, przydatny przy zmianie planów. W Salt Whistle Bay kotwica tylko na piasku. Po 15:00 robi się ciasno."
    },
    {
      id: "tobago", region: "south", name: "Tobago Cays", country: "SVG · park morski", img: "assets/grenadines-tobago-cays.jpg",
      tag: "Pięć bezludnych wysepek za czteromilową rafą. Główny powód, żeby płynąć na Południe.", hook: "Żółwie po pas",
      facts: ["EC$15/os./doba", "EC$60/boja", "BBQ: EC$25–45 pozwolenie"],
      why: "Horseshoe Reef zatrzymuje cały Atlantyk, a za nią leży laguna o głębokości 2–4 m we wszystkich odcieniach turkusu. Przy Baradal żółwie zielone pasą się na trawie metr od maski. Wieczorem lokalni gospodarze rozpalają grilla na plaży Petit Bateau.",
      insider: ["Opłaty bez zmian od 2023: EC$15 od osoby na dobę i EC$60 za boję albo kotwicę. Płacicie rangerowi albo online przez TCMP Pay.", "Sezon na homary trwa mniej więcej od października do kwietnia. BBQ zamawia się rano (Romeo, Alphonso, Big Mama).", "Petit Tabac to wysepka z „Piratów z Karaibów”, na której porzucono Jacka Sparrowa.", "Do laguny wpływamy tylko przy wysokim słońcu (9:30–15:30), bo mapy mylą się tu o 30–50 m."],
      kids: ["Baradal: żółwie w wodzie po pas", "Legwany na wysepkach", "BBQ na plaży, z wcześniejszą kolacją"],
      adults: ["Dryf przy Horseshoe Reef z pontonem", "Homar z grilla pod Drogą Mleczną", "Kitesurfing przy Union (JT Pro Center)"],
      eat: ["Beach BBQ na Petit Bateau (zamówienie rano)"],
      skipper: "Wpływamy wejściem północnym od Mayreau. Prąd płynie przez rafę na zachód z prędkością 0,8–1,5 kn, dlatego na zewnętrzną rafę tylko pontonem. Najlepiej stanąć na boi w przesmyku między Petit Rameau a Petit Bateau."
    },
    {
      id: "carriacou", region: "south", name: "Union & Carriacou", country: "SVG / Grenada", img: "assets/carriacou-sandy-island.jpg",
      tag: "Bar z muszli, bezludna ławica i szkutnicy, którzy budują łodzie bez rysunków.", hook: "Wyspy po huraganie",
      facts: ["Wyjście z SVG: Clifton", "Wejście: Tyrrel Bay", "PSV i Palm: zamknięte"],
      why: "Huragan Beryl w lipcu 2024 uszkodził ok. 90% budynków na Union. Port, lotnisko i bary działają, a lokalni ludzie witają żeglarzy z wielką serdecznością. Na Carriacou potomkowie szkockich cieśli wciąż budują drewniane slupy „na oko”, bez planów.",
      insider: ["Petit St Vincent jest zamknięty i nie podał daty otwarcia. Palm Island przechodzi przebudowę na Voaara (otwarcie w 2027, termin się przesuwa). Nie planujcie tam kolacji.", "Sparrow's Beach Club leży na Big Sand (Union), a nie w Chatham Bay. W Chatham Bay działa Tenuta.", "Happy Island Jantiego odbudowano ze zbiórki wśród żeglarzy. Sprawdźcie na miejscu, czy działa.", "Carriacou Maroon & String Band Festival: 23–25 IV 2027."],
      kids: ["Happy Island: wysepka z muszli", "Sandy Island: bezludna wyspa jak z bajki", "Paradise Beach"],
      adults: ["Warsztaty szkutnicze w Windward", "Kolacja na Paradise Beach", "Ostrygi z namorzynów w Tyrrel Bay"],
      eat: ["Paradise Beach Club", "Off the Hook (Paradise Beach)", "Lambi Queen, Slipway (Tyrrel Bay)"],
      skipper: "Odprawa wejściowa do Grenady tylko w Tyrrel Bay, nie w Hillsborough. Pozwolenie na pływanie dla jachtu 40–60 ft kosztuje EC$75 na miesiąc, płatne gotówką. Mopion? Tylko przy spokojnej pogodzie i na postój dzienny."
    },
    {
      id: "grenada", region: "south", name: "Grenada", country: "Grenada · XCD", img: "assets/grenada-stgeorges-carenage.jpg",
      tag: "Wyspa przypraw: czekolada, rum z kołem wodnym i podwodna galeria.", hook: "Finał trasy południowej",
      facts: ["Molinière $7/os.", "Kick 'em Jenny: 1,5 km", "Lot: BA / Virgin"],
      why: "St. George's to jedna z najpiękniejszych kolonialnych stolic Karaibów. Pod wodą w Molinière stoi ponad 80 rzeźb, w tym „Vicissitudes” i kolorowy „Coral Carnival” Jasona deCaires Taylora. Na lądzie są kakao fine-flavour, gałka muszkatołowa i destylarnia z 1785 r.",
      insider: ["Pearls Airport: wraki kubańskiego An-26 i dwupłatowca An-2 stoją tam od inwazji USA w 1983 r.", "River Antoine (1785): rum 75% nie poleci samolotem, kupujcie 69%.", "Gouyave Fish Friday (piątki od 18:00) jest mniejsze niż przed pandemią, ale wciąż autentyczne. Hash House Harriers biegają w każdą sobotę.", "Opłata w Molinière: $7 od 1 X 2026, $10 od 1 X 2027. Boja kosztuje $10 za godzinę."],
      kids: ["Belmont Estate: „taniec kakao” i gorąca czekolada", "Małpki mona w Grand Etang", "Posągi w Molinière widoczne z powierzchni"],
      adults: ["River Antoine i Pearls Airport", "Niedzielny grill w The Aquarium", "Kolacja w BB's Crabback na Carenage"],
      eat: ["BB's Crabback", "The Aquarium (niedziela)", "Dodgy Dock (środa: street food)", "Coconut Beach, Laluna"],
      skipper: "Przed wyjściem z Carriacou sprawdzamy alert Kick 'em Jenny na uwiseismic.com (żółty oznacza strefę 1,5 km). Obok Molinière stajemy rano, przy dobrym świetle."
    },
    {
      id: "stmartin", region: "north", name: "St. Martin", country: "Francja / Holandia", img: "assets/st-martin-grand-case.jpg",
      tag: "Jedna wyspa, dwa kraje. Kulinarna stolica Karaibów.", hook: "Brama północna",
      facts: ["Lot: AF z CDG, KLM", "Most Simpson Bay: VHF 12", "Grand Case"],
      why: "Od 1648 r. wyspa jest pokojowo podzielona między Francję i Holandię. W Grand Case przy jednej ulicy stoją francuskie restauracje haute cuisine i karaibskie lolo, gdzie grillowany homar kosztuje kilkanaście euro.",
      insider: ["W Le Pressoir jest salonik z rumem i cygarami „Canne & Mélasse”. Stolik rezerwuje się z kilkutygodniowym wyprzedzeniem.", "Loterie Farm: tyrolki Fly Zone i cabany przy Jungle Pool (dla 12 osób rezerwacja konieczna).", "Most w Simpson Bay otwiera się według rozkładu (VHF 12). Ponton w lagunie trzeba na noc podnieść i zamknąć, bo kradzieże między 1:00 a 5:30 zdarzają się regularnie.", "Tintamarre i Rocher Créole to rezerwat: tylko żółte boje, po 21:00 nie wolno zostawać."],
      kids: ["Lolo w Grand Case", "Plaża Maho: samoloty nad głową", "Rainforest Adventures: wyciąg krzesełkowy i zjazd na dętkach (sprawdźcie limity wieku)"],
      adults: ["Flying Dutchman: podobno najbardziej stroma tyrolka świata", "Le Pressoir i Canne & Mélasse", "Calmos Café o zachodzie słońca"],
      eat: ["Le Pressoir", "Ocean 82", "Calmos Café", "Sky's the Limit (lolo)"],
      skipper: "Bareboat z St. Martin nie popłynie na BVI. Zostaje lot. Na tydzień z bazy w St. Martin najlepszy jest trójkąt Tintamarre, St. Barths, Anguilla."
    },
    {
      id: "stbarths", region: "north", name: "St. Barths", country: "Francja · EUR", img: "assets/st-barths-colombier.jpg",
      tag: "Szwedzka historia, francuski szyk i dzika zatoka bez drogi.", hook: "Loulou, Zuma, Colombier",
      facts: ["Colombier: boje darmowe, max 96 h", "Bucket 17–21 III", "Les Voiles: odwołane"],
      why: "Przez sto lat wyspa należała do Szwecji, stąd nazwa Gustavia. Dziś to najbardziej ekskluzywny port Karaibów. Prawdziwy skarb leży jednak gdzie indziej: Anse de Colombier, zatoka, do której nie prowadzi żadna droga.",
      insider: ["Nowości na 2025/26: Shellonę zastąpił Loulou, beach club hotelu Fouquet's. W Gustavii otworzyła się Zuma, w Cheval Blanc jest Langosteria. Guanahani to teraz Airelles.", "Do Le Toiny jedzie się samochodem, bo wybrzeże jest zbyt otwarte na ponton. Sand Bar i Gyp Sea są dostępne pontonem tylko przy spokojnej wodzie.", "W Colombier i przy Île Fourchue boje są darmowe: kto pierwszy, ten lepszy, maksymalnie 96 h i 25 m długości.", "Les Voiles de St Barth odwołano po 2024. Bucket 2027: 17–21 III, ceny wtedy rosną."],
      kids: ["Spacer do Colombier i żółwie", "Shell Beach", "Plaża Saline"],
      adults: ["Lunch w Loulou, kolacja w Zuma albo Bonito", "Le Toiny i Gyp Sea", "Willa na 2 noce zamiast hotelu"],
      eat: ["Loulou (Shell Beach)", "Zuma, Bonito (Gustavia)", "Le Tamarin", "Langosteria (Cheval Blanc)"],
      skipper: "Miejsc w Gustavii nie da się zarezerwować, a odprawę robi się online. Na noc lepsza jest boja w Colombier."
    },
    {
      id: "anguilla", region: "north", name: "Anguilla", country: "Wielka Brytania · XCD", img: "assets/anguilla-channel.jpg",
      tag: "33 plaże z pudrowego piasku i surowe zasady dla jachtów.", hook: "Najlepiej na dzień",
      facts: ["Odprawa: tylko Road Bay", "Pozwolenie: wg tonażu", "Scilly Cay: śr/czw/nd"],
      why: "Piasek koralowy, który nie parzy stóp nawet w południe, i najbardziej wyluzowane beach-bary na Karaibach. Wyspa mocno chroni rafy przed czarterami z St. Martin, więc pozwolenia kosztują sporo.",
      insider: ["Pozwolenie na pływanie liczy się od tonażu: jacht 5–20 t płaci ok. $150 za dzień albo $750 za tydzień, plus opłaty parku i odprawa. Przy jednym dniu taniej wychodzi łódź dzienna z SXM.", "Scilly Cay serwuje lunch zwykle w środy, czwartki i niedziele. Z Island Harbour trzeba dać znak łodzi.", "W Poniedziałek Wielkanocny (29 III 2027) odbywają się wyścigi łodzi w Island Harbour.", "Moonsplash w The Dune Preserve (Bankie Banx) wypada przy marcowej pełni, daty na 2027 jeszcze nie ogłoszono."],
      kids: ["Shoal Bay: płytko i biało", "Sandy Island: bar na ławicy piasku"],
      adults: ["The Dune Preserve: bar zbudowany z wyrzuconego przez morze drewna", "Kolacja w Veya albo Straw Hat", "Scilly Cay: homar i rum punch"],
      eat: ["Blanchard's / Beach Shack (Meads Bay)", "Straw Hat", "Veya (pon.–sob.)", "Tasty's", "Prickly Pear"],
      skipper: "Najpierw Road Bay (flaga Q), potem dzienne boje przy Prickly Pear. Przy północnym swellu zostajemy w Road Bay."
    },
    {
      id: "tortola", region: "north", name: "Tortola", country: "BVI · USD", img: "assets/tortola-cane-garden.jpg",
      tag: "Więcej niż baza czarterowa: rum z 400-letniej destylarni i dzikie północne zatoki.", hook: "Start i meta BVI",
      facts: ["EIS: lotnisko", "Pełnia: Trellis Bay", "Callwood: pn–sob"],
      why: "Większość załóg widzi z Tortoli tylko marinę. Tymczasem są tu Cane Garden Bay z destylarnią Callwood, dzika Brewers Bay z rafą, las mglisty Sage Mountain (523 m) i Trellis Bay z imprezą przy pełni.",
      insider: ["Trellis Bay Fireball Full Moon: darmowa i rodzinna. Start ok. 18:00, kule zapalają się ok. 20:00. Pełnie w 2027: 22 I, 20 II, 22 III.", "Bomba's Shack już nie istnieje: po Irmie nikt go nie odbudował.", "Callwood Distillery: pon.–pt. 8–17, sob. 10–17, w niedziele i we wrześniu zamknięte.", "Marina Cay to dziś Marina Cay Bar & Grill (Pusser's wyprowadził się w 2019) z bojami BoatyBall i eFoilem."],
      kids: ["Fireball Party przy pełni", "Basen na Scrub Island (ResortPass)", "Plaża w Cane Garden Bay"],
      adults: ["Rum z Callwood", "Zachód słońca w Bananakeet (śr.–nd.)", "Kolacja w Brandywine (wt.–nd.)"],
      eat: ["Brandywine Bay", "Bananakeet", "Sugar Mill / Tramonti", "Marina Cay Bar & Grill"],
      skipper: "Cane Garden i Brewers Bay tylko bez północnego swellu. Zimą sprawdzamy prognozę dzień wcześniej."
    },
    {
      id: "norman", region: "north", name: "Norman & Peter Island", country: "BVI", img: "assets/norman-caves.jpg",
      tag: "Prawdziwa wyspa skarbów i odrodzony luksusowy resort.", hook: "Jaskinie i The Drake",
      facts: ["Willy T: The Bight", "Peter Island: od XII 2024", "Boje NPT: 90 min"],
      why: "W 1750 r. piraci ukryli na Norman Island srebro z hiszpańskiego galeonu, a ta historia zainspirowała Stevensona do „Wyspy skarbów”. Obok po 7 latach odbudowy otwarto Peter Island Resort z mariną dla jachtów.",
      insider: ["Willy T stoi z powrotem w The Bight na Norman Island (po Irmie przez rok cumował przy Peter Island).", "Peter Island: boja ok. $60 nie daje dostępu do resortu. Pakiet Yacht Club Experience (ok. $50/os.) obejmuje basen, korty, plażę i bar Drunken Pelican. The Drake i spa wymagają rezerwacji.", "W The Indians i The Caves wpływajcie o 7:30–8:00 albo po 15:30. Boje dzienne mają limit 90 minut.", "Benures Bay za północnym cyplem jest cicha, a w The Bight gra muzyka."],
      kids: ["The Caves z latarkami", "Płytki ogród koralowy w The Indians", "Basen na Peter Island"],
      adults: ["Skoki z Willy T", "Kolacja w The Drake", "Nurkowanie w The Indians"],
      eat: ["Pirates Bight", "Willy T", "The Drake, Drunken Pelican (Peter Island)"],
      skipper: "Gdy cała załoga jest na brzegu, jacht w The Bight zamykamy na klucz (CSSN). Na noc z dziećmi bierzemy boje w północno-wschodniej części zatoki."
    },
    {
      id: "cooper", region: "north", name: "Salt & Cooper Island", country: "BVI", img: "assets/bvi-rms-rhone.jpg",
      tag: "Wrak z 1867 roku, 280 rumów i najlepsze lody na Wyspach Dziewiczych.", hook: "Rhone i rum bar",
      facts: ["Rhone: rufa 6–10 m", "40 boi (20 BoatyBall)", "Solarny mikrobrowar"],
      why: "Królewski parowiec pocztowy RMS Rhone przełamał się na pół w czasie huraganu w 1867 r. Rufa z gigantyczną śrubą leży na 6–10 m, więc widać ją z powierzchni. Na Cooper Island działa ekologiczny beach club z rum barem i lodziarnią.",
      insider: ["Dawni mieszkańcy Salt Island płacili Koronie czynsz w wysokości jednego funta soli rocznie.", "Na Cooper jest 40 boi: 20 pomarańczowych w BoatyBall ($70, rezerwacja o 7:00) i 20 białych bez rezerwacji ($50, płatność przez kod QR).", "Sail Caribbean Divers ma bazę na wyspie, więc nurkowanie na Rhone da się zorganizować bez wyprawy na Tortolę.", "Śmieci na wyspie się nie zostawia, zabieracie je ze sobą."],
      kids: ["Lody z Coffee Box", "Żółwie w trawie morskiej przed plażą", "Rufa Rhone z powierzchni (8 lat, przy spokojnej wodzie)"],
      adults: ["Nurkowanie na dziobie Rhone (24 m)", "Rum bar z ponad 280 butelkami", "Piwo z solarnego browaru"],
      eat: ["Cooper Island Beach Club"],
      skipper: "Przy Rhone boje są tylko dzienne, z limitem 90 minut. Przy silnym wietrze z południowego wschodu pływanie nad wrakiem odpada."
    },
    {
      id: "virgingorda", region: "north", name: "Virgin Gorda", country: "BVI", img: "assets/bvi-the-baths.jpg",
      tag: "Granitowa katedra The Baths i wodne królestwo North Sound.", hook: "The Baths o 7:15",
      facts: ["Baths: $10/$5", "Tarpony: 17:00", "Flagi: bathsflagstatus.com"],
      why: "The Baths to labirynt gigantycznych głazów granitowych, w których turkusowa woda tworzy świetliste baseny. North Sound to zamknięta rafą laguna z Bitter End, Saba Rock, Oil Nut Bay i Leverick Bay, idealna na eFoil, kite i kolacje nad wodą.",
      insider: ["Flagi przy The Baths: czerwona oznacza zakaz cumowania i pływania (zimą przy swellu zdarza się często). Sprawdzajcie bathsflagstatus.com.", "Między 10:30 a 15:00 przypływają promy z setkami ludzi. Kto stanie na boi o 7:15, ma całe The Baths dla siebie.", "Oil Nut Bay przyjmuje jachty w marinie. Marina Village i Nova są otwarte dla gości z jachtów, beach club wymaga day passa.", "W Leverick Bay kilka razy w tygodniu ok. 17:00 jest pokaz piratów Michaela Beansa."],
      kids: ["Labirynt The Baths", "Tarpony przy Saba Rock o 17:00", "Pokaz piratów w Leverick Bay"],
      adults: ["Kolacja w Nova (Oil Nut Bay)", "eFoil i kite w Bitter End", "Lunch w Hog Heaven z widokiem na Necker"],
      eat: ["Nova (Oil Nut Bay)", "Bitter End Clubhouse", "Saba Rock", "Hog Heaven", "CocoMaya (Spanish Town)"],
      skipper: "Na The Baths ponton przypinamy do pływającej liny, a do brzegu płyniemy wpław. Na North Sound wpływamy przy dobrym świetle. Winair nie lata na Virgin Gordę, tylko na Tortolę."
    },
    {
      id: "anegada", region: "north", name: "Anegada", country: "BVI · atol", img: "assets/anegada-flamingos.jpg",
      tag: "Płaska koralowa wyspa: flamingi, legwany i homar zamawiany do 16:00.", hook: "Ulubiony dzień rejsu",
      facts: ["Max 8,5 m n.p.m.", "Homar: zamówienie do 16:00", "300+ wraków"],
      why: "Jedyna płaska wyspa BVI, otoczona przez Horseshoe Reef, największą rafę Karaibów Wschodnich, która pochłonęła ponad 300 statków. Na północy są dwadzieścia kilometrów pustych plaż, flamingi w słonych jeziorach i krytycznie zagrożony legwan skalny.",
      insider: ["Homara zamawia się do ok. 16:00 (Wonky Dog, Neptune's Treasure, także przez VHF 16), a w Anegada Beach Club do 17:00.", "Ośrodek hodowli legwanów skalnych jest w The Settlement za budynkiem rządowym. Wstęp wolny, datki mile widziane.", "Przy Flamingo Pond stoi luneta. Flamingi najlepiej widać rano.", "Kopce muszli conch na wschodzie wyspy usypywano przez wieki, jeszcze przed Kolumbem."],
      kids: ["Flamingi i legwany", "Loblolly Bay: naturalny brodzik za rafą", "Jazda otwartym autem plażowym"],
      adults: ["Kite w Anegada Beach Club", "Snorkeling na Loblolly", "Homar z grilla pod gwiazdami"],
      eat: ["Wonky Dog", "Neptune's Treasure", "Anegada Beach Club", "Big Bamboo, Cow Wreck"],
      skipper: "Kurs ok. 355° z North Sound, wejście torem 2,4–3,0 m. Nie skracamy na wschód. Przy wietrze powyżej 25 kn albo północnym swellu nie płyniemy."
    },
    {
      id: "jvd", region: "north", name: "Jost Van Dyke & Sandy Spit", country: "BVI", img: "assets/bvi-sandy-spit.jpg",
      tag: "Wyspa z kreskówki, jacuzzi z fal i bar, do którego płynie się wpław.", hook: "Painkiller u źródła",
      facts: ["Foxy żyje (ur. 1938)", "Bubbly Pool: 15 min", "Odprawa: Great Harbour"],
      why: "Sandy Spit to obręcz białego piasku, na której po Irmie odrosły palmy. White Bay to Soggy Dollar, gdzie w latach 70. wymyślono Painkillera. W Great Harbour główna ulica jest z piasku, a w swoim barze wciąż śpiewa legendarny Foxy Callwood.",
      insider: ["Foxy (ur. 1938) żyje i jego bar działa. Jego syn Seddy zginął w wypadku w 2023 r.", "Bubbly Pool: 15 minut pieszo od Foxy's Taboo na Diamond Cay. Przy dużym swellu kąpiel jest niebezpieczna.", "W Hendo's Hideout, sto metrów od Soggy Dollar, zjecie spokojniej i elegancko.", "Na Sandy Spit przypływajcie przed 10:00, kiedy nie ma tam nikogo."],
      kids: ["Sandy Spit: cała wyspa obiegana w 2 minuty", "Bubbly Pool przy łagodnej fali", "Virgin Painkiller w Soggy Dollar"],
      adults: ["Painkiller w Soggy Dollar", "Kolacja w Hendo's Hideout", "Wieczór u Foxy'ego"],
      eat: ["Soggy Dollar", "Hendo's Hideout", "Foxy's Taboo", "Corsairs", "B-Line (Little Jost)"],
      skipper: "Wejście do White Bay prowadzi przez przesmyk w rafie na wprost Hendo's, tylko przy dobrym świetle. Na noc przenosimy się do Great Harbour."
    }
  ],

  /* ------------------------------------------------------------------ SECRETS */
  secrets: [
    { region: "south", where: "Martynika", title: "Luty to sezon żniw trzciny", text: "Destylarnie pracują wtedy naprawdę: kotły, para i zapach świeżego soku. Neisson prowadzi degustację starych roczników w „Salle Paradis” (na zapisy), a La Favorite to ostatnia rodzinna destylarnia napędzana parą.", when: "Luty–czerwiec" },
    { region: "south", where: "Martynika", title: "Żółwie przed 9:00", text: "Na Anse Dufour i Anse Noire łodzie wycieczkowe przypływają ok. 10:00. Wcześniej żółwie macie tylko dla siebie. Dotknięcie żółwia grozi karą do €150 tys.", when: "7:00–9:00" },
    { region: "south", where: "St. Lucia", title: "Piątek w Gros Islet", text: "Uliczna impreza z grillami, soca i rumem za grosze, dwie minuty od kotwicowiska pod Pigeon Island. Anse La Raye Fish Fry odbywa się dziś głównie w ostatni piątek miesiąca, a Dennery w soboty.", when: "Każdy piątek od 21:00" },
    { region: "south", where: "St. Lucia", title: "Jade Mountain? Tylko dla gości", text: "Jade Mountain Club przyjmuje wyłącznie gości hotelu (16+). Stolik nad przepaścią z widokiem na Pitony daje za to Dasheene w Ladera, z rezerwacją przez OpenTable.", when: "Zachód słońca ok. 18:20" },
    { region: "south", where: "Mustique", title: "Środa w Basil's", text: "Jump-up odbywa się co tydzień: kolacja od 18:00, zespół ok. 21:30. Trasa jest ułożona tak, żeby w środę stać na Mustique. Od 20 I do 4 II w Basil's trwa jeszcze Mustique Blues Festival.", when: "Środa · rezerwacja z tygodniowym wyprzedzeniem" },
    { region: "south", where: "Mustique", title: "Prawo jazdy na wózek", text: "Za kierownicą mule'a może usiąść tylko osoba 17+ z prawem jazdy i tymczasowym pozwoleniem SVG (ok. $38). Załatwcie to przed lunchem, nie w kolejce o 13:00.", when: "Przy wynajmie" },
    { region: "south", where: "Mayreau", title: "Kościółek na wzgórzu", text: "15 minut spaceru z Salt Whistle Bay i widać całe Tobago Cays jak na dłoni. Najpiękniej o zachodzie słońca, dzień przed wpłynięciem do laguny.", when: "17:30" },
    { region: "south", where: "Tobago Cays", title: "Homar tylko do kwietnia", text: "Sezon na homary trwa mniej więcej od października do kwietnia. BBQ na Petit Bateau zamawia się rano, a wieczorem łódź zabiera was z rufy. Pozwolenie na BBQ: EC$25 (do 10 os.) albo EC$45 (11+).", when: "Zamówienie rano" },
    { region: "south", where: "Grenadyny", title: "PSV i Palm Island zamknięte", text: "Petit St Vincent nie podał daty otwarcia, a Palm Island przebudowuje się na Voaara. Kolacje „na Petit St Vincent” z dawnych przewodników są w 2027 nierealne. Zastępuje je Mandarin Oriental na Canouan.", when: "Stan na XII 2026" },
    { region: "south", where: "Grenada", title: "Samoloty w trawie", text: "Na dawnym Pearls Airport stoją wraki kubańskiego An-26 i dwupłatowca An-2 z 1983 roku. Bez biletów i bez tłumów, warto po drodze do River Antoine.", when: "Dzień lądowy" },
    { region: "south", where: "Grenada", title: "Rum, który nie poleci", text: "Rivers Royale z River Antoine ma 75% i nie wejdzie do samolotu. Wersja 69% może lecieć w bagażu rejestrowanym (limit 5 l na osobę).", when: "Przy zakupie" },
    { region: "south", where: "Grenada", title: "Niedziela w The Aquarium", text: "Niedzielny grill z muzyką na żywo przy Magazine Beach. Przychodzą ludzie z całej wyspy, a nie tylko turyści. W środy w Dodgy Dock jest street food.", when: "Niedziela po południu" },
    { region: "north", where: "St. Barths", title: "Shellony już nie ma", text: "Shell Beach przejął Loulou, czyli beach club Fouquet's. Zuma otworzyła się w Gustavii, a Langosteria w Cheval Blanc. Dawne przewodniki są w tej sprawie nieaktualne.", when: "Sezon 2025/26" },
    { region: "north", where: "St. Barths", title: "Le Toiny samochodem", text: "Wybrzeże przy Le Toiny jest zbyt otwarte na ponton, więc trzeba jechać autem. Sand Bar (Eden Rock) i Gyp Sea są dostępne z wody tylko przy spokojnym morzu. Loulou i Bonito łatwo osiągnąć z Gustavii.", when: "Planując lunch" },
    { region: "north", where: "St. Martin", title: "Czarter zamiast Winair", text: "Winair zabiera 23 kg bagażu, nie przyjmuje twardych walizek, a nadmiar leci „standby”. Przy 12 osobach czarter SXM → EIS kosztuje ok. $4–8 tys. i oszczędza godzin nerwów.", when: "Rezerwacja w styczniu" },
    { region: "north", where: "BVI", title: "BoatyBall o 7:00:00", text: "Pomarańczowe boje ($70) rezerwuje się o 7:00 na ten sam wieczór i znikają w kilka sekund. Członkostwo $15, dane jachtu i karta zapisane dzień wcześniej. Białe ($50) są bez rezerwacji.", when: "Codziennie 7:00" },
    { region: "north", where: "BVI", title: "Flaga przy The Baths", text: "Czerwona flaga oznacza zamknięte cumowanie i zakaz pływania, a zimą przy swellu zdarza się często. Przed wypłynięciem sprawdzajcie bathsflagstatus.com. Jeśli wisi zielona, bądźcie na boi o 7:15.", when: "Rano przed wyjściem" },
    { region: "north", where: "Tortola", title: "Kule ognia przy pełni", text: "Fireball Full Moon Party w Trellis Bay jest darmowa i rodzinna. Kule zapalają się ok. 20:00, są też moko jumbies. Pełnie w 2027: 22 I, 20 II, 22 III.", when: "Pełnia · 18:00–22:00" },
    { region: "north", where: "Anegada", title: "Homar zamawiany do 16:00", text: "Rybacy łowią tyle homarów, ile jest zamówień. Wonky Dog albo Neptune's Treasure trzeba zarezerwować telefonicznie lub przez VHF 16 przed 16:00, Anegada Beach Club przed 17:00.", when: "Do 16:00" },
    { region: "north", where: "Peter Island", title: "Boja to nie bilet do resortu", text: "Boja kosztuje ok. $60. Basen, plaża Deadman's i bar wymagają pakietu Yacht Club Experience (ok. $50/os.). Kolacja w The Drake tylko z rezerwacją.", when: "Przy wejściu" },
    { region: "north", where: "Virgin Gorda", title: "Necker bez wizyt", text: "Na wyspę Bransona nie da się wpaść z jachtu. Zostaje wynajęcie całości albo „Celebration Weeks” z pokojami na sztuki. Najlepszy widok na Necker macie z tarasu Hog Heaven.", when: "Lunch w Hog Heaven" },
    { region: "north", where: "Jost Van Dyke", title: "Foxy wciąż śpiewa", text: "Foxy Callwood (rocznik 1938) wciąż improwizuje piosenki o załogach, które wpływają do Great Harbour. Bomba's Shack na Tortoli zniknął po Irmie na zawsze.", when: "Wieczór w Great Harbour" }
  ],

  /* ------------------------------------------------------------------ EVENTS */
  events: [
    { date: "20 I – 4 II", title: "Mustique Blues Festival", text: "31. edycja w Basil's Bar. Dorośli mogą przesunąć rejs na koniec stycznia." },
    { date: "22 I", title: "Pełnia: Trellis Bay", text: "Fireball Full Moon Party na Tortoli." },
    { date: "27–31 I", title: "Bequia Music Fest", text: "Muzyka na żywo w kilku miejscach na wyspie." },
    { date: "31 I – 5 II", title: "Grenada Sailing Week", text: "Regaty u wybrzeży Grenady. Mariny w St. George's będą pełne." },
    { date: "7 II", title: "Dzień Niepodległości Grenady", text: "Uroczystości w St. George's, urzędy zamknięte." },
    { date: "7–10 II", title: "Karnawał na Martynice", text: "Jours Gras, Mardi Gras 9 II. Tłumy w Fort-de-France, w Le Marin spokojnie." },
    { date: "13–23 II", title: "Proponowane okno: Północ z dziećmi", text: "Ferie, pełnia 20 II w Trellis Bay." },
    { date: "17 II – 1 III", title: "Proponowane okno: Południe", text: "Gros Islet w piątek 19 II, Basil's w środę 24 II, Aquarium w niedzielę 28 II." },
    { date: "20 II", title: "Pełnia", text: "Pod Pitonami (Południe) albo w Trellis Bay (Północ)." },
    { date: "22 II", title: "Dzień Niepodległości St. Lucii", text: "Urzędy zamknięte, odprawę wyjściową trzeba zrobić dzień wcześniej." },
    { date: "17–21 III", title: "St. Barths Bucket", text: "Parada superjachtów. Ceny i tłok w Gustavii rosną." },
    { date: "25–29 III", title: "Bequia Easter Regatta", text: "Wielkanoc 28 III. Admiralty Bay pełna, restauracje trzeba rezerwować." },
    { date: "29 III", title: "Wyścigi łodzi na Anguilli", text: "Poniedziałek Wielkanocny w Island Harbour." },
    { date: "29 III – 4 IV", title: "BVI Spring Regatta", text: "Nanny Cay. W tym tygodniu o boje na BVI trudno." },
    { date: "23–25 IV", title: "Carriacou Maroon & String Band", text: "Muzyka tradycyjna i kultura afrykańskich korzeni." },
    { date: "22–29 V", title: "Grenada Chocolate Festival", text: "Już poza głównym oknem, ale świetna okazja przy rejsie majowym." }
  ],

  /* ------------------------------------------------------------------ REVIEW */
  review: [
    { num: "01 · Założenie", title: "Jacht dla 4–5 osób, a was jest 10–12", text: "Cały poprzedni plan (modele, ceny, pakiety, „€5 380/os.”) był liczony dla rodziny na Lagoonie 46 albo Elbie 45, które mają 4 kabiny.", fix: "6 kabin + 2 kajuty załogi (Lagoon 50, Bali 5.4) albo dwa jachty. Budżet przeliczony na nowo." },
    { num: "02 · Przepisy", title: "Limit 12 pasażerów", text: "Plan nie wspominał, że do limitu wlicza się dzieci, a nie wlicza załogi. 11 pasażerów + skipper + hostessa to układ legalny, o ile tratwa i dopuszczenie jachtu obejmują 13 osób.", fix: "Wpisać to do umowy czarterowej." },
    { num: "03 · Wykonalność", title: "Jachtem z St. Martin na BVI (wariant N2)", text: "Floty z bazą w St. Martin (Moorings, Sunsail, Dream Yacht) nie wypuszczają jachtów na BVI. Obcy jacht czarterowy potrzebuje licencji CRVL i płaci $16/os./dzień.", fix: "Lot czarterowy SXM/SBH → EIS i jacht z bazy na Tortoli." },
    { num: "04 · Bezpieczeństwo", title: "„Najbezpieczniejsze” Cumberland Bay", text: "Plan polecał nocleg na NW St. Vincent. Według CSSN w styczniu 2025 była próba napadu z bronią w Kearton's Bay, a liczba incydentów w SVG wzrosła o 71%. W lipcu 2026 doszło też do incydentu na Anse Cochon (St. Lucia).", fix: "St. Vincent tylko przelotem, Anse Cochon bez noclegu." },
    { num: "05 · Nieaktualne", title: "Zamknięte i zmienione miejsca", text: "Petit St Vincent (zamknięty po Beryl), Palm Island (przebudowa), Shellona (dziś Loulou), Les Voiles de St Barth (odwołane od 2024), Bomba's Shack (nie istnieje).", fix: "Usunięte albo zastąpione działającymi alternatywami." },
    { num: "06 · Lokalizacje", title: "Sparrow's, Jade Mountain, Moonhole", text: "Sparrow's Beach Club jest na Big Sand, nie w Chatham Bay. Jade Mountain Club przyjmuje tylko gości hotelu. Moonhole jest prywatne i nie da się go zwiedzać. Anse La Raye Fish Fry odbywa się raz w miesiącu.", fix: "Poprawione w opisach wysp i w planie dni." },
    { num: "07 · Loty", title: "Orly, Condor i Winair", text: "Air France od 29.03.2026 lata na Martynikę tylko z CDG. Condor do Grenady jest niepotwierdzony. Winair ma limit 23 kg i nie przyjmuje twardych walizek, więc z 12 osobami nie zadziała.", fix: "AF przez CDG, powrót BA/Virgin przez Londyn, lot czarterowy na Tortolę." },
    { num: "08 · Ceny", title: "Opłaty 2025–2027", text: "BoatyBall kosztuje $70 za boję pomarańczową i $50 za białą (plus członkostwo $15). Molinière ma nowe opłaty ($7 → $10). Mustique: EC$200–220. SMMA: $20 za noc.", fix: "Zaktualizowane w planie i w kalkulatorze." },
    { num: "09 · Wiarygodność", title: "Wymyślone statystyki", text: "„85% rodzin wybiera…”, „Wybór 70% rodzin”, „9 na 10 rodzin” i rzekomy termin branżowy „Shadow Itinerary” nie miały żadnych źródeł.", fix: "Usunięte. Fakty sprawdzone u źródeł (XII 2026)." },
    { num: "10 · Logistyka", title: "Jeden ponton na 12 osób", text: "Ponton na 6–8 osób oznacza 2–3 kursy na każdą plażę i kolację. Poprzedni plan w ogóle tego nie zauważał.", fix: "Dwa jachty (dwa pontony) albo drugi ponton czy water taxi na kolacje." },
    { num: "11 · Kalendarz", title: "Regaty i Wielkanoc", text: "Plan polecał marzec–kwiecień, nie biorąc pod uwagę, że w 2027 Bucket (17–21 III), Wielkanoc z Bequia Regatta (25–29 III) i BVI Spring Regatta (29 III – 4 IV) zapełniają zatoki.", fix: "Okno: 13 II – 2 III 2027, z datami dopasowanymi do imprez." },
    { num: "12 · Dzieci", title: "5-latek na 7 godzinach przelotu", text: "Stary plan reklamował Południe jako trasę rodzinną, a nie miał planu na chorobę morską ani awaryjnego dnia na czekanie na pogodę.", fix: "Wyjście o 5:30, dzień zapasu i rekomendacja BVI z dziećmi." }
  ],

  /* ------------------------------------------------------------------ BUDGET (EUR) */
  budget: {
    shoulderFactor: 0.75,
    skipperDay: 250,
    chefDay: 200,
    foodPpDay: 45,
    dinnersPp: 450,
    fuelMarinaPerNight: 70,
    childFare: 0.8,
    boats: {
      one: { label: "Lagoon 50 / Bali 5.4", week: 13000, units: 1 },
      two: { label: "2 × Lagoon 46", week: 19000, units: 2 },
      crewed: { label: "superkatamaran z załogą", week: 55000, apa: 0.10, tip: 0.15, units: 1 }
    },
    flights: {
      eco: { label: "ekonomiczna", south: 1300, north: 1250 },
      prem: { label: "premium", south: 2300, north: 2200 },
      biz: { label: "biznes", south: 4200, north: 4000 }
    },
    routes: {
      south: {
        nights: 12, boatK: 1, foodK: 1, oneWay: 1500, feesPp: 70, excursionsPp: 280,
        hotel: { kids: { nights: 2, perRoom: 500 }, adults: { nights: 2, perRoom: 550 } },
        transfer: { label: "Transfery: vany, kierowca na Grenadzie", cost: 900, pp: 0 }
      },
      north: {
        nights: 9, boatK: 1.2, foodK: 1.35, oneWay: 0, feesPp: 120, excursionsPp: 300,
        hotel: { kids: { nights: 1, perRoom: 450 }, adults: { nights: 2, perRoom: 1100 } },
        transfer: { label: "Lot czarterowy na Tortolę i powrót rejsowy", cost: 6500, pp: 260 }
      }
    }
  }
};
