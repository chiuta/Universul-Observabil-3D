# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** w pełni offline

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Na żywo / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — zrzut ekranu](screenshot.en.png)

Interaktywna mapa 3D obserwowalnego wszechświata w jednym pliku HTML (WebGL / three.js): ponad 115 galaktyk (118 w katalogu statycznym), 12 horyzontów kosmicznych, suwak czasu, wycieczki z przewodnikiem, wyszukiwanie, pomiar odległości, quiz, eksport do glTF/CSV i BibTeX. Interfejs w 8 językach.

**Języki:** kompletny przewodnik (11 kart), 30 wycieczek z przewodnikiem (około 200 kroków), 17 ciekawostek „Czy wiesz, że…?”, wprowadzenie, opisy 118 galaktyk i 13 horyzontów/BAO, nazwy kilkudziesięciu obiektów, okno dialogowe paradoksu 45,6 Gly oraz kontekstowy słowniczek (10 haseł) są dostępne w 8 językach. Bez zmian pozostają: nazwy własne (np. M81 Bode, Maffei), dwujęzyczna etykieta „Limbă / Language”, treści generowane i importy CSV. Tłumaczenia są automatyczne; zalecana jest weryfikacja przez native speakera (zwłaszcza HU/PT/DE). Rumuński oryginał zawiera kilka dyskusyjnych twierdzeń, przetłumaczonych wiernie, bez zmian merytorycznych.

- `index.html` — interaktywna aplikacja 3D;
- `catalog.html` — statyczna wersja katalogu bez JavaScriptu (dostępność i SEO). Wersja angielska: [`catalog.en.html`](catalog.en.html).

## O danych
Pozycje, odległości i masy są wartościami **przybliżonymi i uproszczonymi**, obliczonymi w ramach ΛCDM (Planck 2018) i zestawionymi z katalogów publicznych (NED, SIMBAD, programy JWST CEERS/JADES/UNCOVER). Skala jest logarytmiczna i służy ilustracji/edukacji; nie zastępuje oryginalnych katalogów. Twierdzenia „nietrwałe” (np. „najbardziej odległa znana galaktyka”, MoM-z14, z=14,44; katalog „zaktualizowany w maju 2026”) mogą się zdezaktualizować. Wartości kosmologiczne (w tym stała Hubble’a) obarczone są niepewnościami i otwartymi napięciami. Dokładna lista źródeł dla każdej galaktyki nie jest zawarta w aplikacji.

