# Universul Observabil 3D

[English](README.md) · **Română** · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiune:** 2.3.4 · **Ultima actualizare:** 2026-11-30

**Stare:** stabil · **Offline:** complet

Limbile interfeței: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Live / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — captură de ecran / screenshot](screenshot.ro.png)

Hartă 3D interactivă a universului observabil, într-un singur fișier HTML (WebGL / three.js): peste 115 galaxii (118 în catalogul static), 12 orizonturi cosmice, slider de timp, tururi ghidate, căutare, măsurare de distanțe, quiz, export glTF/CSV și BibTeX. Interfață în 8 limbi.

**Limbi:** ghidul complet (11 file), cele 30 de tururi ghidate (circa 200 de pași), cele 17 „Știai că?”, onboarding-ul, descrierile celor 118 galaxii și ale celor 13 orizonturi/BAO, numele a zeci de obiecte, fereastra paradoxului 45,6 Gly și glosarul contextual (10 termeni) sunt disponibile în cele 8 limbi. Rămân neschimbate: numele proprii (de ex. M81 Bode, Maffei), eticheta bilingvă „Limbă / Language”, conținutul generat și importurile CSV. Traducerile sunt automate; se recomandă revizie nativă (mai ales HU/PT/DE). Sursa românească conține câteva afirmații discutabile, traduse fidel, fără modificări de fond.

- `index.html` — aplicația interactivă 3D;
- [`catalog.html`](catalog.html) — versiune statică, fără JavaScript, a catalogului (accesibilitate și SEO).

## Despre date
Poziții, distanțe și mase sunt valori **aproximative și simplificate**, calculate în cadrul ΛCDM (Planck 2018) și grupate din cataloage publice (NED, SIMBAD, programele JWST CEERS/JADES/UNCOVER). Scara este logaritmică și are scop ilustrativ/educațional; nu înlocuiește cataloagele originale. Afirmații „perisabile” (de ex. „cea mai îndepărtată galaxie cunoscută”, MoM-z14, z=14,44; catalog „actualizat în mai 2026”) pot deveni depășite. Valorile cosmologice (inclusiv constanta Hubble) au incertitudini și tensiuni deschise. Lista exactă a surselor per galaxie nu este inclusă în aplicație.

