# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultimo renovatum:** 2026-11-22

**Status:** stabilis · **Offline:** omnino sine rete

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**In vivo / demonstratio:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — screenshot](screenshot.en.png)

Tabula interactiva tridimensionalis universi observabilis, in uno tantum fasciculo HTML (WebGL / three.js): plus quam 115 galaxiae (118 in catalogo statico), 12 horizontes cosmici, index temporis, itinera ducta, quaestio, mensura distantiarum, quaestionarium, exportatio glTF/CSV et BibTeX. Interfacies in 8 linguis.

**Linguae:** index completus (11 tabulae), 30 itinera ducta (circiter 200 gradus), 17 res „Num sciebas?“, introductio, descriptiones 118 galaxiarum et 13 horizontum/BAO, nomina multorum obiectorum, dialogus paradoxi 45,6 Gly et glossarium contextuale (10 termini) in 8 linguis praesto sunt. Relicta ut sunt: nomina propria (e.g. M81 Bode, Maffei), titulus bilinguis „Limbă / Language“, contentum generatum et importationes CSV. Translationes automaticae sunt; recognitio a locutore nativo commendatur (praesertim HU/PT/DE). Fons Romanicus aliquas sententias disputabiles continet, fideliter translatas sine mutationibus substantiae.

- `index.html` — applicatio interactiva tridimensionalis;
- `catalog.html` — versio catalogi statica, sine JavaScript (aditus et SEO). Versio Anglica: [`catalog.en.html`](catalog.en.html).

## De datis
Positiones, distantiae et massae sunt valores **approximati et simplificati**, intra ΛCDM (Planck 2018) computati et ex catalogis publicis collecti (NED, SIMBAD, programmata JWST CEERS/JADES/UNCOVER). Scala est logarithmica et ad illustrationem/educationem destinata; catalogos originales non substituit. Sententiae „caducae“ (e.g. „galaxia remotissima nota“, MoM-z14, z=14,44; catalogus „renovatus mense Maio 2026“) obsolescere possunt. Valores cosmologici (inclusa constante Hubbleana) incertitudines et tensiones apertas habent. Index exactus fontium pro singulis galaxiis in applicatione non continetur.

