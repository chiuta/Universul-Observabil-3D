# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Ankaltuno nevipe:** 2026-11-22

**Statusi:** stabilo · **Bi rjetoski:** sa bi rjetoski

Čhiba e interfejsosqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Ando ilo / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — fotografia e ekranosqi](screenshot.en.png)

Jekh interaktivno 3D harta e dikhlune universosqi, ande jekh HTML file (WebGL / three.js): buteder sar 115 galaxije (118 ando statiko katalogo), 12 kosmikane orizonturja, jekh zlizalo e vremesqo, turi le ghidosa, rodipe, merimos e dûrimasqo, jekh kviz, eksporto ando glTF/CSV thaj BibTeX. Interfejsi ande 8 čhiba.

**Čhiba:** o kompleto ghidi (11 tabi), le 30 turi le ghidosa (sar 200 pasuja), le 17 faktura „Džanes?“, o ankaldipe, le zhanimata le 118 galaxijengere thaj le 13 orizonturengere/BAO, le anava e deshenge objektongere, o dialogo vaś o paradokso 45,6 Gly thaj o kontekstualno glosari (10 termenja) si ande le 8 čhiba. Na si ašilo paluno: o khetane anava (sar M81 Bode, Maffei), o duiačhibako lejbli „Limbă / Language“, o generimo ando buti thaj e importurja e CSV-eqe. O terdžimata si automatikane; si mangle te dikhel len manuš so vakərel e čhiba sar si lakši (sasa HU/PT/DE). O romanes source si ande lo vaś jekh kotor pharimata, so si terdžime čačes, bi ruperimata ando godi.

- `index.html` — e interaktivno 3D aplikacia;
- `catalog.html` — jekh statiko versia le katalogosqi bi JavaScript (aksesibilitato thaj SEO). Anglikano versia: [`catalog.en.html`](catalog.en.html).

## Vaś o data
E pozicie, e dûrimata thaj e masurja si **pasuja thaj sade** vrednosti, kalkulime ande ΛCDM (Planck 2018) thaj len andar e publikane katalogurja (NED, SIMBAD, e JWST programe CEERS/JADES/UNCOVER). E skala si logaritmika thaj si vaś ilustracia/edukacia; na pelinel le originalne katalogurja. E „phagle“ vakeripa (sar „e sa dûreder džanli galaxia“, MoM-z14, z=14,44; katalogo „nevipe ando majo 2026“) šaj te phuranel. E kosmologikane vrednosti (le Hubble konstantosa khetane) si le bizurale thaj phrade tensiuni. O egzakto lisi e sursenqi vaś vaćkaj galaxia na si ande aplikacia.

