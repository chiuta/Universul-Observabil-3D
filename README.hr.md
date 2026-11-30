# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilno · **Izvan mreže:** potpuno izvan mreže

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Uživo / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — snimka zaslona](screenshot.en.png)

Interaktivna 3D karta promatranog svemira u jednoj HTML datoteci (WebGL / three.js): više od 115 galaksija (118 u statičkom katalogu), 12 kozmičkih horizonata, klizač vremena, vođene ture, pretraživanje, mjerenje udaljenosti, kviz, izvoz u glTF/CSV i BibTeX. Sučelje na 8 jezika.

**Jezici:** cjeloviti vodič (11 kartica), 30 vođenih tura (oko 200 koraka), 17 činjenica „Jeste li znali?”, uvodno uputstvo, opisi 118 galaksija i 13 horizonata/BAO, nazivi desetaka objekata, dijalog o paradoksu od 45,6 Gly i kontekstualni pojmovnik (10 pojmova) dostupni su na 8 jezika. Ostaje nepromijenjeno: vlastita imena (npr. M81 Bode, Maffei), dvojezična oznaka „Limbă / Language”, generirani sadržaj i CSV uvozi. Prijevodi su automatski; preporučuje se pregled izvornog govornika (osobito HU/PT/DE). Rumunjski izvornik sadrži nekoliko spornih tvrdnji, vjerno prevedenih bez promjena u sadržaju.

- `index.html` — interaktivna 3D aplikacija;
- `catalog.html` — statička inačica kataloga bez JavaScripta (pristupačnost i SEO). Engleska inačica: [`catalog.en.html`](catalog.en.html).

## O podacima
Položaji, udaljenosti i mase **približne su i pojednostavljene** vrijednosti, izračunate u okviru ΛCDM-a (Planck 2018) i sastavljene iz javnih kataloga (NED, SIMBAD, programi JWST CEERS/JADES/UNCOVER). Ljestvica je logaritamska i namijenjena je ilustraciji/obrazovanju; ne zamjenjuje izvorne kataloge. „Prolazne” tvrdnje (npr. „najudaljenija poznata galaksija”, MoM-z14, z=14,44; katalog „ažuriran u svibnju 2026.”) mogu zastarjeti. Kozmološke vrijednosti (uključujući Hubbleovu konstantu) imaju nesigurnosti i otvorene napetosti. Točan popis izvora po galaksiji nije uključen u aplikaciju.

### Tvrdnje o „rekordima” i datumi
Tvrdnje tipa „najudaljenija galaksija” formulirane su **na datum kataloga (svibanj 2026.)** i mogu biti nadmašene kasnijim opažanjima. Ponovno provjereno 11.10.2026.: u konzultiranim javnim izvorima (STScI/NASA, Wikipedia, tisak) MoM-z14 ostaje najudaljenija spektroskopski potvrđena galaksija; novi rekord nije pronađen. Izvori: MoM-z14 (z_spec = 14,44) — Naidu i sur., arXiv:2505.11263 (preprint svibanj 2025., objavljeno u Open Journal of Astrophysics, siječanj 2026.); JADES-GS-z14-0 — Carniani i sur. 2024., Nature; EGS-z11-R0 — arXiv:2603.15841 (unos iz ožujka 2026., autor ga nije neovisno provjerio; spektroskopski status ovdje nije potvrđen). Oznake „NEW”/„RECORD” u nazivima zamijenjene su izričitim datumima („dodano ožu. 2026.”, „rekord (svi. 2026.)”). Izvori po galaksiji nisu navedeni u cijelosti; bibliografija se dovršava.

## Upotreba
Otvorite `index.html` u pregledniku s podrškom za WebGL. Tipka `R` vraća kameru na početak, `/` pretražuje, `?` otvara vodič i turu.

