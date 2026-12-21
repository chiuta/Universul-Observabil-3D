# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Offline:** tute senrete

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Rete / demonstraĵo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — screenshot](screenshot.en.png)

Interaga 3D-mapo de la observebla universo, en unu sola HTML-dosiero (WebGL / three.js): pli ol 115 galaksioj (118 en la senmova katalogo), 12 kosmaj horizontoj, tempa ŝovilo, gvidataj turoj, serĉo, mezuro de distancoj, kvizo, eksporto al glTF/CSV kaj BibTeX. Interfaco en 8 lingvoj.

**Lingvoj:** la kompleta gvidilo (11 langetoj), la 30 gvidataj turoj (ĉirkaŭ 200 paŝoj), la 17 faktoj „Ĉu vi sciis?“, la enkonduko, la priskriboj de la 118 galaksioj kaj de la 13 horizontoj/BAO, la nomoj de dekoj da objektoj, la dialogo pri la paradokso de 45,6 Gly kaj la kunteksta glosaro (10 terminoj) estas haveblaj en 8 lingvoj. Lasitaj kiel ili estas: propraj nomoj (ekz. M81 Bode, Maffei), la dulingva etikedo „Limbă / Language“, generita enhavo kaj CSV-importoj. La tradukoj estas aŭtomataj; indas denaskula kontrolo (precipe HU/PT/DE). La rumana fonto enhavas kelkajn diskuteblajn asertojn, fidele tradukitajn sen ŝanĝoj de substanco.

- `index.html` — la interaga 3D-aplikaĵo;
- `catalog.html` — senmova, senJavaScripta versio de la katalogo (alirebleco kaj SEO). Angla versio: [`catalog.en.html`](catalog.en.html).

## Pri la datumoj
Pozicioj, distancoj kaj masoj estas **proksimumaj kaj simpligitaj** valoroj, komputitaj ene de ΛCDM (Planck 2018) kaj kolektitaj el publikaj katalogoj (NED, SIMBAD, la JWST-programoj CEERS/JADES/UNCOVER). La skalo estas logaritma kaj celas ilustradon/edukadon; ĝi ne anstataŭas la originalajn katalogojn. „Facile eksmodiĝantaj“ asertoj (ekz. „la plej fora konata galaksio“, MoM-z14, z=14,44; katalogo „ĝisdatigita en majo 2026“) povas malaktuali. La kosmologiaj valoroj (inkluzive de la konstanto de Hubble) havas necertecojn kaj malfermitajn streĉojn. La preciza listo de fontoj por ĉiu galaksio ne estas inkluzivita en la aplikaĵo.

