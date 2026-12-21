# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Offline:** plotësisht offline

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Drejtpërdrejt / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — screenshot](screenshot.en.png)

Një hartë interaktive 3D e universit të vëzhgueshëm, në një skedar të vetëm HTML (WebGL / three.js): mbi 115 galaktika (118 në katalogun statik), 12 horizonte kozmike, një rrëshqitës kohe, ture të udhëhequra, kërkim, matje distancash, një kuiz, eksport glTF/CSV dhe BibTeX. Ndërfaqe në 8 gjuhë.

**Gjuhët:** udhëzuesi i plotë (11 skeda), 30 turet e udhëhequra (rreth 200 hapa), 17 faktet „A e dinit?“, hyrja hap pas hapi, përshkrimet e 118 galaktikave dhe të 13 horizonteve/BAO, emrat e dhjetëra objekteve, dialogu i paradoksit 45,6 Gly dhe fjalori kontekstual (10 terma) janë të disponueshme në 8 gjuhë. Të lëna siç janë: emrat e përveçëm (p.sh. M81 Bode, Maffei), etiketa dygjuhëshe „Limbă / Language“, përmbajtja e gjeneruar dhe importet CSV. Përkthimet janë automatike; rekomandohet një rishikim nga folës amtare (veçanërisht HU/PT/DE). Burimi rumun përmban disa pohime të diskutueshme, të përkthyera me besnikëri pa ndryshime thelbësore.

- `index.html` — aplikacioni interaktiv 3D;
- `catalog.html` — një version statik i katalogut pa JavaScript (aksesueshmëri dhe SEO). Versioni anglisht: [`catalog.en.html`](catalog.en.html).

## Rreth të dhënave
Pozicionet, distancat dhe masat janë vlera **të përafërta dhe të thjeshtuara**, të llogaritura në kuadër të ΛCDM (Planck 2018) dhe të përmbledhura nga katalogë publikë (NED, SIMBAD, programet e JWST CEERS/JADES/UNCOVER). Shkalla është logaritmike dhe synon ilustrimin/edukimin; nuk zëvendëson katalogët origjinalë. Pohimet „të prishshme“ (p.sh. „galaktika më e largët e njohur“, MoM-z14, z=14,44; katalogu „përditësuar në maj 2026“) mund të vjetrohen. Vlerat kozmologjike (përfshirë konstanten e Hubble-it) kanë pasiguri dhe tensione të hapura. Lista e saktë e burimeve për çdo galaktikë nuk përfshihet në aplikacion.