### Moje ture (2.0.0)
U ladici, odjeljak „🧭 Moje ture”: pritisnite „Snimi novu turu”, pomaknite kameru, po želji upišite bilješku i pritisnite „＋ Dodaj točku”; ponovite, zatim „✔ Spremi turu”. Tura se reproducira u istoj ploči kao vođene ture (prethodno/sljedeće, pauza), pohranjuje se u pregledniku (`universul-observabil-3d.tours`, do 20 tura × 60 točaka) i dijeli se kao `.json` datoteka (⬇ izvoz / „Uvezi turu”). Datoteka sadrži samo položaj kamere, trajanje i vaše bilješke; pri uvozu se sav sadržaj provjerava, ograničava i tretira isključivo kao tekst (bez HTML-a). Ništa se ne šalje preko mreže. **Nije implementirano:** WebXR izvoz (za njega u ovoj aplikaciji ne postoji siguran, izvanmrežni i provjerljiv put).

## Podaci i privatnost
Provjereno revizijom: nema mrežnih zahtjeva pri učitavanju. Fontovi su uključeni; odabrani jezik i oznake pohranjuju se u `localStorage`. Poveznice na arXiv/vanjske stranice otvaraju se tek na klik. Postoji kôd (onemogućen, popis `MIRROR_URLS` je prazan) za usporedbu inačica među zrcalima, koji bi izvršio `fetch` samo ako se konfigurira. CSP u `index.html` sada ograničava `connect-src` na `'self'` (budući da je popis `MIRROR_URLS` prazan, kôd za zrcala ne može slati vanjske zahtjeve; ako ga konfigurirate, proširite `connect-src` hostovima zrcala). Ugrađene (inline) skripte dopuštene su samo putem `sha256` sažetka u `script-src`: **nakon svake izmjene skripte ponovno izračunajte sažetke** u CSP meta oznaci, inače izmijenjena skripta neće raditi.

## Ograničenja
- Na iOS-u su pokreti štipanja započeti **na canvasu** rezervirani za 3D kameru; na pločama i tekstovima ostaje dostupan izvorni zum sustava (krug 3).
- BibTeX citati aplikacije (gumb „Citiraj ovu aplikaciju” i `catalog.html`) nemaju polje DOI: aplikacija još nema Zenodo DOI; lažno polje je uklonjeno (krug 2).

## Licenca
MIT, prema zaglavlju datoteka; vidi `LICENSE`. Stranica sadrži i navode o ASFAN-România.

## Prava i atribucija
Aplikacija i kôd pripadaju autoru (licenca MIT, vidi `LICENSE`). Astronomski podaci potječu iz javnih publikacija i kataloga (NED, SIMBAD, arXiv, Planck 2018); prava na materijale trećih strana pripadaju njihovim nositeljima, a licenca MIT ih ne pokriva. Ako ste nositelj prava ili spomenuta osoba i želite da se nešto ispravi ili ukloni, pišite na alexio@trom.tf; odgovaramo u roku od 7 dana.

Revizija: 2026-10-10; krug 2: 2026-10-11 (uklonjen privremeni DOI iz citata, `connect-src 'self'`).
Krug 3: 2026-10-11 (formulacije „na datum kataloga”, izvori za rekorde, iOS pokreti ograničeni na canvas).

## Izvori provjereni 11.10.2026.
- Rekord udaljenosti MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (priopćenje od 28. siječnja 2026.), https://en.wikipedia.org/wiki/MoM-z14 i https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — nije pronađen nijedan udaljeniji spektroskopski rekord. Podaci kataloga ostaju oni iz svibnja 2026. (EGS-z11-R0 ostaje neovisno neprovjeren).

## Veličine kataloga u seriji (2.0.1)