### Vakeripa vaś „rekordurja“ thaj datumurja
E vakeripa sar „e sa dûreder galaxia“ si ramome **sar ando datumo le katalogosqo (majo 2026)** thaj šaj te len angle e palune dikhipa. Palpale dikhlo 11.10.2026: ande le publikane sursa so dikhle (STScI/NASA, Wikipedia, presa) o MoM-z14 ačhel e sa dûreder spektroskopikones sigurime galaxia; na arakhlo nevo rekordo. Sursa: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (preprint majo 2025, ankaldo ando Open Journal of Astrophysics, januaro 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (ramomaskero ando marto 2026, na sigurime korkoro e autoreja; o spektroskopiko statusi na sasa sigurime akaja). O lejblja „NEW“/„RECORD“ ande o anava si ladine e klare datumosa („thodo ando mar. 2026“, „rekordo (maj 2026)“). E sursa vaś vaćkaj galaxia na si ramome sa; e bibliografia kerel pes.

## Xasnaripe
Putar o `index.html` ande jekh brauzeri e WebGL-esa. O tasto `R` kerel palpale e kamera, `/` rodel, `?` putrel o ghidi thaj e turi.

### Miro turi (2.0.0)
Ando sertaro, sekcia „🧭 Miro turi“: pindžar „Ramo nevo turi“, ushtav e kamera, te kamel tu ramos jekh notica thaj pindžar „＋ Thov punto“; ker palpale, pala adava „✔ Garav o turi“. O turi khelel ando godo panelo sar e turi le ghidosa (palpale/angle, pauza), garavdol ando brauzeri (`universul-observabil-3d.tours`, dži ko 20 turi × 60 puntuja) thaj paćavdol sar `.json` file (⬇ eksporto / „Importo turi“). O file si ando lo korkoro e kameraqi pozicia, o vremo thaj e notice; ko importo sa o buti kontrolil pes, limitil pes thaj dikhlol pes korkoro sar teksto (bi HTML). Hićči na bičhavdol ande rjeta. **Na si kerdo:** eksporto WebXR (na si pale sigurno, bi rjetoski, testibilo drom ande kado aplikacia).

## Data thaj privatnost
Kontrolime e audito: nane rjetoske zhutimata kana lel pes. E šrifturja si ande; e alosardi čhib thaj e bookmarkja garavdon ande `localStorage`. E linkurja ko arXiv/avre sajtura putrenpes numa pala o klik. Si kodo (nakhado, e lista `MIRROR_URLS` si čuči) vaś o paruvipe e versienge maškar e mirrorurja, kaj kerlas `fetch` numa te sasa konfigurime. O CSP ando `index.html` akana limitil o `connect-src` ko `'self'` (sar e lista `MIRROR_URLS` si čuči, o kodo e mirrorurengo na šaj te kerel avrutne zhutimata; te konfigurines les, baravkar o `connect-src` e hostenqa e mirrorurengere). E skripturja ando lav si alode numa ko `sha256` hash ando `script-src`: **pala vaćkaj paruvipe e skriptosqo, kalkuliserdon palpale e hashurja** ando CSP meta, aver o paruvdo skripto na ćhelel.

## Limiturja
- Ando iOS, e gestura pinch so cidenpes **pe canvas** si rezervime vaś e 3D kamera; pe panelurja thaj ko teksturja ačhel e sistemosqo nativo zoom (raundo 3).
- E BibTeX citacie e aplikaciaqe (o buton „Citin kadi aplikacia“ thaj `catalog.html`) nane DOI than: e aplikacia na si ć'ek Zenodo DOI; o fals than sasa ladino (raundo 2).

## Licenca
MIT, pala o headeri e fileongo; dikh `LICENSE`. E pagina vi vakerel vaś ASFAN-România.

## Haqa thaj atribucia
E aplikacia thaj o kodo si le autoreqe (MIT licenca, dikh `LICENSE`). E astronomikane data aven andar publikane publikacie thaj katalogurja (NED, SIMBAD, arXiv, Planck 2018); e haqa pe materialurja le trite rodimasqe si le lenge sikavne, thaj e MIT licenca na pelinel len. Te san sikavno e haqengo vaj jekh manuš vakerdo thaj kamas te paruvel vaj te len avri varesavo, ramo ko alexio@trom.tf; vakeras andar 7 dyesa.

Audito: 2026-10-10; raundo 2: 2026-10-11 (ladino o placeholder DOI andar e citacie, `connect-src 'self'`).
Raundo 3: 2026-10-11 (vakeripa „sar ando datumo le katalogosqo“, sursa vaś e rekordurja, e iOS gestura limitime ko canvas).

## Sursa kontrolime 11.10.2026
- O rekordo e dûrimasqo MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (komunikato le presaqo andar 28 januaro 2026), https://en.wikipedia.org/wiki/MoM-z14 thaj https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — na arakhlo buteder dûr spektroskopiko rekordo. E katalogosqe data ačhen kodoleqe andar o majo 2026 (EGS-z11-R0 ačhel bi korkoro sigurime).

## Baripe e katalogongo ande e serie (2.0.1)

- **Numerurja.** Hub: 112 ramome (kopia e 1D katalogosqi, jekhutni). 1D: 112. 2D: 112 (111 galaxije + o CMB orizonto; varesave teksturja phenen 111). 3D: 118 („buteder sar 115“ ande e zhanimata). E numerurja si aver, sar e katalogurja si alag, na vaś jekh bister ando numaribe.
- **Na si jekh.** O 3D si peskoro katalogo ande aver struktura (RA ande ore, avre anava thaj ramipa), vaś kodoleske lesqe anava si numa jekh kotor sar ande 1D/2D. O khetaneripe ande jekh jekhutno file na sasa kerdo: vaćkaj aplikacia si jekh bi rjetoski file bi jekhutno build, thaj o khetaneripe parudasas e data ande trin aplikacie bi drom te kontrolil pes kathe. Sikado e autoreqe.
- **1D ↔ 2D konfliktosi (xalado 2026-10-28; sursa thaj formule ande `docs/DISCREPANTE.md` e hubosqo).** E 8 dûrimata (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) akana nasen jekh konvencia ande ambe aplikacie: d = lb = lookback(z), ande Mly, pliko ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), le z sigurime le 2 sursendar sar minimum; o 2D lija e 1D vrednosti (330, 270, 4150, 4200, 4400, 10050, 180, 2330). O redshift e Andromedaqo (M31) si −0,001 ande ambe (M31 si blueshifted, −301 km/s). O lejbli „Perseus (BCG IC 310)“ gejlo „IC 310 (Perseus)“: o IC 310 na si e sa avrilal ćirdini galaxia le grupoyaqi (kodo si NGC 1275, jekh alag ramomasqo).