### Asertoj pri „rekordoj“ kaj datoj
Asertoj de la tipo „plej fora galaksio“ estas formulitaj **laŭ la dato de la katalogo (majo 2026)** kaj povas esti superitaj de pli postaj observoj. Rekontrolite la 11.10.2026: en la konsultitaj publikaj fontoj (STScI/NASA, Vikipedio, gazetaro) MoM-z14 restas la plej fora spektroskopie konfirmita galaksio; neniu nova rekordo troviĝis. Fontoj: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (antaŭpreso de majo 2025, publikigita en Open Journal of Astrophysics, januaro 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (enskribo de marto 2026, ne sendepende kontrolita de la aŭtoro; la spektroskopia stato ne estis konfirmita ĉi tie). La etikedoj „NEW“/„RECORD“ en la nomoj estis anstataŭitaj per eksplicitaj datoj („added Mar. 2026“, „record (May 2026)“). La fontoj por ĉiu galaksio ne estas listigitaj plene; la bibliografio estas kompletigata.

## Uzo
Malfermu `index.html` en retumilo kun WebGL. La klavo `R` restarigas la kameraon, `/` serĉas, `?` malfermas la gvidilon kaj la turon.

### Miaj turoj (2.0.0)
En la tirkesto, sekcio „🧭 My tours“: premu „Record a new tour“, movu la kameraon, laŭvole tajpu noton kaj premu „＋ Add point“; ripetu, poste „✔ Save tour“. La turo ludiĝas en la sama panelo kiel la gvidataj turoj (antaŭa/sekva, paŭzo), estas konservata en la retumilo (`universul-observabil-3d.tours`, ĝis 20 turoj × 60 punktoj) kaj estas dividata kiel `.json`-dosiero (⬇ export / „Import a tour“). La dosiero enhavas nur la pozicion de la kamerao, la daŭron kaj viajn notojn; dum importo la tuta enhavo estas validigata, limigata kaj traktata strikte kiel teksto (sen HTML). Nenio estas sendata tra la reto. **Ne realigita:** WebXR-eksporto (por ĝi ne ekzistas sekura, senreta kaj testebla vojo en ĉi tiu aplikaĵo).

## Datumoj kaj privateco
Kontrolite per revizio: neniuj retaj petoj dum ŝargo. La tiparoj estas inkluzivitaj; la elektita lingvo kaj la legosignoj estas konservataj en `localStorage`. Ligiloj al arXiv/eksteraj retejoj malfermiĝas nur post klako. Ekzistas kodo (malŝaltita, la listo `MIRROR_URLS` estas malplena) por kompari versiojn inter speguloj, kiu farus `fetch` nur se agordita. La CSP en `index.html` nun limigas `connect-src` al `'self'` (ĉar la listo `MIRROR_URLS` estas malplena, la spegula kodo ne povas fari eksterajn petojn; se vi agordas ĝin, plivastigu `connect-src` per la gastigoj de la speguloj). Enliniaj skriptoj estas permesataj nur per `sha256`-haketo en `script-src`: **post ĉiu modifo de skripto rekalkulu la haketojn** en la CSP-meta, alie la modifita skripto ne ruliĝas.

## Limigoj
- En iOS, pinĉaj gestoj komencitaj **sur la kanvaso** estas rezervitaj por la 3D-kamerao; sur paneloj kaj tekstoj la denaska zomo de la sistemo restas disponebla (ronda 3).
- La BibTeX-citaĵoj de la aplikaĵo (butono „Cite this application“ kaj `catalog.html`) ne havas DOI-kampon: la aplikaĵo ankoraŭ ne havas Zenodo-DOI; la falsa kampo estis forigita (ronda 2).

## Licenco
MIT, laŭ la kapo de la dosieroj; vidu `LICENSE`. La paĝo portas ankaŭ menciojn de ASFAN-România.

## Rajtoj kaj atribuo
La aplikaĵo kaj la kodo apartenas al la aŭtoro (licenco MIT, vidu `LICENSE`). La astronomiaj datumoj venas el publikaj publikaĵoj kaj katalogoj (NED, SIMBAD, arXiv, Planck 2018); la rajtoj pri materialoj de triaj partioj apartenas al iliaj posedantoj, kaj la licenco MIT ne kovras ilin. Se vi estas rajtoposedanto aŭ menciita persono kaj deziras ke io estu korektita aŭ forigita, skribu al alexio@trom.tf; ni respondas ene de 7 tagoj.

Revizio: 2026-10-10; ronda 2: 2026-10-11 (forigita la anstataŭa DOI el la citaĵoj, `connect-src 'self'`).
Ronda 3: 2026-10-11 (formulaĵoj „laŭ la dato de la katalogo“, fontoj por rekordoj, iOS-gestoj limigitaj al la kanvaso).

## Fontoj kontrolitaj la 11.10.2026
- La distanca rekordo MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (gazetara komuniko de la 28-a de januaro 2026), https://en.wikipedia.org/wiki/MoM-z14 kaj https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — neniu pli fora spektroskopia rekordo troviĝis. La katalogaj datumoj restas tiuj de majo 2026 (EGS-z11-R0 restas sendepende nekontrolita).

## Grandoj de la katalogoj tra la serio (2.0.1)

- **Nombroj.** Hub: 112 enskriboj (kopio de la 1D-katalogo, identa). 1D: 112. 2D: 112 (111 galaksioj + la CMB-horizonto; kelkaj tekstoj diras 111). 3D: 118 („pli ol 115“ en la priskriboj). La nombroj diferencas ĉar la katalogoj estas apartaj, ne pro kalkulerara.
- **Ne unuigitaj.** 3D havas propran katalogon en alia strukturo (RA en horoj, aliaj nomoj kaj literumoj), tial ĝiaj nomoj nur parte kongruas kun 1D/2D. Kunfando en unu komunan dosieron ne estis farita: ĉiu aplikaĵo estas unu senreta dosiero sen komuna konstrupaŝo, kaj kunfando ŝanĝus datumojn en tri aplikaĵoj sen maniero validigi ĉi tie. Markite por la aŭtoro.
- **Konflikto 1D ↔ 2D (solvita la 2026-10-28; fontoj kaj formuloj en `docs/DISCREPANTE.md` de la hub).** La 8 distancoj (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) nun sekvas unu konvencion en ambaŭ aplikaĵoj: d = lb = lookback(z), en Mly, ebena ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), kun z konfirmita de almenaŭ 2 fontoj; 2D adoptis la 1D-valorojn (330, 270, 4150, 4200, 4400, 10050, 180, 2330). La ruĝenŝoviĝo de Andromedo (M31) estas −0,001 en ambaŭ (M31 estas bluenŝoviĝinta, −301 km/s). La etikedo „Perseus (BCG IC 310)“ fariĝis „IC 310 (Perseus)“: IC 310 ne estas la plej hela galaksio de la amaso (tiu estas NGC 1275, aparta enskribo).