- **Brojke.** Hub: 112 unosa (kopija kataloga 1D, identična). 1D: 112. 2D: 112 (111 galaksija + horizont CMB; neki tekstovi navode 111). 3D: 118 („više od 115” u opisima). Brojke se razlikuju jer su katalozi zasebni, a ne zbog pogreške u brojanju.
- **Nije ujednačeno.** 3D ima vlastiti katalog u drugačijoj strukturi (RA u satima, drugi nazivi i pravopisi), pa se njegovi nazivi samo djelomično podudaraju s 1D/2D. Spajanje u jednu zajedničku datoteku nije provedeno: svaka je aplikacija jedna izvanmrežna datoteka bez zajedničkog koraka izgradnje, a spajanje bi promijenilo podatke u tri aplikacije bez mogućnosti provjere ovdje. Označeno za autora.
- **Sukob 1D ↔ 2D (riješen 2026-10-28; izvori i formule u `docs/DISCREPANTE.md` huba).** Svih 8 udaljenosti (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) sada slijedi istu konvenciju u obje aplikacije: d = lb = lookback(z), u Mly, ravni ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), sa z potvrđenim iz najmanje 2 izvora; 2D je preuzeo vrijednosti iz 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Crveni pomak Andromede (M31) iznosi −0,001 u obje (M31 je plavo pomaknuta, −301 km/s). Oznaka „Perseus (BCG IC 310)” postala je „IC 310 (Perseus)”: IC 310 nije najsjajnija galaksija skupa (to je NGC 1275, zaseban unos).

## JWST rekordi ponovno provjereni (27.10.2026.)

- **MoM-z14:** z = 14,44, i dalje najudaljenija spektroskopski potvrđena galaksija (Naidu i sur., arXiv:2505.11263; objavljeno u Open Journal of Astrophysics, sij. 2026.).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani i sur. 2024., Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws i sur. 2025., arXiv:2409.20549), u skladu s tim. Katalog zadržava vrijednost NIRSpec; vrijednost ALMA navedena je u opisu.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan i sur., arXiv:2601.11515, sij. 2026.): četvrta po udaljenosti, nije rekord. Nije dodana u katalog (njezine koordinate nisu provjerene), samo je spomenuta u bilješci o MoM-z14.

## JWST bilješka na 8 jezika (2.1.0)

- Bilješka s citatom za JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)”) sada je prevedena putem postojećeg rječnika sučelja (`UI_DICT`) na en/fr/it/es/pt/de/hu — **strojni prijevod** dijela „Record JWST”; dio ALMA/arXiv jezično je neutralan. Postojeći ključevi nisu mijenjani.
- Katalog 3D (118 unosa) ostaje zaseban; nepodudarnosti 1D↔2D nalaze se u repozitorijima 1D/2D/hub (`docs/DISCREPANTE.md`). Spajanje kataloga: nije provedeno.

## Povijest / Dnevnik promjena

### 2.1.1 — 2026-10-28
- Samo README: sukob 1D ↔ 2D je riješen (vidi `docs/DISCREPANTE.md` huba); katalog 3D nije promijenjen.


### 2.1.0 — 2026-10-27
- JWST bilješka strojno prevedena.


### 2.0.0 — 2026-10-26
- Ture koje izrađuje korisnik: snimanje točaka kamere s bilješkama, reprodukcija, izvoz/uvoz kao JSON datoteka.

### 1.4.11 — 2026-10-23
- Oznake: oštećeni podaci u `localStorage` (nije popis, null/nenumerički unosi) više ne ruše aplikaciju — ignoriraju se; inačica prikazana u podnožju/„O aplikaciji” i u citatu opet je stvarna.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: svi ključevi preglednika (jezik, oznake, odabir performansi, uvod, blagi početak) sada nose prefiks `universul-observabil-3d.`; stari (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) automatski se migriraju pri pokretanju, pa se postojeće oznake i postavke čuvaju, također nakon uvoza stare .fff.json sigurnosne kopije. Rezervna opcija „kopiraj poveznicu” više ne koristi izvorni prompt preglednika, nego pristupačan dijalog.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; dodirne površine/tekst ispravljeni

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracija, zaštita od clickjackinga.