### Afirmații „record” și date
Afirmațiile de tip „cea mai îndepărtată galaxie” sunt formulate **la data catalogului (mai 2026)** și pot fi depășite de observații ulterioare. Reverificat la 11.10.2026: în sursele publice consultate (STScI/NASA, Wikipedia, presă) MoM-z14 rămâne cea mai îndepărtată galaxie confirmată spectroscopic; nu a fost găsit un record nou. Surse: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (preprint mai 2025, publicat în Open Journal of Astrophysics, ianuarie 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (intrare din martie 2026, neverificată independent de autor; statutul spectroscopic nu a fost confirmat aici). Etichetele „NOU”/„RECORD” din nume au fost înlocuite cu date explicite („adăugat mar. 2026”, „record (mai 2026)”). Sursele per galaxie nu sunt listate integral; bibliografie în curs de completare.

## Utilizare
Deschide `index.html` într-un browser cu WebGL. Tasta `R` resetează camera, `/` caută, `?` deschide ghidul și turul.

### Tururile mele (2.0.0)
Din sertar, secțiunea „🧭 Tururile mele”: apeși „Înregistrează un tur nou”, miști camera, scrii (opțional) o notă și apeși „＋ Adaugă punct”; repeți, apoi „✔ Salvează turul”. Turul se redă cu același panou ca tururile ghidate (pas anterior/următor, pauză), se păstrează în browser (`universul-observabil-3d.tours`, max. 20 de tururi × 60 de puncte) și se partajează ca fișier `.json` (⬇ exportă / „Importă un tur”). Fișierul conține doar poziția camerei, durata și notele tale; la import orice conținut este validat, limitat și tratat strict ca text (fără HTML). Nu se trimite nimic în rețea. **Neimplementat:** exportul spre WebXR (nu există o cale sigură, offline și testabilă în această aplicație).

## Date și confidențialitate
Verificat prin audit: fără cereri de rețea la încărcare. Fonturile sunt incluse; limba aleasă și semnele de carte se păstrează în `localStorage`. Linkurile către arXiv/site-uri externe se deschid doar la click. Există cod (dezactivat, lista `MIRROR_URLS` este goală) pentru comparație de versiuni între oglinzi, care ar face `fetch` doar dacă este configurat. CSP-ul din `index.html` limitează acum `connect-src` la `'self'` (fiind goală lista `MIRROR_URLS`, codul de oglinzi nu poate face cereri externe; dacă o configurezi, extinde `connect-src` cu gazdele oglinzilor). Scripturile inline sunt permise doar prin hash `sha256` în `script-src`: **după orice modificare a unui script, recalculează hash-urile** din meta CSP, altfel scriptul modificat nu rulează.

## Limitări
- Pe iOS, gesturile de pinch începute **pe canvas** sunt rezervate camerei 3D; pe panouri și texte, zoom-ul nativ al sistemului rămâne disponibil (rundă 3).
- Citațiile BibTeX ale aplicației (butonul „Citează această aplicație” și `catalog.html`) nu au câmp DOI: aplicația nu are încă un DOI Zenodo; câmpul fals a fost eliminat (rundă 2).

## Licență
Apache-2.0, conform antetului din fișiere; vezi `LICENSE`. Pagina poartă și mențiuni ASFAN-România.

## Drepturi și atribuire
Aplicația și codul aparțin autorului (licență Apache-2.0, vezi `LICENSE`). Datele astronomice provin din publicații și cataloage publice (NED, SIMBAD, arXiv, Planck 2018); drepturile asupra materialelor terțe aparțin titularilor, iar licența Apache-2.0 nu le acoperă. Dacă ești titular de drepturi sau persoană menționată și dorești corectarea sau retragerea, scrie la alexio@trom.tf; răspundem în 7 zile.

Audit: 2026-10-10; rundă 2: 2026-10-11 (eliminat DOI-ul placeholder din citații, `connect-src 'self'`).
Rundă 3: 2026-10-11 (formulări „la data catalogului”, surse pentru recorduri, gesturi iOS limitate la canvas).

## Surse verificate la 11.10.2026
- Recordul de distanță MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (comunicat din 28 ianuarie 2026), https://en.wikipedia.org/wiki/MoM-z14 și https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — niciun record spectroscopic mai îndepărtat găsit. Datele catalogului rămân cele din mai 2026 (EGS-z11-R0 rămâne neverificat independent).

## Mărimea cataloagelor în serie (2.0.1)

- **Numere.** Hub: 112 intrări (copie identică a catalogului 1D). 1D: 112. 2D: 112 (111 galaxii + orizontul CMB; unele texte spun 111). 3D: 118 („peste 115” în descrieri). Cifrele diferă pentru că cataloagele sunt separate, nu dintr-o eroare de numărare.
- **Neunificate.** 3D are catalogul propriu, într-o structură diferită (RA în ore, alte nume și grafii), așa că numele se potrivesc doar parțial cu 1D/2D. Unificarea într-un singur fișier comun nu s-a făcut: fiecare aplicație este un singur fișier offline, fără pas de build comun, iar îmbinarea ar schimba datele în trei aplicații fără cum să fie validată aici. Semnalat autorului.
- **Conflict 1D ↔ 2D (rezolvat la 2026-10-28; surse și formule în `docs/DISCREPANTE.md` din hub).** Cele 8 distanțe (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) urmează acum aceeași convenție în ambele aplicații: d = lb = lookback(z), în Mly, ΛCDM plat Planck 2018 (H₀ = 67,4, Ωm = 0,315), cu z confirmat de cel puțin 2 surse; 2D a preluat valorile din 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Redshift-ul Andromedei (M31) este −0,001 în ambele (M31 este spre albastru, −301 km/s). Eticheta „Perseus (BCG IC 310)” a devenit „IC 310 (Perseus)”: IC 310 nu este cea mai strălucitoare galaxie a roiului (aceea este NGC 1275, intrare separată).

## Recorduri JWST reverificate (27.10.2026)

- **MoM-z14:** z = 14,44, încă cea mai îndepărtată galaxie confirmată spectroscopic (Naidu et al., arXiv:2505.11263; publicat în Open Journal of Astrophysics, ian. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), compatibil. Catalogul păstrează valoarea NIRSpec; valoarea ALMA este menționată în descriere.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, ian. 2026): a patra ca distanță, nu un record. Nu a fost adăugată în catalog (coordonatele nu au fost verificate), doar menționată în nota MoM-z14.

## Nota JWST în 8 limbi (2.1.0)

- Nota din citarea JADES-GS-z14-0 ("Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)") se traduce acum prin dicționarul UI existent (`UI_DICT`) în en/fr/it/es/pt/de/hu — **traducere automată** a părții "Record JWST"; partea ALMA/arXiv e neutră ca limbă. Cheile existente nu au fost modificate.
- Catalogul 3D (118 intrări) rămâne separat; discrepanțele 1D↔2D sunt în depozitele 1D/2D/hub (`docs/DISCREPANTE.md`). Unificarea cataloagelor: nu s-a făcut.

## Istoric / Changelog

### 2.1.1 — 2026-10-28
- Doar README: conflictul 1D ↔ 2D este rezolvat (vezi `docs/DISCREPANTE.md` din hub); catalogul 3D nu s-a schimbat.


### 2.1.0 — 2026-10-27
- Nota JWST tradusă automat.


### 2.0.0 — 2026-10-26
- Tururi create de utilizator: înregistrare de puncte de cameră cu note, redare, export/import ca fișier JSON.