### Sententiae de „recordis“ et dies
Sententiae generis „galaxia remotissima“ formulantur **ad diem catalogi (Maius 2026)** et observationibus posterioribus superari possunt. Iterum examinatum die 11.10.2026: in fontibus publicis consultatis (STScI/NASA, Wikipedia, diaria) MoM-z14 manet galaxia remotissima spectroscopice confirmata; nullum novum recordum repertum est. Fontes: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (praeprintum Maio 2025, editum in Open Journal of Astrophysics, Ianuario 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (inscriptio mensis Martii 2026, ab auctore non independenter verificata; status spectroscopicus hic non confirmatus est). Tituli „NEW“/„RECORD“ in nominibus diebus expressis substituti sunt („added Mar. 2026“, „record (May 2026)“). Fontes pro singulis galaxiis non integre enumerantur; bibliographia perficitur.

## Usus
Aperi `index.html` in navigatro cum WebGL. Clavis `R` cameram restituit, `/` quaerit, `?` indicem et iter aperit.

### Itinera mea (2.0.0)
In loculo, sectio „🧭 My tours“: preme „Record a new tour“, move cameram, si vis adnotationem scribe et preme „＋ Add point“; itera, deinde „✔ Save tour“. Iter in eodem pinaco quo itinera ducta agitur (prius/sequens, pausa), in navigatro servatur (`universul-observabil-3d.tours`, usque ad 20 itinera × 60 puncta) et ut fasciculus `.json` communicatur (⬇ export / „Import a tour“). Fasciculus tantum positionem camerae, durationem et adnotationes tuas continet; in importatione totum contentum validatur, circumscribitur et stricte ut textus tractatur (sine HTML). Nihil per rete mittitur. **Non effectum:** exportatio WebXR (nulla via tuta, sine rete et probabilis ei in hac applicatione est).

## Data et secretum
Auditione verificatum: nullae petitiones retis in onere. Typi litterarum includuntur; lingua electa et signa libri in `localStorage` servantur. Nexus ad arXiv/loca externa tantum click aperiuntur. Est codex (inactivus, index `MIRROR_URLS` vacuus est) ad versiones inter specula comparandas, qui `fetch` faceret tantum si configuraretur. CSP in `index.html` nunc `connect-src` ad `'self'` limitat (cum index `MIRROR_URLS` vacuus sit, codex speculorum petitiones externas facere non potest; si configuras, `connect-src` hospitibus speculorum auge). Scripta inline tantum per hash `sha256` in `script-src` permittuntur: **post quamlibet scripti mutationem hash recompta** in meta CSP, aliter scriptum mutatum non exsequitur.

## Limitationes
- In iOS, gestus pressionis duorum digitorum **in canvas** incepti camerae 3D reservantur; in pinacibus et textibus zoom nativum systematis praesto manet (circuitus 3).
- Citationes BibTeX applicationis (botto „Cite this application“ et `catalog.html`) campum DOI non habent: applicatio nondum DOI Zenodo habet; campus falsus remotus est (circuitus 2).

## Licentia
MIT, secundum caput fasciculorum; vide `LICENSE`. Pagina etiam mentiones ASFAN-România gerit.

## Iura et attributio
Applicatio et codex auctoris sunt (licentia MIT, vide `LICENSE`). Data astronomica ex publicationibus et catalogis publicis veniunt (NED, SIMBAD, arXiv, Planck 2018); iura in materias tertiorum ad possessores pertinent, et licentia MIT ea non tegit. Si es possessor iurium aut persona commemorata et vis aliquid corrigi aut removeri, scribe ad alexio@trom.tf; intra 7 dies respondemus.

Auditio: 2026-10-10; circuitus 2: 2026-10-11 (DOI locum tenens ex citationibus remotus, `connect-src 'self'`).
Circuitus 3: 2026-10-11 (formulationes „ad diem catalogi“, fontes pro recordis, gestus iOS ad canvas limitati).

## Fontes verificati die 11.10.2026
- Recordum distantiae MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (nuntius diei 28 Ianuarii 2026), https://en.wikipedia.org/wiki/MoM-z14 et https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — nullum recordum spectroscopicum remotius repertum est. Data catalogi manent ea mensis Maii 2026 (EGS-z11-R0 manet independenter non verificatum).

## Magnitudines catalogorum per seriem (2.0.1)

- **Numeri.** Hub: 112 inscriptiones (exemplum catalogi 1D, idem). 1D: 112. 2D: 112 (111 galaxiae + horizon CMB; quidam textus 111 dicunt). 3D: 118 („plus quam 115“ in descriptionibus). Numeri differunt quia catalogi separati sunt, non propter errorem numerationis.
- **Non unificati.** 3D catalogum proprium in structura diversa habet (RA in horis, alia nomina et orthographiae), itaque nomina eius cum 1D/2D tantum partim congruunt. Fusio in unum fasciculum communem facta non est: quaeque applicatio est unus fasciculus sine rete, sine gradu aedificationis communi, et fusio data in tribus applicationibus mutaret sine facultate hic validandi. Auctori signatum.
- **Discrepantia 1D ↔ 2D (soluta die 2026-10-28; fontes et formulae in `docs/DISCREPANTE.md` hubis).** Octo distantiae (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) nunc unam conventionem in utraque applicatione sequuntur: d = lb = lookback(z), in Mly, ΛCDM planum Planck 2018 (H₀ = 67,4, Ωm = 0,315), cum z a saltem 2 fontibus confirmato; 2D valores 1D recepit (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Rubrum deviatio Andromedae (M31) est −0,001 in utraque (M31 ad caeruleum deviat, −301 km/s). Titulus „Perseus (BCG IC 310)“ factus est „IC 310 (Perseus)“: IC 310 non est galaxia clarissima acervi (ea est NGC 1275, inscriptio separata).

## Recorda JWST iterum verificata (27.10.2026)

- **MoM-z14:** z = 14,44, adhuc galaxia remotissima spectroscopice confirmata (Naidu et al., arXiv:2505.11263; edita in Open Journal of Astrophysics, Ian. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), cum eo congruens. Catalogus valorem NIRSpec retinet; valor ALMA in descriptione notatur.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, Ian. 2026): quarta distantia, non recordum. In catalogum non addita (coordinatae eius non verificatae sunt), tantum in nota de MoM-z14 commemorata.

## Nota de JWST in 8 linguis (2.1.0)

- Nota citationis pro JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)“) nunc per lexicon UI exstans (`UI_DICT`) in en/fr/it/es/pt/de/hu vertitur — **translatio automatica** partis „Record JWST“; pars ALMA/arXiv linguae neutra est. Claves exstantes non mutatae sunt.
- Catalogus 3D (118 inscriptiones) separatus manet; discrepantiae 1D↔2D in repositoriis 1D/2D/hub sunt (`docs/DISCREPANTE.md`). Fusio catalogorum: non facta.

## Historia / Changelog

### 2.1.1 — 2026-10-28
- README tantum: discrepantia 1D ↔ 2D soluta est (vide `docs/DISCREPANTE.md` hubis); catalogus 3D immutatus est.


### 2.1.0 — 2026-10-27
- Nota de JWST automatice translata.


### 2.0.0 — 2026-10-26
- Itinera ab usore facta: puncta camerae cum adnotationibus recordare, ea agere, ut fasciculum JSON exportare/importare.