### 1.4.6 — 2026-10-22
- Doista izvan mreže: ugrađeni (data: URL) manifest zamijenjen je pravim sw.js (cache-first s revalidacijom u pozadini), datotekom web manifesta i ikonama; aplikacija se sada nakon prvog posjeta otvara bez mreže i može se instalirati.
- Pristupačnost: stranica sada ima točno jedan H1 (naslovna traka); polje za CSV uvoz i klizač faktora ljestvice imaju nazive koje čitači zaslona izgovaraju (8 jezika); klizači vremena i filtra udaljenosti imaju dodirne površine od 24 px.
- Mobilno: tekst sučelja ima najmanje 12 px, a gumbi orijentira veće su dodirne površine.

- **1.4.5 — 2026-10-22:** kratica „units” u prikazu vlastite udaljenosti widgeta komobilne mreže sada slijedi jezik sučelja.
- **1.4.4 — 2026-10-22:** sve oznake gumba u uvodnom vodiču i orijentiri klizača udaljenosti („Reset camera”, „Fly to Andromeda”, „Towards the CMB”…) sada su prevedeni na svih 8 jezika.
- **1.4.3 — 2026-10-22:** naslov stranice i meta opisi prate jezik sučelja; savjet „R reset” lokaliziran je na rumunjski („resetare”).
- **1.4.2 — 2026-10-19:** prevedeno 20 naziva objekata u 3D oznakama, ploči i pretraživanju; dijalog o paradoksu od 45,6 Gly potpuno preveden; kontekstualni pojmovnik sada radi na svim jezicima (10 pojmova × 7 jezika, ponovno se primjenjuje pri promjeni jezika); ispravljen „💡 DID YOU KNOW” ostavljen na rumunjskom u fr, kao i aria-label canvasa i gumb „‹ Back”.
- **1.4.1 — 2026-10-19:** cjeloviti vodič (11 kartica), 30 tura, činjenice „Jeste li znali?”, uvodno uputstvo i opisi galaksija/horizonata prevedeni na en, fr, it, es, pt, de, hu; vodič/tura se ponovno prikazuje pri promjeni jezika.
- 1.3.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).
- **1.2.4 — 12. listopada 2026.:** inačica i datum posljednjeg ažuriranja prikazani su u aplikaciji (dijalog Vodič).
- **1.2.3 — 11. listopada 2026.:** tipka `/` (ili Ctrl/Cmd+K) odmah premješta fokus u polje za pretraživanje, pa se tipkanje više ne gubi čak ni kad je 3D iscrtavanje sporo; na uskim zaslonima (≤700 px) uvodni vodič se više ne otvara automatski preko scene, nego gumb „?” pulsira dok ga ne dodirnete; 0 pogrešaka, axe 0 povreda pri 1280×800 i 360×740.
- **1.2.2 — 11. listopada 2026.:** CSP sa `sha256` sažetkom za četiri ugrađene skripte (bez `'unsafe-inline'` i bez `blob:` u `script-src`); poveznica „Pristupačni tekstualni katalog (bez JavaScripta)” na `catalog.html`, prvi element koji prima fokus na stranici (vidljiv pri fokusu, RO/EN) i u poruci `noscript`, kao tekstualna alternativa WebGL sceni za čitače zaslona i tipkovnicu; inačica 1.2.2 (aplikacija, `catalog.html`, BibTeX citat).
- **1.2.1 — 11. listopada 2026.:** ↑/↓/Enter/Esc sada rade u polju za pretraživanje (prije je globalni rukovatelj ignorirao događaje iz INPUT-a); preklapajuće 3D oznake automatski se skrivaju prema prioritetu (horizonti, zatim galaksije po udaljenosti) umjesto da se miješaju; uvodna tura označava se kao viđena pri prvom otvaranju, pa se više ne otvara pri svakom učitavanju ako je zatvorena s ✕/Esc.
- Pristupačnost/čišćenje: orijentiri `main` / `complementary` (axe-core: 0 povreda pri 1280×800 i 360×740), `catalog.html`: tablice se vodoravno pomiču na uskim zaslonima (bez preljeva stranice pri 360 px); uklonjen inline rukovatelj `onclick` (gumb „Export CSV” u tablici citata), datum izgradnje 2026-10-11 u aplikaciji, `catalog.html` i metama, broj inačice ažuriran posvuda.
