# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní · **Offline:** plně offline

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Živě / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — snímek obrazovky](screenshot.en.png)

Interaktivní 3D mapa pozorovatelného vesmíru v jediném souboru HTML (WebGL / three.js): více než 115 galaxií (118 ve statickém katalogu), 12 kosmických horizontů, časový posuvník, řízené prohlídky, vyhledávání, měření vzdáleností, kvíz, export do glTF/CSV a BibTeX. Rozhraní v 8 jazycích.

**Jazyky:** kompletní průvodce (11 karet), 30 řízených prohlídek (zhruba 200 kroků), 17 zajímavostí „Víte, že…?“, úvodní provedení, popisy 118 galaxií a 13 horizontů/BAO, názvy desítek objektů, dialog o paradoxu 45,6 Gly a kontextový slovníček (10 pojmů) jsou k dispozici v 8 jazycích. Beze změny zůstávají: vlastní jména (např. M81 Bode, Maffei), dvojjazyčný štítek „Limbă / Language“, generovaný obsah a importy CSV. Překlady jsou automatické; doporučuje se kontrola rodilým mluvčím (zejména HU/PT/DE). Rumunský originál obsahuje několik sporných tvrzení, přeložených věrně bez věcných změn.

- `index.html` — interaktivní 3D aplikace;
- `catalog.html` — statická verze katalogu bez JavaScriptu (přístupnost a SEO). Anglická verze: [`catalog.en.html`](catalog.en.html).

## O datech
Polohy, vzdálenosti a hmotnosti jsou **přibližné a zjednodušené** hodnoty, vypočtené v rámci ΛCDM (Planck 2018) a sestavené z veřejných katalogů (NED, SIMBAD, programy JWST CEERS/JADES/UNCOVER). Měřítko je logaritmické a slouží k ilustraci/vzdělávání; nenahrazuje původní katalogy. „Pomíjivá“ tvrzení (např. „nejvzdálenější známá galaxie“, MoM-z14, z=14,44; katalog „aktualizován v květnu 2026“) mohou zastarat. Kosmologické hodnoty (včetně Hubbleovy konstanty) mají nejistoty a otevřená pnutí. Přesný seznam zdrojů pro každou galaxii není v aplikaci obsažen.