### 1.4.11 — 2026-10-23
- Signa libri: data `localStorage` corrupta (non index, inscriptiones null/non numericae) applicationem non iam frangunt — ignorantur; versio in pede/„About“ et in citatione iterum vera est.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: omnes claves navigatri (lingua, signa libri, electio performantiae, onboarding, initium lene) nunc praefixum `universul-observabil-3d.` gerunt; veteres (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) in initio automatice migrantur, itaque signa libri et optiones exstantia servantur, etiam post importationem veteris exempli subsidiarii .fff.json. Subsidium „copy link“ prompt nativo navigatri non iam utitur, sed dialogo accessibili.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: scopi tactus et magnitudo textus minima; scopi tactus/textus correcti

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.

### 1.4.6 — 2026-10-22
- Vere sine rete: manifestum inline (data: URL) per sw.js verum substitutum est (cache-first cum revalidatione in tergo), fasciculum manifesti web et icones; applicatio nunc sine rete post primam visitationem aperitur et institui potest.
- Aditus: pagina nunc exacte unum H1 habet (barra tituli); campus importationis CSV et index factoris scalae nomina habent a lectoribus scaenae enuntiata (8 linguae); indices temporis et filtri distantiae scopos tactus 24 px habent.
- Mobile: textus interfaciei saltem 12 px est et botti signorum scopos tactus maiores sunt.

- **1.4.5 — 2026-10-22:** abbreviatio „units“ in indicatione distantiae propriae instrumenti retis comobilis nunc linguam interfaciei sequitur.
- **1.4.4 — 2026-10-22:** omnes tituli bottorum in indice introductorio et signa indicis distantiae („Reset camera“, „Fly to Andromeda“, „Towards the CMB“…) nunc in omnibus 8 linguis translati sunt.
- **1.4.3 — 2026-10-22:** titulus paginae et meta-descriptiones linguam interfaciei sequuntur; monitio „R reset“ in Romanica localizata est („resetare“).
- **1.4.2 — 2026-10-19:** 20 nomina obiectorum in titulis 3D, in pinaci et in quaestione translata; dialogus paradoxi 45,6 Gly plene translatus; glossarium contextuale nunc in omnibus linguis operatur (10 termini × 7 linguae, iterum applicatum in mutatione linguae); correctum „💡 DID YOU KNOW“ Romanice relictum in fr, item aria-label canvas et bottum „‹ Back“.
- **1.4.1 — 2026-10-19:** index completus (11 tabulae), 30 itinera, res „Num sciebas?“, onboarding et descriptiones galaxiarum/horizontum in en, fr, it, es, pt, de, hu translata; index/iter iterum monstratur in mutatione linguae.
- 1.3.0 — 2026-10-14: Exemplar subsidiarium et notatio datorum (fff-kit).
- **1.2.4 — 12 Octobris 2026:** versio et dies ultimae renovationis in applicatione monstrantur (dialogus Guide).
- **1.2.3 — 11 Octobris 2026:** clavis `/` (aut Ctrl/Cmd+K) focum statim ad campum quaestionis transfert, itaque scriptio non iam perit etiam cum reddere 3D tardum est; in ecranis angustis (≤700 px) index salutationis non iam sponte super scaenam aperitur, sed bottum „?“ pulsat donec tangatur; 0 errores, axe 0 violationes in 1280×800 et 360×740.
- **1.2.2 — 11 Octobris 2026:** CSP cum hash `sha256` pro quattuor scriptis inline (sine `'unsafe-inline'` et sine `blob:` in `script-src`); nexus „Accessible text catalog (no JavaScript)“ ad `catalog.html`, primum elementum focabile in pagina (visibile in foco, RO/EN) et in nuntio `noscript`, ut alternativa textualis scaenae WebGL pro lectoribus ecrani et claviatura; versio 1.2.2 (applicatio, `catalog.html`, citatio BibTeX).
- **1.2.1 — 11 Octobris 2026:** ↑/↓/Enter/Esc nunc in campo quaestionis operantur (antea tractator globalis eventus ab INPUT ignorabat); tituli 3D se superponentes sponte secundum prioritatem celantur (horizontes, deinde galaxiae secundum distantiam) loco miscendi; iter salutationis in prima apertione ut visum notatur, itaque non iam in quolibet onere reaperitur si per ✕/Esc clausum est.
- Aditus/purgatio: landmarks `main` / `complementary` (axe-core: 0 violationes in 1280×800 et 360×740), `catalog.html`: tabulae horizontaliter volvuntur in ecranis angustis (nullum paginae redundantia in 360 px); tractator inline `onclick` remotus (bottum „Export CSV“ in tabula citationum), dies aedificationis 2026-10-11 in applicatione, `catalog.html` et metis, numerus versionis ubique renovatus.