### Pohimet „rekord“ dhe datat
Pohimet e llojit „galaktika më e largët“ janë formuluar **sipas datës së katalogut (maj 2026)** dhe mund të tejkalohen nga vëzhgime të mëvonshme. Rikontrolluar më 11.10.2026: në burimet publike të konsultuara (STScI/NASA, Wikipedia, shtypi) MoM-z14 mbetet galaktika më e largët e konfirmuar spektroskopikisht; nuk u gjet asnjë rekord i ri. Burimet: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (preprint maj 2025, botuar në Open Journal of Astrophysics, janar 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (regjistrim i marsit 2026, i paverifikuar në mënyrë të pavarur nga autori; statusi spektroskopik nuk u konfirmua këtu). Etiketat „NEW“/„RECORD“ në emra u zëvendësuan me data të qarta („added Mar. 2026“, „record (May 2026)“). Burimet për secilën galaktikë nuk janë listuar plotësisht; bibliografia po plotësohet.

## Përdorimi
Hapeni `index.html` në një shfletues me WebGL. Tasti `R` rivendos kamerën, `/` kërkon, `?` hap udhëzuesin dhe turin.

### Turet e mia (2.0.0)
Në sirtar, seksioni „🧭 My tours“: shtypni „Record a new tour“, lëvizni kamerën, opsionalisht shkruani një shënim dhe shtypni „＋ Add point“; përsëritni, pastaj „✔ Save tour“. Turi luhet në të njëjtin panel me turet e udhëhequra (para/pas, pauzë), ruhet në shfletues (`universul-observabil-3d.tours`, deri në 20 ture × 60 pika) dhe ndahet si skedar `.json` (⬇ export / „Import a tour“). Skedari përmban vetëm pozicionin e kamerës, kohëzgjatjen dhe shënimet tuaja; gjatë importit i gjithë përmbajtja validohet, kufizohet dhe trajtohet rreptësisht si tekst (pa HTML). Asgjë nuk dërgohet nëpër rrjet. **Nuk është realizuar:** eksporti WebXR (nuk ka për të një rrugë të sigurt, offline dhe të testueshme në këtë aplikacion).

## Të dhënat dhe privatësia
Verifikuar me auditim: asnjë kërkesë rrjeti gjatë ngarkimit. Shkronjat janë të përfshira; gjuha e zgjedhur dhe faqeshënuesit ruhen në `localStorage`. Lidhjet drejt arXiv/faqeve të jashtme hapen vetëm me klikim. Ekziston kod (i çaktivizuar, lista `MIRROR_URLS` është bosh) për krahasimin e versioneve mes pasqyrave, i cili do të bënte një `fetch` vetëm nëse konfigurohet. CSP në `index.html` tani e kufizon `connect-src` në `'self'` (meqë lista `MIRROR_URLS` është bosh, kodi i pasqyrave nuk mund të bëjë kërkesa të jashtme; nëse e konfiguroni, zgjeroni `connect-src` me hostet e pasqyrave). Skriptet inline lejohen vetëm përmes një hashi `sha256` në `script-src`: **pas çdo ndryshimi të një skripti, rillogaritni hashet** në meta-n CSP, përndryshe skripti i ndryshuar nuk ekzekutohet.

## Kufizimet
- Në iOS, gjestet e kapjes me dy gishta të nisura **mbi canvas** janë të rezervuara për kamerën 3D; mbi panele dhe tekste mbetet i disponueshëm zmadhimi vendas i sistemit (raundi 3).
- Citimet BibTeX të aplikacionit (butoni „Cite this application“ dhe `catalog.html`) nuk kanë fushë DOI: aplikacioni nuk ka ende DOI Zenodo; fusha e rreme u hoq (raundi 2).

## Licenca
MIT, sipas kokës së skedarëve; shihni `LICENSE`. Faqja mban gjithashtu përmendje të ASFAN-România.

## Të drejtat dhe atribuimi
Aplikacioni dhe kodi i përkasin autorit (licenca MIT, shihni `LICENSE`). Të dhënat astronomike vijnë nga botime dhe katalogë publikë (NED, SIMBAD, arXiv, Planck 2018); të drejtat mbi materialet e palëve të treta i përkasin mbajtësve të tyre, dhe licenca MIT nuk i mbulon ato. Nëse jeni mbajtës i të drejtave ose person i përmendur dhe dëshironi që diçka të korrigjohet ose të hiqet, shkruani te alexio@trom.tf; përgjigjemi brenda 7 ditëve.

Audit: 2026-10-10; raundi 2: 2026-10-11 (u hoq DOI-ja placeholder nga citimet, `connect-src 'self'`).
Raundi 3: 2026-10-11 (formulime „sipas datës së katalogut“, burime për rekordet, gjestet iOS të kufizuara në canvas).

## Burimet e verifikuara më 11.10.2026
- Rekordi i distancës MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (komunikatë për shtyp e 28 janarit 2026), https://en.wikipedia.org/wiki/MoM-z14 dhe https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — nuk u gjet asnjë rekord spektroskopik më i largët. Të dhënat e katalogut mbeten ato të majit 2026 (EGS-z11-R0 mbetet i paverifikuar në mënyrë të pavarur).

## Madhësitë e katalogëve në seri (2.0.1)

- **Numrat.** Hub: 112 regjistrime (kopje e katalogut 1D, identike). 1D: 112. 2D: 112 (111 galaktika + horizonti CMB; disa tekste thonë 111). 3D: 118 („mbi 115“ në përshkrime). Numrat ndryshojnë sepse katalogët janë të ndarë, jo për shkak të një gabimi numërimi.
- **Të painfikuar.** 3D ka katalogun e vet në një strukturë tjetër (RA në orë, emra dhe shkrime të tjera), prandaj emrat e tij përputhen vetëm pjesërisht me 1D/2D. Bashkimi në një skedar të përbashkët nuk u bë: çdo aplikacion është një skedar i vetëm offline pa hap ndërtimi të përbashkët, dhe bashkimi do të ndryshonte të dhëna në tri aplikacione pa mundësi validimi këtu. Sinjalizuar për autorin.
- **Konflikti 1D ↔ 2D (zgjidhur më 2026-10-28; burimet dhe formulat te `docs/DISCREPANTE.md` i hub-it).** 8 distancat (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) tani ndjekin një konventë të vetme në të dy aplikacionet: d = lb = lookback(z), në Mly, ΛCDM i rrafshët Planck 2018 (H₀ = 67,4, Ωm = 0,315), me z të konfirmuar nga të paktën 2 burime; 2D miratoi vlerat e 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Zhvendosja drejt të kuqes e Andromedës (M31) është −0,001 në të dyja (M31 është e zhvendosur drejt të kaltrës, −301 km/s). Etiketa „Perseus (BCG IC 310)“ u bë „IC 310 (Perseus)“: IC 310 nuk është galaktika më e ndritshme e grumbullit (ajo është NGC 1275, një regjistrim më vete).

## Rekordet e JWST të rikontrolluara (27.10.2026)

- **MoM-z14:** z = 14,44, ende galaktika më e largët e konfirmuar spektroskopikisht (Naidu et al., arXiv:2505.11263; botuar në Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), në përputhje me të. Katalogu mban vlerën NIRSpec; vlera ALMA shënohet në përshkrim.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): e katërta për nga largësia, jo rekord. Nuk u shtua në katalog (koordinatat e saj nuk u verifikuan), vetëm përmendet në shënimin e MoM-z14.