## JWST rekordurja palpale kontrolime (27.10.2026)

- **MoM-z14:** z = 14,44, ačhel e sa dûreder spektroskopikones sigurime galaxia (Naidu et al., arXiv:2505.11263; ankaldo ando Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), so si jekhe lesa. O katalogo rakhel e NIRSpec vrednost; e ALMA vrednost si ramome ando zhanimata.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): o štarto sar dûr, na rekordo. Na sasa thodo ando katalogo (lesqe koordinate na sasa kontrolime), numa vakerdo ando MoM-z14 notica.

## JWST notica ande 8 čhiba (2.1.0)

- O citacia notica vaś o JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)“) si akana terdžimo prekal o UI lavnari so si (`UI_DICT`) ande en/fr/it/es/pt/de/hu — jekh **mašinako terdžipe** e kotorqo „Record JWST“; o ALMA/arXiv kotor si bi čhibako. E klidurja so sas na paruvde.
- O 3D katalogo (118 ramome) ačhel alag; e 1D↔2D diferencie si ande e 1D/2D/hub repozitoriurja (`docs/DISCREPANTE.md`). Khetaneripe e katalogongo: na kerdo.

## Istoria / Lista e paruvipengiri

### 2.1.1 — 2026-10-28
- Numa README: o 1D ↔ 2D konfliktosi si xalado (dikh `docs/DISCREPANTE.md` e hubosqo); o 3D katalogo na paruvdilo.


### 2.1.0 — 2026-10-27
- JWST notica terdžime mašinaki.


### 2.0.0 — 2026-10-26
- Turi kerde e xasnaritorestar: ramo kameraqe puntuja notice, khel len palpale, eksporto/importo sar JSON file.

### 1.4.11 — 2026-10-23
- Bookmarkja: o xarano `localStorage` data (na lista, null/na-numerikane ramome) akana na phagen e aplikacia — na dikhen len; e versia so sikavdol ando footer/„Vaś“ thaj ande citacia si palpale e čačuni.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: sa e brauzeroskere klidurja (čhib, bookmarkja, alosaripe e performansaqo, lilo ashar, nežno startosqo) akana len o prefikso `universul-observabil-3d.`; e phurane (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) migrinen pes automatikones ko start, vaś kodoleske e bookmarkja thaj e setinga so si ačhen, vi palo importo e phurane .fff.json backupoqo. O fallback „kopiin o link“ na xasnarel o nativo brauzeroskoro prompt, numa jekh aksesibilo dialogo.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: thaipe-zone thaj minimalno baripe e tekstosqo; thaipe-zone/teksto rodime

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracie, arakhipe katar clickjacking.

### 1.4.6 — 2026-10-22
- Bi rjetoski čačes: o inline (data: URL) manifesto si anglo paluno ande jekh čačuno sw.js (cache-first e palpale kontrola ando fonto), jekh web manifest file thaj ikone; e aplikacia akana putrel pes bi rjeta pala e angluni vizita thaj šaj te instalil pes.
- Aksesibilitato: e pagina akana si egzakto jekh H1 (o rig e kapaqo); o than vaś o CSV importo thaj o zlizalo e skala-faktorosqo si le anava so sunen le ekranoskere citimata (8 čhiba); e zlizalura e vremesqe thaj e filtrosqo e dûrimasqo si le 24 px thaipe-zone.
- Mobili: o interfejsosko teksto si minimum 12 px thaj e butonurja e orientirurengere si le bare thaipe-zone.