### Tvrzení o „rekordech“ a data
Tvrzení typu „nejvzdálenější galaxie“ jsou formulována **k datu katalogu (květen 2026)** a mohou být překonána pozdějšími pozorováními. Znovu ověřeno 11. 10. 2026: ve zkoumaných veřejných zdrojích (STScI/NASA, Wikipedie, tisk) zůstává MoM-z14 nejvzdálenější spektroskopicky potvrzenou galaxií; nový rekord nebyl nalezen. Zdroje: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (preprint květen 2025, publikováno v Open Journal of Astrophysics, leden 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (záznam z března 2026, autorem nezávisle neověřený; spektroskopický status zde nebyl potvrzen). Štítky „NEW“/„RECORD“ v názvech byly nahrazeny výslovnými daty („přidáno břez. 2026“, „rekord (květen 2026)“). Zdroje pro jednotlivé galaxie nejsou uvedeny úplně; bibliografie se dokončuje.

## Použití
Otevřete `index.html` v prohlížeči s WebGL. Klávesa `R` resetuje kameru, `/` vyhledává, `?` otevře průvodce a prohlídku.

### Moje prohlídky (2.0.0)
V zásuvce, sekce „🧭 Moje prohlídky“: stiskněte „Nahrát novou prohlídku“, pohybujte kamerou, případně napište poznámku a stiskněte „＋ Přidat bod“; opakujte, poté „✔ Uložit prohlídku“. Prohlídka se přehrává ve stejném panelu jako řízené prohlídky (předchozí/další, pauza), ukládá se v prohlížeči (`universul-observabil-3d.tours`, až 20 prohlídek × 60 bodů) a sdílí se jako soubor `.json` (⬇ export / „Importovat prohlídku“). Soubor obsahuje pouze polohu kamery, dobu trvání a vaše poznámky; při importu se veškerý obsah ověřuje, omezuje a zpracovává výhradně jako text (bez HTML). Nic se neodesílá po síti. **Neimplementováno:** export WebXR (v této aplikaci pro něj neexistuje bezpečná, offline a testovatelná cesta).

## Data a soukromí
Ověřeno auditem: žádné síťové požadavky při načtení. Písma jsou součástí; zvolený jazyk a záložky se ukládají do `localStorage`. Odkazy na arXiv/externí stránky se otevírají pouze po kliknutí. Existuje kód (vypnutý, seznam `MIRROR_URLS` je prázdný) pro porovnávání verzí mezi zrcadly, který by provedl `fetch` jen po nakonfigurování. CSP v `index.html` nyní omezuje `connect-src` na `'self'` (protože seznam `MIRROR_URLS` je prázdný, kód zrcadel nemůže vytvářet externí požadavky; pokud jej nakonfigurujete, rozšiřte `connect-src` o hostitele zrcadel). Vložené (inline) skripty jsou povoleny pouze pomocí hashe `sha256` v `script-src`: **po každé úpravě skriptu přepočítejte hashe** v meta značce CSP, jinak upravený skript nepoběží.

## Omezení
- V iOS jsou gesta štípnutí zahájená **na plátně (canvas)** vyhrazena pro 3D kameru; na panelech a textech zůstává dostupné nativní přiblížení systému (kolo 3).
- Citace BibTeX aplikace (tlačítko „Citovat tuto aplikaci“ a `catalog.html`) nemají pole DOI: aplikace zatím nemá DOI na Zenodo; falešné pole bylo odstraněno (kolo 2).

## Licence
MIT, podle hlavičky souborů; viz `LICENSE`. Stránka obsahuje také zmínky o ASFAN-România.

## Práva a uvedení původu
Aplikace a kód patří autorovi (licence MIT, viz `LICENSE`). Astronomická data pocházejí z veřejných publikací a katalogů (NED, SIMBAD, arXiv, Planck 2018); práva k materiálům třetích stran náleží jejich držitelům a licence MIT se na ně nevztahuje. Pokud jste držitelem práv nebo zmíněnou osobou a přejete si opravu či stažení něčeho, napište na alexio@trom.tf; odpovídáme do 7 dnů.

Audit: 2026-10-10; kolo 2: 2026-10-11 (odstraněn zástupný DOI z citací, `connect-src 'self'`).
Kolo 3: 2026-10-11 (formulace „k datu katalogu“, zdroje pro rekordy, gesta iOS omezená na plátno).

## Zdroje ověřené 11. 10. 2026
- Rekord vzdálenosti MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (tisková zpráva z 28. ledna 2026), https://en.wikipedia.org/wiki/MoM-z14 a https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — nebyl nalezen žádný vzdálenější spektroskopický rekord. Data katalogu zůstávají z května 2026 (EGS-z11-R0 zůstává nezávisle neověřen).

## Velikosti katalogů napříč sérií (2.0.1)

- **Počty.** Hub: 112 záznamů (kopie katalogu 1D, shodná). 1D: 112. 2D: 112 (111 galaxií + horizont CMB; některé texty uvádějí 111). 3D: 118 („více než 115“ v popisech). Čísla se liší, protože katalogy jsou oddělené, nikoli kvůli chybě v počítání.
- **Nesjednoceno.** 3D má vlastní katalog s jinou strukturou (RA v hodinách, jiné názvy a pravopis), takže jeho názvy se s 1D/2D shodují jen částečně. Sloučení do jednoho sdíleného souboru nebylo provedeno: každá aplikace je jediný offline soubor bez společného kroku sestavení a sloučení by změnilo data ve třech aplikacích bez možnosti ověření zde. Označeno pro autora.
- **Rozpor 1D ↔ 2D (vyřešen 2026-10-28; zdroje a vzorce v `docs/DISCREPANTE.md` hubu).** Všech 8 vzdáleností (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) nyní v obou aplikacích sleduje jednu konvenci: d = lb = lookback(z), v Mly, plochý ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), se z potvrzeným alespoň 2 zdroji; 2D převzalo hodnoty z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Rudý posuv Andromedy (M31) je v obou −0,001 (M31 je posunutá k modré, −301 km/s). Štítek „Perseus (BCG IC 310)“ se změnil na „IC 310 (Perseus)“: IC 310 není nejjasnější galaxií kupy (tou je NGC 1275, samostatný záznam).

## Rekordy JWST znovu ověřeny (27. 10. 2026)

- **MoM-z14:** z = 14,44, stále nejvzdálenější spektroskopicky potvrzená galaxie (Naidu et al., arXiv:2505.11263; publikováno v Open Journal of Astrophysics, led. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), v souladu s tím. Katalog ponechává hodnotu NIRSpec; hodnota ALMA je uvedena v popisu.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, led. 2026): čtvrtá nejvzdálenější, nikoli rekord. Do katalogu nepřidána (její souřadnice nebyly ověřeny), pouze zmíněna v poznámce k MoM-z14.

## Poznámka o JWST v 8 jazycích (2.1.0)

- Citační poznámka k JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)“) je nyní přeložena prostřednictvím stávajícího slovníku rozhraní (`UI_DICT`) do en/fr/it/es/pt/de/hu — **strojový překlad** části „Record JWST“; část ALMA/arXiv je jazykově neutrální. Stávající klíče nebyly změněny.
- Katalog 3D (118 záznamů) zůstává oddělený; rozpory 1D↔2D jsou v repozitářích 1D/2D/hub (`docs/DISCREPANTE.md`). Sloučení katalogů: neprovedeno.

## Historie / Seznam změn

### 2.1.1 — 2026-10-28
- Pouze README: rozpor 1D ↔ 2D je vyřešen (viz `docs/DISCREPANTE.md` hubu); katalog 3D beze změny.


### 2.1.0 — 2026-10-27
- Poznámka o JWST strojově přeložena.


### 2.0.0 — 2026-10-26
- Prohlídky vytvářené uživatelem: nahrávání bodů kamery s poznámkami, přehrávání, export/import jako soubor JSON.