## Shënimi mbi JWST në 8 gjuhë (2.1.0)

- Shënimi i citimit për JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)“) tani përkthehet përmes fjalorit ekzistues të UI-t (`UI_DICT`) në en/fr/it/es/pt/de/hu — një **përkthim automatik** i pjesës „Record JWST“; pjesa ALMA/arXiv është neutrale ndaj gjuhës. Çelësat ekzistues nuk u ndryshuan.
- Katalogu 3D (118 regjistrime) mbetet i ndarë; mospërputhjet 1D↔2D janë në depot 1D/2D/hub (`docs/DISCREPANTE.md`). Bashkimi i katalogëve: nuk u bë.

## Historiku / Changelog

### 2.1.1 — 2026-10-28
- Vetëm README: konflikti 1D ↔ 2D është zgjidhur (shihni `docs/DISCREPANTE.md` të hub-it); katalogu 3D është i pandryshuar.


### 2.1.0 — 2026-10-27
- Shënimi mbi JWST u përkthye automatikisht.


### 2.0.0 — 2026-10-26
- Ture të bëra nga përdoruesi: regjistrim pikash të kamerës me shënime, luajtja e tyre, eksport/import si skedar JSON.

### 1.4.11 — 2026-10-23
- Faqeshënuesit: të dhënat e korruptuara në `localStorage` (jo listë, regjistrime null/jo numerike) nuk e prishin më aplikacionin — injorohen; versioni i shfaqur në fund/„About“ dhe në citim është sërish ai i vërtetë.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: të gjithë çelësat e shfletuesit (gjuha, faqeshënuesit, zgjedhja e performancës, onboarding-u, nisja e butë) tani mbajnë parashtesën `universul-observabil-3d.`; të vjetrit (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) migrohen automatikisht gjatë nisjes, kështu faqeshënuesit dhe cilësimet ekzistuese ruhen, edhe pas importimit të një kopjeje të vjetër rezervë .fff.json. Zgjidhja rezervë „copy link“ nuk përdor më prompt-in vendas të shfletuesit, por një dialog të aksesueshëm.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes/teksti u rregulluan

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking.

### 1.4.6 — 2026-10-22
- Offline vërtet: manifesti inline (data: URL) u zëvendësua me një sw.js të vërtetë (cache-first me rivalidim në sfond), një skedar manifesti web dhe ikona; aplikacioni tani hapet pa rrjet pas vizitës së parë dhe mund të instalohet.
- Aksesueshmëria: faqja tani ka saktësisht një H1 (shiriti i titullit); fusha e importit CSV dhe rrëshqitësi i faktorit të shkallës kanë emra që lexohen nga lexuesit e ekranit (8 gjuhë); rrëshqitësit e kohës dhe të filtrit të distancës kanë objektiva prekjeje 24 px.
- Mobile: teksti i ndërfaqes është të paktën 12 px dhe butonat e pikave referuese janë objektiva prekjeje më të mëdhenj.

