# CHANGELOG

Format: SemVer (MAJOR.MINOR.PATCH). Intrările mai vechi sunt copiate din README (secțiunea „History / Changelog”), neschimbate.

## 2.4.2 — 2026-12-27

- Panoul de detalii: etichetele sunt legate de valorile lor, nu de :nth-of-type
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- Hash de integritate corectat pe eticheta `<html>`.

## 2.3.5 — 2026-12-13

Audit adversarial (13 decembrie 2026):

- Reparat: aplicația nu mai pornea. Scriptul principal fusese modificat la relicențiere (2 decembrie) fără recalcularea hash-ului din Content-Security-Policy, așa că browserul îl bloca. Hash-ul a fost refăcut (și suma SHA-256 din eticheta „Transparență”).
- Securitate: numele și descrierea obiectelor aduse prin „Importă CSV” (fișier sau drag & drop) se afișează ca text, nu ca HTML. Înainte, un fișier CSV primit de la altcineva putea injecta în panoul obiectului elemente HTML (de pildă un link fals care acoperea tot ecranul). Obiectele din catalogul încorporat nu sunt afectate.
- Robustețe: parametrii din linkul de partajare sunt validați: `w` trebuie să fie unul dintre modurile de undă cunoscute, iar `t` un număr între 0 și 138. Un link modificat de mână nu mai lasă starea pe jumătate aplicată.
- Paginile statice `catalog*.html`: politica CSP interzice acum orice script (`script-src 'none'`; înainte permitea `'unsafe-inline'`, deși paginile nu au scripturi); `canonical` arată spre acest domeniu, cu `hreflang` între cele opt limbi.
- SEO: descriere de 110–160 de caractere, `canonical`, Open Graph și Twitter (imagine din depozit), JSON-LD `WebApplication`, `meta referrer`, `robots.txt`, `sitemap.xml`.

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 2.3.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 2.2.10 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.5 — 2026-11-08

Panoul de detalii are o notă permanentă: RA/Dec observate; distanța din z (ΛCDM); poziția pe ecran e pe scară logaritmică, doar ilustrativă (8 limbi).

## 2.2.2 — 2026-11-03

- Corectat: versiunea afișată în ghid (`APP_VERSION`) era 2.1.1; urmează acum `app.json`.

## 2.2.1 — 2026-11-03

- Nou (Etapa 6, suita cer–timp): **locația, ora și fusul orar comune** cu Eclipsa-2027, Bolta, Horizons, Universul Observabil 3D, ORARIUM, CLEPSIDRA și Orar (modul `fff-place`): butonul „📍 Locație” (formular, 38 de orașe, geolocalizare doar la cerere și cu acord explicit, plic `place/fff` prin fișier/clipboard/QR/link), panoul **„Astea se întâmplă deasupra ta mâine”** (Soare, Lună, planete, eclipse; calcul local, fără rețea) și **alertă la eclipsă**. Pe aceeași origine locația se propagă singură; între adrese diferite, printr-un link/plic (o apăsare). Vezi docs/SUITA-CER-TIMP.md în hub.

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.1.1 — 2026-10-28 (anterior: 2.1.0)

Stare: stabil
Offline: complet

Tura 3 a recenziei: doar README (8 limbi). Conflictul 1D ↔ 2D pe care README-ul îl declara „necorectat” este rezolvat (surse și formule în `docs/DISCREPANTE.md` din hub). Catalogul 3D (118 intrări) nu s-a schimbat: nu conține cele 8 obiecte, iar Andromeda (2,537 Mly) coincide cu 1D/2D.
- Versiune 2.1.1 în `index.html`, `sw.js`, `app.json`; CSP rehash (`fixcsp`).

---

## 2.1.0 — 2026-10-27 (anterior: 2.0.1)

Stare: stabil
Offline: complet

Tura 2 a recenziei:
- Nota din citarea JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 …”) se traduce prin `UI_DICT` în en/fr/it/es/pt/de/hu (traducere automată a părții „Record JWST”; restul e neutru ca limbă). Chei existente neschimbate.
- Catalogul 3D (118 intrări) rămâne separat; unificarea cataloagelor NU s-a făcut. Discrepanțele 1D↔2D sunt documentate în `docs/DISCREPANTE.md` din depozitele hub/1D/2D (fără valori alese).
- Textul „record” din dialogul de ghid (chei de traducere în 8 limbi) nu a fost modificat.
- Versiune 2.1.0 în `index.html`, `sw.js`, `app.json`.

---

## 2.0.1 — 2026-10-27 (anterior: 2.0.0)

Stare: stabil
Offline: complet