### Twierdzenia o „rekordach” i daty
Twierdzenia typu „najdalsza galaktyka” są sformułowane **na dzień sporządzenia katalogu (maj 2026)** i mogą zostać przekroczone przez późniejsze obserwacje. Sprawdzone ponownie 11.10.2026: w przejrzanych źródłach publicznych (STScI/NASA, Wikipedia, prasa) MoM-z14 pozostaje najdalszą galaktyką potwierdzoną spektroskopowo; nie znaleziono nowego rekordu. Źródła: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (preprint maj 2025, opublikowano w Open Journal of Astrophysics, styczeń 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (wpis z marca 2026, niezależnie niezweryfikowany przez autora; status spektroskopowy nie został tu potwierdzony). Etykiety „NEW”/„RECORD” w nazwach zastąpiono wyraźnymi datami („dodano mar. 2026”, „rekord (maj 2026)”). Źródła dla poszczególnych galaktyk nie są podane w całości; bibliografia jest uzupełniana.

## Użycie
Otwórz `index.html` w przeglądarce z obsługą WebGL. Klawisz `R` resetuje kamerę, `/` uruchamia wyszukiwanie, `?` otwiera przewodnik i wycieczkę.

### Moje wycieczki (2.0.0)
W szufladzie, sekcja „🧭 Moje wycieczki”: naciśnij „Nagraj nową wycieczkę”, przesuń kamerę, opcjonalnie wpisz notatkę i naciśnij „＋ Dodaj punkt”; powtórz, następnie „✔ Zapisz wycieczkę”. Wycieczka odtwarza się w tym samym panelu co wycieczki z przewodnikiem (poprzedni/następny, pauza), jest przechowywana w przeglądarce (`universul-observabil-3d.tours`, do 20 wycieczek × 60 punktów) i udostępniana jako plik `.json` (⬇ eksport / „Importuj wycieczkę”). Plik zawiera tylko pozycję kamery, czas trwania i Twoje notatki; przy imporcie cała zawartość jest walidowana, ograniczana i traktowana wyłącznie jako tekst (bez HTML). Nic nie jest wysyłane przez sieć. **Niezaimplementowano:** eksportu WebXR (w tej aplikacji nie ma dla niego bezpiecznej, offline’owej i testowalnej ścieżki).

## Dane i prywatność
Zweryfikowano audytem: brak żądań sieciowych przy ładowaniu. Czcionki są dołączone; wybrany język i zakładki są przechowywane w `localStorage`. Linki do arXiv/stron zewnętrznych otwierają się wyłącznie po kliknięciu. Istnieje kod (wyłączony, lista `MIRROR_URLS` jest pusta) do porównywania wersji między serwerami lustrzanymi (mirrorami), który wykonałby `fetch` tylko po skonfigurowaniu. CSP w `index.html` ogranicza teraz `connect-src` do `'self'` (ponieważ lista `MIRROR_URLS` jest pusta, kod mirrorów nie może wykonywać żądań zewnętrznych; jeśli go skonfigurujesz, rozszerz `connect-src` o hosty mirrorów). Skrypty wbudowane (inline) są dozwolone wyłącznie przez skrót `sha256` w `script-src`: **po każdej modyfikacji skryptu przelicz ponownie skróty** w znaczniku meta CSP, w przeciwnym razie zmodyfikowany skrypt się nie uruchomi.

## Ograniczenia
- W iOS gesty szczypania rozpoczęte **na kanwie (canvas)** są zarezerwowane dla kamery 3D; na panelach i tekstach pozostaje dostępne natywne powiększanie systemu (runda 3).
- Cytowania BibTeX aplikacji (przycisk „Zacytuj tę aplikację” i `catalog.html`) nie mają pola DOI: aplikacja nie ma jeszcze DOI w Zenodo; fałszywe pole usunięto (runda 2).

## Licencja
MIT, zgodnie z nagłówkiem plików; zob. `LICENSE`. Strona zawiera również wzmianki o ASFAN-România.

## Prawa i atrybucja
Aplikacja i kod należą do autora (licencja MIT, zob. `LICENSE`). Dane astronomiczne pochodzą z publicznych publikacji i katalogów (NED, SIMBAD, arXiv, Planck 2018); prawa do materiałów osób trzecich należą do ich właścicieli, a licencja MIT ich nie obejmuje. Jeśli jesteś właścicielem praw lub osobą wspomnianą i chcesz, aby coś poprawiono lub usunięto, napisz na alexio@trom.tf; odpowiadamy w ciągu 7 dni.

Audyt: 2026-10-10; runda 2: 2026-10-11 (usunięto zastępcze DOI z cytowań, `connect-src 'self'`).
Runda 3: 2026-10-11 (sformułowania „na dzień katalogu”, źródła dla rekordów, gesty iOS ograniczone do kanwy).

## Źródła zweryfikowane 11.10.2026
- Rekord odległości MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (komunikat prasowy z 28 stycznia 2026), https://en.wikipedia.org/wiki/MoM-z14 i https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — nie znaleziono bardziej odległego rekordu spektroskopowego. Dane katalogu pozostają z maja 2026 (EGS-z11-R0 pozostaje niezależnie niezweryfikowany).

## Rozmiary katalogów w całej serii (2.0.1)

- **Liczby.** Hub: 112 wpisów (kopia katalogu 1D, identyczna). 1D: 112. 2D: 112 (111 galaktyk + horyzont CMB; niektóre teksty podają 111). 3D: 118 („ponad 115” w opisach). Liczby różnią się, ponieważ katalogi są oddzielne, a nie z powodu błędu w liczeniu.
- **Niezunifikowane.** 3D ma własny katalog o innej strukturze (RA w godzinach, inne nazwy i pisownie), więc jego nazwy tylko częściowo pokrywają się z 1D/2D. Scalenie w jeden wspólny plik nie zostało wykonane: każda aplikacja to pojedynczy plik offline bez wspólnego kroku budowania, a scalenie zmieniłoby dane w trzech aplikacjach bez możliwości walidacji tutaj. Oznaczono dla autora.
- **Konflikt 1D ↔ 2D (rozwiązany 2026-10-28; źródła i wzory w `docs/DISCREPANTE.md` w hubie).** Wszystkie 8 odległości (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) podąża teraz w obu aplikacjach za jedną konwencją: d = lb = lookback(z), w Mly, płaski ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), z z potwierdzonym przez co najmniej 2 źródła; 2D przyjęło wartości z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Przesunięcie ku czerwieni Andromedy (M31) wynosi −0,001 w obu (M31 jest przesunięta ku niebieskiemu, −301 km/s). Etykieta „Perseus (BCG IC 310)” zmieniła się na „IC 310 (Perseus)”: IC 310 nie jest najjaśniejszą galaktyką gromady (jest nią NGC 1275, osobny wpis).

