# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne offline

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Online / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — snímka obrazovky](screenshot.en.png)

Interaktívna 3D mapa pozorovateľného vesmíru v jedinom súbore HTML (WebGL / three.js): vyše 115 galaxií (118 v statickom katalógu), 12 kozmických horizontov, posuvník času, sprevádzané prehliadky, vyhľadávanie, meranie vzdialeností, kvíz, export do glTF/CSV a BibTeX. Rozhranie v 8 jazykoch.

**Jazyky:** kompletný sprievodca (11 kariet), 30 sprevádzaných prehliadok (približne 200 krokov), 17 faktov „Vedeli ste?“, úvodné zoznámenie, opisy 118 galaxií a 13 horizontov/BAO, názvy desiatok objektov, dialóg o paradoxe 45,6 Gly a kontextový slovníček (10 pojmov) sú dostupné v 8 jazykoch. Ponechané bez zmeny: vlastné mená (napr. M81 Bode, Maffei), dvojjazyčný štítok „Limbă / Language“, generovaný obsah a importy CSV. Preklady sú automatické; odporúča sa kontrola rodenými hovorcami (najmä HU/PT/DE). Rumunský zdroj obsahuje niekoľko sporných tvrdení, ktoré sú preložené verne, bez vecných zmien.

- `index.html` — interaktívna 3D aplikácia;
- `catalog.html` — statická verzia katalógu bez JavaScriptu (prístupnosť a SEO). Anglická verzia: [`catalog.en.html`](catalog.en.html).

## O údajoch
Polohy, vzdialenosti a hmotnosti sú **približné a zjednodušené** hodnoty, vypočítané v rámci ΛCDM (Planck 2018) a zostavené z verejných katalógov (NED, SIMBAD, programy JWST CEERS/JADES/UNCOVER). Mierka je logaritmická a je určená na ilustráciu/vzdelávanie; nenahrádza pôvodné katalógy. „Rýchlo zastarávajúce“ tvrdenia (napr. „najvzdialenejšia známa galaxia“, MoM-z14, z=14,44; katalóg „aktualizovaný v máji 2026“) môžu zastarať. Kozmologické hodnoty (vrátane Hubblovej konštanty) majú neistoty a otvorené napätia. Presný zoznam zdrojov pre jednotlivé galaxie nie je súčasťou aplikácie.