## JWST-rekordoj rekontrolitaj (27.10.2026)

- **MoM-z14:** z = 14,44, ankoraŭ la plej fora spektroskopie konfirmita galaksio (Naidu et al., arXiv:2505.11263; publikigita en Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), konsekvenca kun ĝi. La katalogo konservas la NIRSpec-valoron; la ALMA-valoro estas notita en la priskribo.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): kvara laŭ distanco, ne rekordo. Ne aldonita al la katalogo (ĝiaj koordinatoj ne estis kontrolitaj), nur menciita en la noto pri MoM-z14.

## JWST-noto en 8 lingvoj (2.1.0)

- La cita noto por JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)“) nun estas tradukata per la ekzistanta UI-vortaro (`UI_DICT`) al en/fr/it/es/pt/de/hu — **maŝintradukado** de la parto „Record JWST“; la parto ALMA/arXiv estas lingve neŭtrala. Ekzistantaj ŝlosiloj ne estis modifitaj.
- La 3D-katalogo (118 enskriboj) restas aparta; la malakordoj 1D↔2D troviĝas en la deponejoj 1D/2D/hub (`docs/DISCREPANTE.md`). Kunfando de katalogoj: ne farita.

## Historio / Changelog

### 2.1.1 — 2026-10-28
- Nur README: la konflikto 1D ↔ 2D estas solvita (vidu `docs/DISCREPANTE.md` de la hub); la 3D-katalogo estas neŝanĝita.


### 2.1.0 — 2026-10-27
- JWST-noto maŝintradukita.


### 2.0.0 — 2026-10-26
- Turoj faritaj de la uzanto: registri kameraajn punktojn kun notoj, ludi ilin, eksporti/importi kiel JSON-dosiero.

### 1.4.11 — 2026-10-23
- Legosignoj: difektitaj datumoj de `localStorage` (ne listo, enskriboj null/nenombraj) ne plu rompas la aplikaĵon — ili estas ignorataj; la versio montrata en la piedlinio/„About“ kaj en la citaĵo denove estas la vera.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: ĉiuj retumilaj ŝlosiloj (lingvo, legosignoj, elekto pri rendimento, enkonduko, milda starto) nun portas la prefikson `universul-observabil-3d.`; la malnovaj (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) estas migrataj aŭtomate ĉe starto, tial ekzistantaj legosignoj kaj agordoj estas konservataj, ankaŭ post importo de malnova .fff.json-savkopio. La rezerva „copy link“ ne plu uzas la denaskan prompt de la retumilo, sed alireblan dialogon.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: tuŝcelejoj kaj minimuma teksta grando; tuŝcelejoj/teksto korektitaj

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.4.6 — 2026-10-22
- Vere senrete: la enlinia manifesto (data: URL) estis anstataŭita per vera sw.js (cache-first kun fona revalidigo), reta manifesta dosiero kaj piktogramoj; la aplikaĵo nun malfermiĝas sen reto post la unua vizito kaj povas esti instalita.
- Alirebleco: la paĝo nun havas ĝuste unu H1 (la titolstango); la CSV-importa kampo kaj la ŝovilo de la skala faktoro havas nomojn anoncatajn de ekranlegiloj (8 lingvoj); la ŝoviloj de tempo kaj de distanca filtrilo havas 24 px tuŝcelejojn.
- Poŝtelefono: la interfaca teksto estas almenaŭ 12 px kaj la butonoj de orientpunktoj estas pli grandaj tuŝcelejoj.