## Rekordy JWST zweryfikowane ponownie (27.10.2026)

- **MoM-z14:** z = 14,44, nadal najdalsza galaktyka potwierdzona spektroskopowo (Naidu et al., arXiv:2505.11263; opublikowano w Open Journal of Astrophysics, sty. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), zgodne z tym. Katalog zachowuje wartość NIRSpec; wartość ALMA jest podana w opisie.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, sty. 2026): czwarta pod względem odległości, nie rekord. Nie dodana do katalogu (jej współrzędne nie zostały zweryfikowane), tylko wspomniana w nocie o MoM-z14.

## Nota o JWST w 8 językach (2.1.0)

- Nota cytowania dla JADES-GS-z14-0 („Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)”) jest teraz tłumaczona przez istniejący słownik interfejsu (`UI_DICT`) na en/fr/it/es/pt/de/hu — **tłumaczenie maszynowe** części „Record JWST”; część ALMA/arXiv jest neutralna językowo. Istniejące klucze nie zostały zmodyfikowane.
- Katalog 3D (118 wpisów) pozostaje oddzielny; rozbieżności 1D↔2D znajdują się w repozytoriach 1D/2D/hub (`docs/DISCREPANTE.md`). Scalenie katalogów: niewykonane.

## Historia / Dziennik zmian

### 2.1.1 — 2026-10-28
- Tylko README: konflikt 1D ↔ 2D rozwiązany (zob. `docs/DISCREPANTE.md` w hubie); katalog 3D bez zmian.


### 2.1.0 — 2026-10-27
- Nota o JWST przetłumaczona maszynowo.


### 2.0.0 — 2026-10-26
- Wycieczki tworzone przez użytkownika: nagrywanie punktów kamery z notatkami, odtwarzanie, eksport/import jako plik JSON.

### 1.4.11 — 2026-10-23
- Zakładki: uszkodzone dane w `localStorage` (nie lista, wpisy null/nienumeryczne) nie psują już aplikacji — są ignorowane; wersja wyświetlana w stopce/„O aplikacji” i w cytowaniu jest znów rzeczywista.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: wszystkie klucze przeglądarki (język, zakładki, wybór wydajności, wprowadzenie, łagodny start) mają teraz prefiks `universul-observabil-3d.`; stare (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) są automatycznie migrowane przy uruchomieniu, więc istniejące zakładki i ustawienia zostają zachowane, także po zaimportowaniu starej kopii zapasowej .fff.json. Rozwiązanie awaryjne „kopiuj link” nie używa już natywnego monitu przeglądarki, lecz dostępnego okna dialogowego.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; poprawiono obszary dotykowe/tekst

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.4.6 — 2026-10-22
- Naprawdę offline: wbudowany (data: URL) manifest zastąpiono prawdziwym sw.js (cache-first z rewalidacją w tle), plikiem web manifestu i ikonami; aplikacja otwiera się teraz bez sieci po pierwszej wizycie i można ją zainstalować.
- Dostępność: strona ma teraz dokładnie jeden H1 (pasek tytułu); pole importu CSV i suwak współczynnika skali mają nazwy odczytywane przez czytniki ekranu (8 języków); suwaki czasu i filtra odległości mają obszary dotykowe 24 px.
- Urządzenia mobilne: tekst interfejsu ma co najmniej 12 px, a przyciski punktów orientacyjnych mają większe obszary dotykowe.