### Tvrdenia o „rekordoch“ a dátumy
Tvrdenia typu „najvzdialenejšia galaxia“ sú formulované **k dátumu katalógu (máj 2026)** a neskoršie pozorovania ich môžu prekonať. Znovu overené 11. 10. 2026: vo využitých verejných zdrojoch (STScI/NASA, Wikipédia, tlač) zostáva MoM-z14 najvzdialenejšou spektroskopicky potvrdenou galaxiou; nový rekord sa nenašiel. Zdroje: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (preprint máj 2025, uverejnené v Open Journal of Astrophysics, január 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (záznam z marca 2026, autor ho nezávisle neoveril; spektroskopický stav tu nebol potvrdený). Štítky „NEW“/„RECORD“ v názvoch boli nahradené výslovnými dátumami („pridané mar. 2026“, „rekord (máj 2026)“). Zdroje pre jednotlivé galaxie nie sú uvedené v plnom rozsahu; bibliografia sa dopĺňa.

## Používanie
Otvorte `index.html` v prehliadači s podporou WebGL. Kláves `R` resetuje kameru, `/` vyhľadáva, `?` otvorí sprievodcu a prehliadku.

### Moje prehliadky (2.0.0)
V zásuvke, v sekcii „🧭 Moje prehliadky“: stlačte „Nahrať novú prehliadku“, pohybujte kamerou, prípadne napíšte poznámku a stlačte „＋ Pridať bod“; opakujte, potom „✔ Uložiť prehliadku“. Prehliadka sa prehráva v tom istom paneli ako sprevádzané prehliadky (predchádzajúci/nasledujúci, pozastaviť), ukladá sa v prehliadači (`universul-observabil-3d.tours`, najviac 20 prehliadok × 60 bodov) a zdieľa sa ako súbor `.json` (⬇ export / „Importovať prehliadku“). Súbor obsahuje iba polohu kamery, trvanie a vaše poznámky; pri importe sa všetok obsah overuje, obmedzuje a prísne sa spracúva ako text (bez HTML). Nič sa neodosiela po sieti. **Neimplementované:** export WebXR (v tejto aplikácii preň neexistuje bezpečná, offline, testovateľná cesta).

## Údaje a súkromie
Overené auditom: pri načítaní žiadne sieťové požiadavky. Písma sú súčasťou; zvolený jazyk a záložky sa uchovávajú v `localStorage`. Odkazy na arXiv/externé stránky sa otvárajú len po kliknutí. Existuje kód (vypnutý, zoznam `MIRROR_URLS` je prázdny) na porovnávanie verzií medzi zrkadlami, ktorý by vykonal `fetch` iba v prípade konfigurácie. CSP v `index.html` teraz obmedzuje `connect-src` na `'self'` (keďže zoznam `MIRROR_URLS` je prázdny, kód zrkadiel nemôže robiť externé požiadavky; ak ho nakonfigurujete, rozšírte `connect-src` o hostiteľov zrkadiel). Vložené skripty sú povolené iba cez hash `sha256` v `script-src`: **po každej úprave skriptu prepočítajte hashe** v meta značke CSP, inak upravený skript nepobeží.

## Obmedzenia
- Na iOS sú gestá štipnutia začaté **na plátne (canvas)** vyhradené pre 3D kameru; na paneloch a v textoch zostáva dostupné natívne priblíženie systému (kolo 3).
- Citácie BibTeX v aplikácii (tlačidlo „Citovať túto aplikáciu“ a `catalog.html`) nemajú pole DOI: aplikácia zatiaľ nemá DOI zo Zenodo; falošné pole bolo odstránené (kolo 2).

## Licencia
MIT, podľa hlavičiek súborov; pozri `LICENSE`. Stránka obsahuje aj zmienky o ASFAN-România.

## Práva a uvedenie autorstva
Aplikácia a kód patria autorovi (licencia MIT, pozri `LICENSE`). Astronomické údaje pochádzajú z verejných publikácií a katalógov (NED, SIMBAD, arXiv, Planck 2018); práva k materiálom tretích strán patria ich držiteľom a licencia MIT sa na ne nevzťahuje. Ak ste držiteľom práv alebo spomenutou osobou a chcete, aby sa niečo opravilo alebo stiahlo, napíšte na alexio@trom.tf; odpovedáme do 7 dní.

Audit: 2026-10-10; kolo 2: 2026-10-11 (odstránené zástupné DOI z citácií, `connect-src 'self'`).
Kolo 3: 2026-10-11 (formulácie „k dátumu katalógu“, zdroje k rekordom, gestá iOS obmedzené na plátno).

## Zdroje overené 11. 10. 2026
- Rekord vzdialenosti MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (tlačová správa z 28. januára 2026), https://en.wikipedia.org/wiki/MoM-z14 a https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — nenašiel sa žiadny vzdialenejší spektroskopický rekord. Údaje katalógu zostávajú z mája 2026 (EGS-z11-R0 zostáva nezávisle neoverená).

## Veľkosti katalógov naprieč sériou (2.0.1)

- **Počty.** Hub: 112 záznamov (kópia katalógu 1D, identická). 1D: 112. 2D: 112 (111 galaxií + horizont CMB; niektoré texty uvádzajú 111). 3D: 118 („vyše 115“ v opisoch). Počty sa líšia, pretože katalógy sú oddelené, nie kvôli chybe v počítaní.
- **Nezjednotené.** 3D má vlastný katalóg s inou štruktúrou (RA v hodinách, iné názvy a pravopisy), takže jeho názvy sa s 1D/2D zhodujú len čiastočne. Zlúčenie do jedného spoločného súboru sa neurobilo: každá aplikácia je jediný offline súbor bez spoločného kroku zostavenia a zlúčenie by zmenilo údaje v troch aplikáciách bez možnosti ich tu overiť. Označené pre autora.
- **Konflikt 1D ↔ 2D (vyriešený 2026-10-28; zdroje a vzorce v `docs/DISCREPANTE.md` hubu).** 8 vzdialeností (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) teraz v oboch aplikáciách dodržiava jednu konvenciu: d = lb = lookback(z), v Mly, plochý ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), pričom z je potvrdené aspoň 2 zdrojmi; 2D prevzalo hodnoty z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Červený posun Andromedy (M31) je v oboch −0,001 (M31 je posunutá k modrej, −301 km/s). Štítok „Perseus (BCG IC 310)“ sa zmenil na „IC 310 (Perseus)“: IC 310 nie je najjasnejšia galaxia kopy (tou je NGC 1275, samostatný záznam).