- **1.4.5 — 2026-10-22:** shkurtesa „units“ në shfaqjen e distancës së vetë të miniaplikacionit të rrjetës bashkëlëvizëse tani ndjek gjuhën e ndërfaqes.
- **1.4.4 — 2026-10-22:** të gjitha etiketat e butonave në udhëzuesin hyrës dhe pikat referuese të rrëshqitësit të distancës („Reset camera“, „Fly to Andromeda“, „Towards the CMB“…) tani janë përkthyer në të 8 gjuhët.
- **1.4.3 — 2026-10-22:** titulli i faqes dhe meta-përshkrimet ndjekin gjuhën e ndërfaqes; sugjerimi „R reset“ është lokalizuar në rumanisht („resetare“).
- **1.4.2 — 2026-10-19:** 20 emra objektesh në etiketat 3D, në panel dhe në kërkim u përkthyen; dialogu i paradoksit 45,6 Gly u përkthye plotësisht; fjalori kontekstual tani funksionon në të gjitha gjuhët (10 terma × 7 gjuhë, aplikohet sërish kur ndryshon gjuha); u rregullua „💡 DID YOU KNOW“ i lënë në rumanisht në fr, si dhe aria-label i canvas-it dhe butoni „‹ Back“.
- **1.4.1 — 2026-10-19:** udhëzuesi i plotë (11 skeda), 30 turet, faktet „A e dinit?“, onboarding-u dhe përshkrimet e galaktikave/horizonteve u përkthyen në en, fr, it, es, pt, de, hu; udhëzuesi/turi shfaqet sërish kur ndryshon gjuha.
- 1.3.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).
- **1.2.4 — 12 tetor 2026:** versioni dhe data e përditësimit të fundit shfaqen në aplikacion (dialogu Guide).
- **1.2.3 — 11 tetor 2026:** tasti `/` (ose Ctrl/Cmd+K) e çon menjëherë fokusin te fusha e kërkimit, kështu shtypja nuk humbet më edhe kur renderimi 3D është i ngadaltë; në ekrane të ngushta (≤700 px) udhëzuesi i mirëseardhjes nuk hapet më automatikisht mbi skenë, por butoni „?“ pulson derisa ta prekni; 0 gabime, axe 0 shkelje në 1280×800 dhe 360×740.
- **1.2.2 — 11 tetor 2026:** CSP me hash `sha256` për katër skriptet inline (pa `'unsafe-inline'` dhe pa `blob:` në `script-src`); një lidhje „Accessible text catalog (no JavaScript)“ drejt `catalog.html`, elementi i parë i fokusueshëm në faqe (i dukshëm kur merr fokus, RO/EN) dhe në mesazhin `noscript`, si alternativë tekstuale ndaj skenës WebGL për lexuesit e ekranit dhe tastierën; versioni 1.2.2 (aplikacioni, `catalog.html`, citimi BibTeX).
- **1.2.1 — 11 tetor 2026:** ↑/↓/Enter/Esc tani funksionojnë në fushën e kërkimit (më parë trajtuesi global injoronte ngjarjet nga INPUT); etiketat 3D që mbivendosen fshihen automatikisht sipas përparësisë (horizontet, pastaj galaktikat sipas distancës) në vend që të përzihen; turi i mirëseardhjes shënohet si i parë në hapjen e parë, kështu nuk rihapet më në çdo ngarkim nëse u mbyll me ✕/Esc.
- Aksesueshmëria/pastrimi: landmark-et `main` / `complementary` (axe-core: 0 shkelje në 1280×800 dhe 360×740), `catalog.html`: tabelat rrëshqasin horizontalisht në ekrane të ngushta (pa tejmbushje faqeje në 360 px); trajtuesi inline `onclick` u hoq (butoni „Export CSV“ në tabelën e citimeve), data e ndërtimit 2026-10-11 në aplikacion, `catalog.html` dhe meta, numri i versionit u përditësua kudo.