### 1.4.11 — 2026-10-23
- Záložky: poškozená data v `localStorage` (není seznam, záznamy null/nečíselné) již aplikaci nerozbijí — jsou ignorována; verze zobrazená v zápatí/„O aplikaci“ a v citaci je opět skutečná.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: všechny klíče prohlížeče (jazyk, záložky, volba výkonu, úvodní provedení, jemný start) nyní nesou předponu `universul-observabil-3d.`; staré (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) se při spuštění automaticky migrují, takže stávající záložky a nastavení zůstanou zachovány, i po importu staré zálohy .fff.json. Záložní řešení „zkopírovat odkaz“ již nepoužívá nativní výzvu prohlížeče, ale přístupný dialog.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu; opraveny dotykové plochy/text

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.4.6 — 2026-10-22
- Opravdu offline: vložený (data: URL) manifest byl nahrazen skutečným sw.js (cache-first s revalidací na pozadí), souborem webového manifestu a ikonami; aplikace se nyní po první návštěvě otevře bez sítě a lze ji nainstalovat.
- Přístupnost: stránka má nyní právě jeden H1 (záhlaví s názvem); pole pro import CSV a posuvník měřítka mají názvy oznamované čtečkami obrazovky (8 jazyků); posuvníky času a filtru vzdálenosti mají dotykové plochy 24 px.
- Mobilní zařízení: text rozhraní má alespoň 12 px a tlačítka orientačních bodů jsou větší dotykové plochy.

- **1.4.5 — 2026-10-22:** zkratka „units“ v údaji o vlastní vzdálenosti widgetu komobilní mřížky nyní sleduje jazyk rozhraní.
- **1.4.4 — 2026-10-22:** všechny popisky tlačítek v úvodním průvodci a orientační body posuvníku vzdálenosti („Reset camera“, „Fly to Andromeda“, „Towards the CMB“…) jsou nyní přeloženy do všech 8 jazyků.
- **1.4.3 — 2026-10-22:** název stránky a meta popisy sledují jazyk rozhraní; nápověda „R reset“ je lokalizována v rumunštině („resetare“).
- **1.4.2 — 2026-10-19:** přeloženo 20 názvů objektů v 3D popiscích, panelu a vyhledávání; dialog o paradoxu 45,6 Gly plně přeložen; kontextový slovníček nyní funguje ve všech jazycích (10 pojmů × 7 jazyků, znovu se použije při změně jazyka); opraveno „💡 DID YOU KNOW“ ponechané v rumunštině ve fr, stejně jako aria-label plátna a tlačítko „‹ Back“.
- **1.4.1 — 2026-10-19:** kompletní průvodce (11 karet), 30 prohlídek, zajímavosti „Víte, že…?“, úvodní provedení a popisy galaxií/horizontů přeloženy do en, fr, it, es, pt, de, hu; průvodce/prohlídka se při změně jazyka zobrazí znovu.
- 1.3.0 — 2026-10-14: Záloha a označování dat (fff-kit).
- **1.2.4 — 12. října 2026:** verze a datum poslední aktualizace se zobrazují v aplikaci (dialog Průvodce).
- **1.2.3 — 11. října 2026:** klávesa `/` (nebo Ctrl/Cmd+K) okamžitě přesune fokus do pole vyhledávání, takže psaní se neztratí, ani když je 3D vykreslování pomalé; na úzkých obrazovkách (≤700 px) se uvítací průvodce již automaticky neotevírá přes scénu, ale tlačítko „?“ pulzuje, dokud se ho nedotknete; 0 chyb, axe 0 porušení při 1280×800 a 360×740.
- **1.2.2 — 11. října 2026:** CSP s hashem `sha256` pro čtyři vložené skripty (bez `'unsafe-inline'` a bez `blob:` v `script-src`); odkaz „Přístupný textový katalog (bez JavaScriptu)“ na `catalog.html`, první zaostřitelný prvek na stránce (viditelný při zaostření, RO/EN) a ve zprávě `noscript`, jako textová alternativa ke scéně WebGL pro čtečky obrazovky a klávesnici; verze 1.2.2 (aplikace, `catalog.html`, citace BibTeX).
- **1.2.1 — 11. října 2026:** ↑/↓/Enter/Esc nyní fungují v poli vyhledávání (dříve globální obslužná rutina ignorovala události z INPUT); překrývající se 3D popisky se automaticky skrývají podle priority (horizonty, poté galaxie podle vzdálenosti) místo toho, aby se mísily; uvítací prohlídka se při prvním otevření označí jako zobrazená, takže se již neotevírá při každém načtení, pokud byla zavřena pomocí ✕/Esc.
- Přístupnost/úklid: orientační body `main` / `complementary` (axe-core: 0 porušení při 1280×800 a 360×740), `catalog.html`: tabulky se na úzkých obrazovkách posouvají vodorovně (bez přetečení stránky při 360 px); odstraněna vložená obslužná rutina `onclick` (tlačítko „Export CSV“ v tabulce citací), datum sestavení 2026-10-11 v aplikaci, `catalog.html` a metadatech, číslo verze všude aktualizováno.