## Rekordy JWST znovu overené (27. 10. 2026)

- **MoM-z14:** z = 14,44, stále najvzdialenejšia spektroskopicky potvrdená galaxia (Naidu et al., arXiv:2505.11263; uverejnené v Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), v súlade s ním. Katalóg ponecháva hodnotu NIRSpec; hodnota ALMA je uvedená v opise.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): štvrtá vo vzdialenosti, nie rekord. Do katalógu nebola pridaná (jej súradnice neboli overené), je len spomenutá v poznámke o MoM-z14.

## Poznámka o JWST v 8 jazykoch (2.1.0)

- Citačná poznámka k JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)“) sa teraz prekladá cez existujúci slovník rozhrania (`UI_DICT`) do en/fr/it/es/pt/de/hu — **strojový preklad** časti „Record JWST“; časť ALMA/arXiv je jazykovo neutrálna. Existujúce kľúče neboli zmenené.
- Katalóg 3D (118 záznamov) zostáva oddelený; nezrovnalosti 1D↔2D sú v repozitároch 1D/2D/hub (`docs/DISCREPANTE.md`). Zlučovanie katalógov: neurobilo sa.

## História / Zoznam zmien

### 2.1.1 — 2026-10-28
- Iba README: konflikt 1D ↔ 2D je vyriešený (pozri `docs/DISCREPANTE.md` hubu); katalóg 3D je nezmenený.


### 2.1.0 — 2026-10-27
- Poznámka o JWST preložená strojovo.


### 2.0.0 — 2026-10-26
- Používateľské prehliadky: nahrávanie bodov kamery s poznámkami, ich prehrávanie, export/import ako súbor JSON.

### 1.4.11 — 2026-10-23
- Záložky: poškodené údaje v `localStorage` (nie zoznam, záznamy null/nečíselné) už aplikáciu nerozbijú — ignorujú sa; verzia zobrazená v päte/„O aplikácii“ a v citácii je opäť skutočná.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: všetky kľúče prehliadača (jazyk, záložky, voľba výkonu, úvodné zoznámenie, jemný štart) majú teraz predponu `universul-observabil-3d.`; staré (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) sa pri štarte automaticky migrujú, takže existujúce záložky a nastavenia sa zachovajú, aj po importe starej zálohy .fff.json. Záložné riešenie „kopírovať odkaz“ už nepoužíva natívne okno prehliadača na zadanie vstupu, ale prístupný dialóg.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.

### 1.4.6 — 2026-10-22
- Skutočne offline: vložený manifest (data: URL) bol nahradený skutočným sw.js (cache-first s revalidáciou na pozadí), súborom webového manifestu a ikonami; aplikácia sa teraz po prvej návšteve otvorí bez siete a dá sa nainštalovať.
- Prístupnosť: stránka má teraz presne jeden H1 (záhlavie); pole importu CSV a posuvník mierkového faktora majú názvy, ktoré oznamujú čítačky obrazovky (v 8 jazykoch); posuvníky času a filtra vzdialenosti majú dotykové plochy 24 px.
- Mobil: text rozhrania má najmenej 12 px a tlačidlá orientačných bodov sú väčšie dotykové plochy.