- **1.4.5 — 2026-10-22:** o skurtimo „units“ ando sikavdo e čačune dûrimasqo e widgetosqo vaś e comoving grid akana ačhel e interfejsosqe čhibaqe.
- **1.4.4 — 2026-10-22:** sa e lejblja e butonengere ando ghidi anglo thaj e orientirurja e zlizalosqe e dûrimasqe („Reset camera“, „Fly to Andromeda“, „Towards the CMB“…) si akana terdžime ande sa e 8 čhiba.
- **1.4.3 — 2026-10-22:** o anav e paginaqo thaj e meta zhanimata ačhen e interfejsosqe čhibaqe; o hint „R reset“ si lokalizime ande romanes („resetare“).
- **1.4.2 — 2026-10-19:** 20 anava e objektongere ande 3D lejblja, ande panelo thaj ando rodipe terdžime; o dialogo vaś o paradokso 45,6 Gly terdžimo sa; o kontekstualno glosari akana kerel buti ande sa e čhiba (10 termenja × 7 čhiba, thodo palpale ko paruvipe e čhibaqo); rodo „💡 DID YOU KNOW“ so ačhilo ande romanes ande fr, thaj o aria-label e canvasosqo thaj o buton „‹ Back“.
- **1.4.1 — 2026-10-19:** o kompleto ghidi (11 tabi), le 30 turi, le faktura „Džanes?“, o ankaldipe thaj e zhanimata e galaxijenqe/orizonturenqe terdžime ande en, fr, it, es, pt, de, hu; o ghidi/turi sikavdol palpale kana paruvel pes e čhib.
- 1.3.0 — 2026-10-14: Backup thaj lejbliripe e datongo (fff-kit).
- **1.2.4 — 12 oktomvri 2026:** e versia thaj o datumo e palune nevipesqo sikavdon ando aplikacia (dialogo e ghidosqo).
- **1.2.3 — 11 oktomvri 2026:** o tasto `/` (vaj Ctrl/Cmd+K) ushtavel sigo o fokuso ando than e rodipesqo, vaś kodoleske o ramipe na xasol, vi te o 3D rendering si kuć; ko ćhine ekranurja (≤700 px) o ghidi vaś mehmani na putrel pes buteder korkoro upre e scena, numa o buton „?“ pulsil dži kana thabel les varekon; 0 phagimata, axe 0 violacie ko 1280×800 thaj 360×740.
- **1.2.2 — 11 oktomvri 2026:** CSP e `sha256` hashosa vaś e štar inline skripturja (bi `'unsafe-inline'` thaj bi `blob:` ando `script-src`); jekh link „Aksesibilo teksto katalogo (bi JavaScript)“ ko `catalog.html`, o angluno fokusibilo elementi ando pagina (dikhlo kana si fokuso, RO/EN) thaj ando `noscript` mesaži, sar tekstoski alternativa e WebGL scenaqe vaś e ekranoskere citimata thaj e klaviatura; versia 1.2.2 (aplikacia, `catalog.html`, BibTeX citacia).
- **1.2.1 — 11 oktomvri 2026:** ↑/↓/Enter/Esc akana kerenpes buti ando than e rodipesqo (anglal o globalno handleri na dikhlas e events andar INPUT); e 3D lejblja so ačhen jekh upral aver garavdon pes automatikones pala prioriteto (angla e orizonturja, pala adava e galaxije pala dûrimos) vaś te na ćhivel pes jekh ando aver; o turi vaś mehmani si markirime sar dikhlo ko angluno putripe, vaś kodoleske na putrel pes buteder ko vaćkaj ladimo, te sas phanddo e ✕/Esc.
- Aksesibilitato/ćhidipe: `main` / `complementary` orientirurja (axe-core: 0 violacie ko 1280×800 thaj 360×740), `catalog.html`: e tabelurja skrolinen horizontales ko ćhine ekranurja (bi overflow e paginaqo ko 360 px); inline `onclick` handleri ladino (o buton „Export CSV“ ando citacienqo tabelo), build datumo 2026-10-11 ando aplikacia, `catalog.html` thaj ando metas, e versiaqo numero nevikerdo vaćkaj.