### 1.4.11 — 2026-10-23
- Bookmark-uri: datele corupte din `localStorage` (nu e listă, intrări nule/nenumerice) nu mai blochează aplicația — sunt ignorate; versiunea afișată în subsol/„Despre” și în citare este din nou cea reală.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: toate cheile din browser (limba, semnele de carte, alegerea de performanță, introducerea, pornirea blândă) poartă acum prefixul `universul-observabil-3d.`; cele vechi (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) sunt migrate automat la pornire, deci semnele de carte și setările existente se păstrează, inclusiv după importul unei copii .fff.json vechi. Alternativa „copiază linkul” nu mai folosește fereastra nativă a browserului, ci un dialog accesibil.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: ținte tactile și text minim; ținte tactile/text corectate

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 de iterații, protecție anti-clickjacking.

### 1.4.6 — 2026-10-22
- Offline pe bune: manifestul inline (URL data:) a fost înlocuit cu un sw.js real (cache-first cu revalidare în fundal), un fișier manifest web și pictograme; aplicația se deschide acum fără rețea după prima vizită și poate fi instalată.
- Accesibilitate: pagina are acum exact un H1 (bara de titlu); câmpul de import CSV și glisorul factorului de scară au nume anunțate de cititoarele de ecran (8 limbi); glisoarele de timp și de filtrare a distanței au ținte tactile de 24 px.
- Mobil: textul interfeței are cel puțin 12 px, iar butoanele de repere au ținte tactile mai mari.

- **1.4.5 — 2026-10-22:** abrevierea „unit.” din afișajul distanței proprii al widgetului grilei comobile urmează acum limba interfeței.
- **1.4.4 — 2026-10-22:** toate etichetele butoanelor din ghidul de intro și reperele din glisorul de distanță („Resetează camera”, „Zboară până la Andromeda”, „Spre CMB”…) sunt traduse în toate cele 8 limbi.
- **1.4.3 — 2026-10-22:** titlul paginii și meta-descrierile urmează limba interfeței; indiciul „R reset” este localizat în română („resetare”).
- **1.4.2 — 2026-10-19:** traduse 20 de nume de obiecte din etichetele 3D, panou și căutare; fereastra paradoxului 45,6 Gly tradusă integral; glosarul contextual funcționează acum în toate limbile (10 termeni × 7 limbi, reaplicat la schimbarea limbii); corectat „💡 ȘTIAI CĂ” rămas în română în fr, plus aria-label-ul canvasului și butonul „‹ Înapoi”.
- **1.4.1 — 2026-10-19:** ghidul complet (11 file), cele 30 de tururi, „Știai că?”, onboarding-ul și descrierile galaxiilor/orizonturilor sunt traduse în en, fr, it, es, pt, de, hu; ghidul/turul se reafișează la schimbarea limbii.
- 1.3.0 — 2026-10-14: Copie de rezervă și etichetare date (fff-kit).
- **1.2.4 — 12 octombrie 2026:** versiunea și data ultimei actualizări sunt afișate în aplicație (dialogul Ghid).
- **1.2.3 — 11 octombrie 2026:** tasta `/` (sau Ctrl/Cmd+K) mută focusul imediat în câmpul de căutare, deci tastarea nu se mai pierde nici când randarea 3D este lentă; pe ecrane înguste (≤700 px) ghidul de bun venit nu se mai deschide automat peste scenă, ci butonul „?” pulsează până îl atingi; 0 erori, axe 0 violări la 1280×800 și 360×740.
- **1.2.2 — 11 octombrie 2026:** CSP cu hash `sha256` pentru cele patru scripturi inline (fără `'unsafe-inline'` și fără `blob:` la `script-src`); link „Catalog text accesibil (fără JavaScript)” către `catalog.html`, primul element focalizabil din pagină (vizibil la focus, RO/EN) și în mesajul `noscript`, ca alternativă textuală la scena WebGL pentru cititoare de ecran și tastatură; versiunea 1.2.2 (aplicație, `catalog.html`, citare BibTeX).
- **1.2.1 — 11 octombrie 2026:** în câmpul de căutare funcționează acum ↑/↓/Enter/Esc (înainte handlerul global ignora evenimentele din INPUT); etichetele 3D care se suprapun se ascund automat după prioritate (orizonturi, apoi galaxii în ordinea distanței) în loc să se amestece; turul de bun venit se marchează ca văzut la prima deschidere, deci nu se mai redeschide la fiecare încărcare dacă a fost închis cu ✕/Esc.
- Accesibilitate/curățenie: repere `main` / `complementary` (axe-core: 0 violări la 1280×800 și 360×740), `catalog.html`: tabelele se derulează orizontal pe ecrane înguste (fără depășire a paginii la 360 px); handler inline `onclick` eliminat (butonul „Exportă CSV” din tabelul de citații), data build 2026-10-11 în aplicație, `catalog.html` și meta-uri, numărul de versiune actualizat peste tot.