- **1.4.5 — 2026-10-22:** skratka „units“ v údaji o vlastnej vzdialenosti miniaplikácie pohyblivej mriežky (comoving grid) teraz sleduje jazyk rozhrania.
- **1.4.4 — 2026-10-22:** všetky popisky tlačidiel v úvodnom sprievodcovi a orientačné body posuvníka vzdialenosti („Resetovať kameru“, „Letieť k Andromede“, „K CMB“…) sú teraz preložené do všetkých 8 jazykov.
- **1.4.3 — 2026-10-22:** názov stránky a meta opisy sledujú jazyk rozhrania; nápoveda „R reset“ je lokalizovaná do rumunčiny („resetare“).
- **1.4.2 — 2026-10-19:** preložených 20 názvov objektov v 3D popiskoch, paneli a vyhľadávaní; dialóg o paradoxe 45,6 Gly úplne preložený; kontextový slovníček teraz funguje vo všetkých jazykoch (10 pojmov × 7 jazykov, pri zmene jazyka sa použije znova); opravený nápis „💡 DID YOU KNOW“ ponechaný v rumunčine vo fr, ako aj aria-label plátna a tlačidlo „‹ Späť“.
- **1.4.1 — 2026-10-19:** kompletný sprievodca (11 kariet), 30 prehliadok, fakty „Vedeli ste?“, úvodné zoznámenie a opisy galaxií/horizontov preložené do en, fr, it, es, pt, de, hu; sprievodca/prehliadka sa pri zmene jazyka zobrazí znova.
- 1.3.0 — 2026-10-14: Zálohovanie a označovanie údajov (fff-kit).
- **1.2.4 — 12. októbra 2026:** verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (dialóg Sprievodca).
- **1.2.3 — 11. októbra 2026:** kláves `/` (alebo Ctrl/Cmd+K) okamžite presunie fokus do poľa vyhľadávania, takže písaný text sa už nestráca, ani keď je 3D vykresľovanie pomalé; na úzkych obrazovkách (≤700 px) sa uvítací sprievodca už neotvára automaticky nad scénou, ale tlačidlo „?“ pulzuje, kým sa ho nedotknete; 0 chýb, axe 0 porušení pri 1280×800 a 360×740.
- **1.2.2 — 11. októbra 2026:** CSP s hashom `sha256` pre štyri vložené skripty (bez `'unsafe-inline'` a bez `blob:` v `script-src`); odkaz „Prístupný textový katalóg (bez JavaScriptu)“ na `catalog.html`, prvý zaostriteľný prvok na stránke (viditeľný pri zaostrení, RO/EN) a v správe `noscript`, ako textová alternatíva scény WebGL pre čítačky obrazovky a klávesnicu; verzia 1.2.2 (aplikácia, `catalog.html`, citácia BibTeX).
- **1.2.1 — 11. októbra 2026:** ↑/↓/Enter/Esc teraz fungujú v poli vyhľadávania (predtým globálny handler ignoroval udalosti z INPUT); prekrývajúce sa 3D popisky sa automaticky skrývajú podľa priority (najprv horizonty, potom galaxie podľa vzdialenosti) namiesto toho, aby sa zlievali; uvítacia prehliadka sa pri prvom otvorení označí ako videná, takže sa už neotvára pri každom načítaní, ak bola zatvorená cez ✕/Esc.
- Prístupnosť/upratovanie: orientačné body `main` / `complementary` (axe-core: 0 porušení pri 1280×800 a 360×740), `catalog.html`: tabuľky sa na úzkych obrazovkách posúvajú horizontálne (bez pretečenia stránky pri 360 px); vložený handler `onclick` odstránený (tlačidlo „Exportovať CSV“ v tabuľke citácií), dátum zostavenia 2026-10-11 v aplikácii, `catalog.html` a metaúdajoch, číslo verzie všade aktualizované.