- **1.4.5 — 2026-10-22:** la mallongigo „units“ en la montrilo de propra distanco de la komova krado nun sekvas la interfacan lingvon.
- **1.4.4 — 2026-10-22:** ĉiuj butonaj etikedoj en la enkonduka gvidilo kaj la orientpunktoj de la distanca ŝovilo („Reset camera“, „Fly to Andromeda“, „Towards the CMB“…) nun estas tradukitaj en ĉiuj 8 lingvoj.
- **1.4.3 — 2026-10-22:** la paĝa titolo kaj la metapriskriboj sekvas la interfacan lingvon; la sugesto „R reset“ estas lokalizita en la rumana („resetare“).
- **1.4.2 — 2026-10-19:** 20 nomoj de objektoj en la 3D-etikedoj, en la panelo kaj en la serĉo tradukitaj; la dialogo pri la paradokso de 45,6 Gly plene tradukita; la kunteksta glosaro nun funkcias en ĉiuj lingvoj (10 terminoj × 7 lingvoj, reaplikata ĉe lingvoŝanĝo); korektita „💡 DID YOU KNOW“ lasita en la rumana en fr, same kiel la aria-label de la kanvaso kaj la butono „‹ Back“.
- **1.4.1 — 2026-10-19:** la kompleta gvidilo (11 langetoj), la 30 turoj, la faktoj „Ĉu vi sciis?“, la enkonduko kaj la priskriboj de galaksioj/horizontoj tradukitaj al en, fr, it, es, pt, de, hu; la gvidilo/turo remontriĝas ĉe lingvoŝanĝo.
- 1.3.0 — 2026-10-14: Savkopio kaj etikedado de datumoj (fff-kit).
- **1.2.4 — 12-a de oktobro 2026:** la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (dialogo Guide).
- **1.2.3 — 11-a de oktobro 2026:** la klavo `/` (aŭ Ctrl/Cmd+K) tuj movas la fokuson al la serĉkampo, tial tajpado ne plu perdiĝas eĉ kiam la 3D-bildigo estas malrapida; sur mallarĝaj ekranoj (≤700 px) la bonvena gvidilo ne plu malfermiĝas aŭtomate super la sceno, sed la butono „?“ pulsas ĝis vi tuŝas ĝin; 0 eraroj, axe 0 malobservoj ĉe 1280×800 kaj 360×740.
- **1.2.2 — 11-a de oktobro 2026:** CSP kun `sha256`-haketo por la kvar enliniaj skriptoj (sen `'unsafe-inline'` kaj sen `blob:` en `script-src`); ligilo „Accessible text catalog (no JavaScript)“ al `catalog.html`, la unua fokusebla elemento sur la paĝo (videbla ĉe fokuso, RO/EN) kaj en la mesaĝo `noscript`, kiel teksta alternativo al la WebGL-sceno por ekranlegiloj kaj klavaro; versio 1.2.2 (aplikaĵo, `catalog.html`, BibTeX-citaĵo).
- **1.2.1 — 11-a de oktobro 2026:** ↑/↓/Enter/Esc nun funkcias en la serĉkampo (antaŭe la ĝenerala traktilo ignoris eventojn de INPUT); interkovriĝantaj 3D-etikedoj estas aŭtomate kaŝataj laŭ prioritato (horizontoj, poste galaksioj laŭ distanco) anstataŭ miksiĝi; la bonvena turo estas markata kiel vidita ĉe la unua malfermo, tial ĝi ne plu remalfermiĝas ĉe ĉiu ŝargo se ĝi estis fermita per ✕/Esc.
- Alirebleco/purigado: orientpunktoj `main` / `complementary` (axe-core: 0 malobservoj ĉe 1280×800 kaj 360×740), `catalog.html`: tabeloj rulumiĝas horizontale sur mallarĝaj ekranoj (neniu paĝa superfluo ĉe 360 px); enlinia traktilo `onclick` forigita (butono „Export CSV“ en la tabelo de citaĵoj), konstrudato 2026-10-11 en la aplikaĵo, `catalog.html` kaj metaoj, versionumero ĝisdatigita ĉie.