- **1.4.5 — 2026-10-22:** skrót „units” we wskazaniu odległości własnej widżetu siatki współporuszającej się podąża teraz za językiem interfejsu.
- **1.4.4 — 2026-10-22:** wszystkie etykiety przycisków we wprowadzającym przewodniku i punkty orientacyjne suwaka odległości („Reset camera”, „Fly to Andromeda”, „Towards the CMB”…) są teraz przetłumaczone na wszystkie 8 języków.
- **1.4.3 — 2026-10-22:** tytuł strony i opisy meta podążają za językiem interfejsu; podpowiedź „R reset” jest zlokalizowana po rumuńsku („resetare”).
- **1.4.2 — 2026-10-19:** przetłumaczono 20 nazw obiektów w etykietach 3D, panelu i wyszukiwarce; okno dialogowe paradoksu 45,6 Gly przetłumaczono w całości; kontekstowy słowniczek działa teraz we wszystkich językach (10 haseł × 7 języków, stosowany ponownie przy zmianie języka); naprawiono „💡 DID YOU KNOW” pozostawione po rumuńsku w fr, a także aria-label kanwy i przycisk „‹ Back”.
- **1.4.1 — 2026-10-19:** kompletny przewodnik (11 kart), 30 wycieczek, ciekawostki „Czy wiesz, że…?”, wprowadzenie i opisy galaktyk/horyzontów przetłumaczono na en, fr, it, es, pt, de, hu; przewodnik/wycieczka są wyświetlane ponownie przy zmianie języka.
- 1.3.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).
- **1.2.4 — 12 października 2026:** wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (okno Przewodnika).
- **1.2.3 — 11 października 2026:** klawisz `/` (lub Ctrl/Cmd+K) natychmiast przenosi fokus do pola wyszukiwania, więc wpisywanie nie jest już tracone, nawet gdy renderowanie 3D jest wolne; na wąskich ekranach (≤700 px) przewodnik powitalny nie otwiera się już automatycznie nad sceną, a przycisk „?” pulsuje, dopóki go nie dotkniesz; 0 błędów, axe 0 naruszeń przy 1280×800 i 360×740.
- **1.2.2 — 11 października 2026:** CSP ze skrótem `sha256` dla czterech skryptów wbudowanych (bez `'unsafe-inline'` i bez `blob:` w `script-src`); link „Dostępny katalog tekstowy (bez JavaScriptu)” do `catalog.html`, pierwszy element mogący otrzymać fokus na stronie (widoczny po zfokusowaniu, RO/EN) oraz w komunikacie `noscript`, jako tekstowa alternatywa dla sceny WebGL dla czytników ekranu i klawiatury; wersja 1.2.2 (aplikacja, `catalog.html`, cytowanie BibTeX).
- **1.2.1 — 11 października 2026:** ↑/↓/Enter/Esc działają teraz w polu wyszukiwania (wcześniej globalny handler ignorował zdarzenia z INPUT); nakładające się etykiety 3D są automatycznie ukrywane według priorytetu (horyzonty, potem galaktyki w kolejności odległości) zamiast się mieszać; wycieczka powitalna jest oznaczana jako obejrzana przy pierwszym otwarciu, więc nie otwiera się przy każdym załadowaniu, jeśli została zamknięta za pomocą ✕/Esc.
- Dostępność/porządki: punkty orientacyjne `main` / `complementary` (axe-core: 0 naruszeń przy 1280×800 i 360×740), `catalog.html`: tabele przewijają się poziomo na wąskich ekranach (bez przepełnienia strony przy 360 px); usunięto wbudowany handler `onclick` (przycisk „Export CSV” w tabeli cytowań), data kompilacji 2026-10-11 w aplikacji, `catalog.html` i metadanych, numer wersji zaktualizowany wszędzie.