Recenzie (doar texte/documentare):
- **JWST** (verificat pe web la 27.10.2026): MoM-z14 z=14,44 rămâne cel mai îndepărtat confirmat spectroscopic; nota JADES-GS-z14-0 din referințe include ALMA z=14,1793 (Schouws et al. 2025, arXiv:2409.20549); PAN-z14-1 (z=13,53, Donnan et al., arXiv:2601.11515) documentat în README, neadăugat în catalog (coordonate neverificate). Textul „record” din dialog nu a fost modificat (cheie de traducere în 8 limbi).
- **Cataloage**: documentate (nu unificate) diferențele hub 112 / 1D 112 / 2D 112 (111 galaxii + CMB) / 3D 118 și conflictul 1D ↔ 2D (8 distanțe, semnul z al Andromedei), de verificat de autor.
- README (8 limbi): secțiuni noi „Mărimea cataloagelor în serie” și „Recorduri JWST reverificate”.
- Versiune în `index.html`, `sw.js`, `app.json`; CSP rehash.

---

## Istoric anterior (din README.md)

#### 2.0.0 — 2026-10-26
- User-made tours: record camera points with notes, play them back, export/import as a JSON file.

#### 1.4.11 — 2026-10-23
- Bookmarks: corrupted `localStorage` data (not a list, null/non-numeric entries) no longer breaks the app — it is ignored; the version shown in the footer/“About” and in the citation is the real one again.

#### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: all browser keys (language, bookmarks, performance choice, onboarding, gentle start) now carry the `universul-observabil-3d.` prefix; the old ones (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) are migrated automatically at start-up, so existing bookmarks and settings are kept, also after importing an old .fff.json backup. The “copy link” fallback no longer uses the native browser prompt but an accessible dialog.

#### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: touch targets and minimum text size; touch targets/text fixed

#### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600,000 iterations, anti-clickjacking protection.

#### 1.4.6 — 2026-10-22
- Offline for real: the inline (data: URL) manifest was replaced by a real sw.js (cache-first with background revalidation), a web manifest file and icons; the app now opens without network after the first visit and can be installed.
- Accessibility: the page now has exactly one H1 (the title bar); the CSV import field and the scale-factor slider have names announced by screen readers (8 languages); the time and distance-filter sliders have 24 px touch targets.
- Mobile: interface text is at least 12 px and the landmark buttons are larger touch targets.

- **1.4.5 — 2026-10-22:** the “units” abbreviation in the proper-distance readout of the comoving-grid widget now follows the interface language.
- **1.4.4 — 2026-10-22:** all button labels in the intro guide and the distance-slider landmarks (“Reset camera”, “Fly to Andromeda”, “Towards the CMB”…) are now translated in all 8 languages.
- **1.4.3 — 2026-10-22:** the page title and meta descriptions follow the interface language; the "R reset" hint is localized in Romanian ("resetare").
- **1.4.2 — 2026-10-19:** 20 object names in the 3D labels, the panel and the search translated; the 45.6 Gly paradox dialog fully translated; the contextual glossary now works in all languages (10 terms × 7 languages, re-applied on language change); fixed "💡 DID YOU KNOW" left in Romanian in fr, plus the canvas aria-label and the "‹ Back" button.
- **1.4.1 — 2026-10-19:** the complete guide (11 tabs), the 30 tours, the "Did you know?" facts, the onboarding and the galaxy/horizon descriptions translated into en, fr, it, es, pt, de, hu; the guide/tour is redisplayed when the language changes.
- 1.3.0 — 2026-10-14: Backup and data labeling (fff-kit).
- **1.2.4 — 12 October 2026:** the version and the date of the last update are shown in the application (Guide dialog).
- **1.2.3 — 11 October 2026:** the `/` key (or Ctrl/Cmd+K) moves focus immediately into the search field, so typing is no longer lost even when 3D rendering is slow; on narrow screens (≤700 px) the welcome guide no longer opens automatically over the scene, but the "?" button pulses until you touch it; 0 errors, axe 0 violations at 1280×800 and 360×740.
- **1.2.2 — 11 October 2026:** CSP with a `sha256` hash for the four inline scripts (no `'unsafe-inline'` and no `blob:` in `script-src`); a "Accessible text catalog (no JavaScript)" link to `catalog.html`, the first focusable element on the page (visible on focus, RO/EN) and in the `noscript` message, as a textual alternative to the WebGL scene for screen readers and keyboard; version 1.2.2 (application, `catalog.html`, BibTeX citation).
- **1.2.1 — 11 October 2026:** ↑/↓/Enter/Esc now work in the search field (before, the global handler ignored events from INPUT); overlapping 3D labels are hidden automatically by priority (horizons, then galaxies in order of distance) instead of mixing together; the welcome tour is marked as seen on first opening, so it no longer reopens on every load if it was closed with ✕/Esc.
- Accessibility/cleanup: `main` / `complementary` landmarks (axe-core: 0 violations at 1280×800 and 360×740), `catalog.html`: tables scroll horizontally on narrow screens (no page overflow at 360 px); inline `onclick` handler removed (the "Export CSV" button in the citations table), build date 2026-10-11 in the application, `catalog.html` and metas, version number updated everywhere.
