# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Soñki yañartma:** 22 Qasım 2026

**Vaziyet:** sabit · **Oflayn:** tamamen oflayn

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — ekran körünişi](screenshot.en.png)

Közetilebilgen kainatnıñ bir tek HTML dosyasında (WebGL / three.js) interaktiv 3B haritası: 115 ten ziyade galaktika (statik kataloğda 118), 12 kosmik ufq, zaman sürgüsi, rehberli turlar, qıdıruv, mesafe ölçüvi, viktorina, glTF/CSV ihracı ve BibTeX. Arayüz 8 tilde.

**Tiller:** tam rehber (11 sekme), 30 rehberli tur (taqriben 200 adım), 17 "Bilesiñmi?" malümatı, ilk qullanuv tanıtması, 118 galaktikanıñ ve 13 ufqnıñ/BAO nıñ tasvirleri, onlarca nesnenıñ adları, 45,6 Gly paradoksı diyalogı ve bağlam sözlügi (10 termin) 8 tilde mevcuttır. Olğanı kibi qaldırılğanlar: hususiy adlar (meselâ M81 Bode, Maffei), eki tilli "Limbă / Language" yaftası, ürettirilgen münderice ve CSV ithalleri. Tercimeler avtomatiktir; ana tilli bir kişi tarafından közden keçirilmesi tevsiye etilir (ayrıca HU/PT/DE). Roman tilindeki esas metin bazı munaqaşalı ifadelerni ihtiva etken; olar mahiyetinde deñişiklik yapılmadan sadıqlıq ile tercime etilgen.

- `index.html` — interaktiv 3B ilova;
- `catalog.html` — kataloğnıñ statik, JavaScript'siz nusıası (erişilebilirlik ve SEO). İngliz tilindeki nusıa: [`catalog.en.html`](catalog.en.html).

## Malümatlar aqqında
Mevqiler, mesafeler ve kütleler **taqribiy ve sadeleştirilgen** deñerlerdir; ΛCDM (Planck 2018) çerçivesinde esaplanğan ve açıq kataloglardan (NED, SIMBAD, JWST programları CEERS/JADES/UNCOVER) toplanğan. Ölçek logaritmiktir ve tasvir/tarbiye maqsatlıdır; asıl kataloglarnıñ yerini tutmay. "Çabuq eskirgen" iddialar (meselâ "belli eñ uzaq galaktika", MoM-z14, z=14,44; katalog "2026 Mayısında yañartılğan") vaqıt keçkende eskirmesi mümkün. Kosmologik deñerlerniñ (Hubble sabiti de dahil) belisizlikleri ve açıq gerginlikleri bar. Galaktika başına menba tizmesiniñ tam hali ilovağa kirsetilmegen.

### "Rekord" iddiaları ve tarihler
"Eñ uzaq galaktika" kibi iddialar **katalog tarihi (2026 Mayısı) esasında** yazılğan ve soñki közetüvlerle keçilebilir. 11.10.2026 tarihinde qayta teşkerildi: baqılğan açıq menbalarda (STScI/NASA, Vikipediya, matbuat) MoM-z14 spektroskopik olaraq tasdiqlanğan eñ uzaq galaktika olıp qala; yañı rekord tapılmadı. Menbalar: MoM-z14 (z_spec = 14,44) — Naidu ve ş., arXiv:2505.11263 (2025 Mayısı ön neşir, 2026 Ocağında Open Journal of Astrophysics'te neşir etilgen); JADES-GS-z14-0 — Carniani ve ş. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (2026 Martı kirsetmesi, müellif tarafından musteqil teşkerilmegen; spektroskopik vaziyeti bu yerde tasdiqlanmadı). Adlardaki "NEW"/"RECORD" yaftaları açıq tarihlerge ("2026 Martında ilâve etildi", "rekord (2026 Mayısı)") deñiştirildi. Galaktika başına menbalar tamamen kösterilmegen; bibliografiya tamamlanmaqta.

## Qullanuv
`index.html` dosyasını WebGL destekli brauzerde açıñız. `R` tuşı kamerani sıfırlay, `/` qıdıra, `?` rehberni ve turnı açar.

### Menim turlarım (2.0.0)
Çekmecede "🧭 Menim turlarım" bölükte: "Yañı tur yazıp al"ğa basıñız, kamerani oynatıñız, istegen olsañız bir not yazıñız ve "＋ Noqta ilâve et"ke basıñız; tekrarlañız, soñra "✔ Turnı saqla"ğa basıñız. Tur rehberli turlar kibi aynı panelde oynatıla (evelki/soñraki, durdur), brauzerde saqlana (`universul-observabil-3d.tours`, 20 turğa qadar × 60 noqta) ve `.json` dosyası olaraq paylaşıla (⬇ ihraç et / "Tur ithal et"). Dosyada yalnızca kamera mevqii, müddet ve notlarıñız bardır; ithalde bütün münderice tasdiqlana, sıñırlana ve qatiy surette metin olaraq qabul etile (HTML yoq). Ağ üzerinden hiçbir şey yollanmay. **Yapılmadı:** WebXR ihracı (bu ilovada onıñ içün emin, oflayn, sınanabilir yol yoq).

## Malümatlar ve mahremiyet
Denetimde tasdiqlandı: yüklengende ağ istegi yoq. Yazı şekilleri dahildir; saylanğan til ve işaretlemeler `localStorage` te saqlana. arXiv'ge/haricî saytlarğa bağlantılar yalnızca basılğanda açıla. Nusıalarnı aynalar arasında qarşılaştırmaq içün (ğayrı faal, `MIRROR_URLS` tizmesi boş) bir kod bar; yalnızca sazlanılsa `fetch` yapar. `index.html` deki CSP şimdi `connect-src` nı `'self'` ge sıñırlay (`MIRROR_URLS` tizmesi boş olğanı içün ayna kodu haricî istek yapalmay; sazlasañız, `connect-src` nı aynalarnıñ sunucıları ile genişletiñiz). Satır içi betiklerge yalnızca `script-src` taki `sha256` heşi vastasınen izin berile: **betikte er bir deñişiklikten soñra** CSP meta'sındaki heşlerni qayta esaplañız, aksi halde deñiştirilgen betik çalışmay.

## Sıñırlamalar
- iOS'ta **canvas üzerinde** başlanğan çimdik ışaretleri 3B kamera içün ayırılğan; panellerde ve metinlerde sistemniñ yerli yaqınlaştıruvı qullanılabilir olıp qala (3-nci tur).
- İlovanıñ BibTeX körsetmelerinde ("Bu ilovanı keltir" buton ve `catalog.html`) DOI saası yoq: ilovanıñ ele Zenodo DOI sı yoq; yalan saa çıqarıldı (2-nci tur).

## Lisenziya
MIT, dosyalarnıñ başlıqlarına köre; `LICENSE` ğa baqıñız. Sayfada ASFAN-România'nıñ añılmaları da bar.

## Aqlar ve menbanı kösterüv
İlova ve kod müellifge ait (MIT lisenziyası, `LICENSE` ğa baqıñız). Astronomik malümatlar açıq neşirlerden ve kataloglardan (NED, SIMBAD, arXiv, Planck 2018) alınğan; üçünci taraf materialları üzerindeki aqlar olarnıñ saiplerine ait, MIT lisenziyası olarnı qaplamay. Aq saibi yaki añılğan bir şahıs olsañız ve bir şeyniñ tüzetilmesini yaki çıqarılmasını isteseñiz, alexio@trom.tf adresine yazıñız; 7 kün içinde cevap beremiz.

Denetim: 2026-10-10; 2-nci tur: 2026-10-11 (körsetmelerden yer tutqıç DOI çıqarıldı, `connect-src 'self'`).
3-nci tur: 2026-10-11 ("katalog tarihi esasında" ifadeleri, rekordlar içün menbalar, iOS ışaretleriniñ canvas ke sıñırlanması).

## 11.10.2026 tarihinde teşkerilgen menbalar
- MoM-z14 mesafe rekordı: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (28 Ocaq 2026 tarihli matbuat haberi), https://en.wikipedia.org/wiki/MoM-z14 ve https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — daa uzaq spektroskopik rekord tapılmadı. Katalog malümatları 2026 Mayısındakiler olıp qala (EGS-z11-R0 musteqil teşkerilmegen olıp qala).

## Serî boyunca katalog büyüklikleri (2.0.1)

- **Sanlar.** Hub: 112 kirsetme (1B kataloğnıñ ayniy nusıası). 1B: 112. 2B: 112 (111 galaktika + CMB ufqı; bazı metinler 111 deyler). 3B: 118 (tasvirlerde "115 ten ziyade"). Sanlar sayış hatasından degil, kataloglar ayrı olğanı içün ayrıla.
- **Birleştirilmedi.** 3B niñ başqa yapıda öz kataloğı bar (RA saatlerde, başqa adlar ve yazılışlar), şuña köre onıñ adları 1B/2B ile yalnızca qısmen kele. Bir ortaq dosyada birleştirüv yapılmadı: er bir ilova ortaq qurma adımı olmağan bir tek oflayn dosyadır ve birleştirüv bu yerde tasdiqlamaq imkânı olmadan üç ilovada malümatlarnı deñiştirir edi. Müellifke bildirildi.
- **1B ↔ 2B çatışması (2026-10-28 tarihinde çezildi; menbalar ve formullar hubnıñ `docs/DISCREPANTE.md` dosyasında).** 8 mesafe (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) şimdi eki ilovada bir qaideni tutalar: d = lb = lookback(z), Mly ile, yassı ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), z eñ azı 2 menba ile tasdiqlanğan; 2B 1B deñerlerini qabul etti (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Andromedanıñ (M31) qırmızığa sürüşüvi ekisinde de −0,001 (M31 mavığa sürüşe, −301 km/s). "Perseus (BCG IC 310)" yaftası "IC 310 (Perseus)" oldı: IC 310 eñ parlaq küme galaktikası degil (o NGC 1275, ayrı bir kirsetme).

## JWST rekordları qayta teşkerildi (27.10.2026)

- **MoM-z14:** z = 14,44, ele de spektroskopik olaraq tasdiqlanğan eñ uzaq galaktika (Naidu ve ş., arXiv:2505.11263; 2026 Ocağında Open Journal of Astrophysics'te neşir etilgen).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani ve ş. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws ve ş. 2025, arXiv:2409.20549), onıñ ile uyğun. Katalog NIRSpec deñerini saqlay; ALMA deñeri tasvirde qayd etilgen.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan ve ş., arXiv:2601.11515, 2026 Ocağı): uzaqlıqta dörtünci, rekord degil. Kataloğa ilâve etilmedi (koordinatları teşkerilmegen), yalnızca MoM-z14 notasında añıldı.

## 8 tilde JWST notası (2.1.0)

- JADES-GS-z14-0 içün körsetme notası ("Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)") şimdi mevcut arayüz sözlügi (`UI_DICT`) vastasınen en/fr/it/es/pt/de/hu tillerine tercime etile — "Record JWST" qısmınıñ **maşina tercimesi**; ALMA/arXiv qısmı tilge bağlı degil. Mevcut açarlar deñiştirilmedi.
- 3B katalog (118 kirsetme) ayrı qala; 1B↔2B uyğunsızlıqları 1B/2B/hub depolarındadır (`docs/DISCREPANTE.md`). Katalogğa birleştirüv: yapılmadı.

## Tarih / Deñişiklikler jurnalı

### 2.1.1 — 2026-10-28
- Yalnızca README: 1B ↔ 2B çatışması çezildi (hubnıñ `docs/DISCREPANTE.md` dosyasına baqıñız); 3B katalog deñişmedi.


### 2.1.0 — 2026-10-27
- JWST notası maşina tercimesi ile tercime etildi.


### 2.0.0 — 2026-10-26
- Qullanıcı yapqan turlar: notlar ile kamera noqtalarını yazıp almaq, oynatmaq, JSON dosyası olaraq ihraç/ithal etmek.

### 1.4.11 — 2026-10-23
- İşaretlemeler: bozulğan `localStorage` malümatları (tizme olmağan, null/sansız kirsetmeler) endi ilovanı bozmay — itibarğa alınmay; altlıqta/“Aqqında”da ve körsetmede kösterilgen sürüm yene de aqiqiy sürümdir.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: bütün brauzer açarları (til, işaretlemeler, performans saylavı, ilk qullanuv tanıtması, yumuşaq başlanğıç) endi `universul-observabil-3d.` ön ekini taşıylar; eskileri (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) başlanğıçta avtomatik köçürile, şuña köre mevcut işaretlemeler ve sazlamalar, eski .fff.json yedegi ithal etilgende de saqlana. “Bağlantını kopyala” yedegi endi brauzerniñ yerli sorav penceresini degil, erişilebilir bir diyalognı qullana.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: tuqunuv ğedefleri ve eñ küçük metin ölçüsi; tuqunuv ğedefleri/metin tüzetildi

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 tekrarlama, clickjacking'ge qarşı qorçalav.

### 1.4.6 — 2026-10-22
- Aqiqaten oflayn: satır içi (data: URL) manifest aqiqiy sw.js ile (evel keş, arqa planda qayta tasdiqlav), bir web manifest dosyası ve işaretçikler ile deñiştirildi; ilova endi birinci ziyaretten soñra ağsız açıla ve qurulabile.
- Erişilebilirlik: sayfada endi tam bir H1 bar (başlıq çubuğı); CSV ithal saası ve ölçek faktörü sürgüsiniñ ekran oquvcılar tarafından añdırılğan adları bar (8 tilde); zaman ve mesafe süzgeç sürgülerinde 24 px tuqunuv ğedefleri bar.
- Mobil: arayüz metni eñ azı 12 px ve yer ışaretleri butonları daa büyük tuqunuv ğedefleri.

- **1.4.5 — 2026-10-22:** birlikte körüngen (comoving-grid) vidjetniñ öz mesafe kösterişindeki “birim” qısqartması endi arayüz tilini taqip ete.
- **1.4.4 — 2026-10-22:** kirişme rehberindeki bütün buton yaftaları ve mesafe sürgüsiniñ yer ışaretleri (“Kamerani sıfırla”, “Andromedağa uç”, “CMB tarafına”…) endi 8 tilniñ episinde tercime etildi.
- **1.4.3 — 2026-10-22:** sayfa başlığı ve meta tasvirleri arayüz tilini taqip ete; “R reset” ipucı Roman tilinde yerlileştirildi (“resetare”).
- **1.4.2 — 2026-10-19:** 3B yaftalarındaki, panelde ve qıdıruvdaki 20 nesne adı tercime etildi; 45,6 Gly paradoksı diyalogı tamamen tercime etildi; bağlam sözlügi endi bütün tillerde çalışa (10 termin × 7 til, til deñişkende qayta uyğulana); fr de Roman tilinde qalğan “💡 DID YOU KNOW” ile canvasnıñ aria-label'ı ve “‹ Keri” butonı tüzetildi.
- **1.4.1 — 2026-10-19:** tam rehber (11 sekme), 30 tur, "Bilesiñmi?" malümatları, ilk qullanuv tanıtması ve galaktika/ufq tasvirleri en, fr, it, es, pt, de, hu tillerine tercime etildi; til deñişkende rehber/tur qayta kösterile.
- 1.3.0 — 2026-10-14: Yedeklev ve malümatlarnı yaftalav (fff-kit).
- **1.2.4 — 12 Ekim 2026:** sürüm ve soñki yañartma tarihi ilovada kösterile (Rehber diyalogı).
- **1.2.3 — 11 Ekim 2026:** `/` tuşı (yaki Ctrl/Cmd+K) odağnı derhal qıdıruv saasına köçüre, şuña köre 3B kösterilüv yavaş olğanda da yazılğanlar endi yoq olmay; dar ekranlarda (≤700 px) hoş keldiñiz rehberi endi sahne üstünde kendi-kendine açılmay, onıñ yerine siz tuqunğanğa qadar "?" butonı tepireney; 0 hata, 1280×800 ve 360×740 de axe 0 qaidebozuv.
- **1.2.2 — 11 Ekim 2026:** dört satır içi betik içün `sha256` heşli CSP (`script-src` te `'unsafe-inline'` ve `blob:` yoq); `catalog.html` ge, sayfadaki birinci odaqlanabilir unsur olğan (odaqlanğanda körüne, RO/EN) ve `noscript` haberinde yerleşken, ekran oquvcılar ve klaviatura içün WebGL sahnesiniñ metin alternativi olaraq "Erişilebilir metin katalogı (JavaScript'siz)" bağlantısı; sürüm 1.2.2 (ilova, `catalog.html`, BibTeX körsetmesi).
- **1.2.1 — 11 Ekim 2026:** ↑/↓/Enter/Esc endi qıdıruv saasında çalışa (evel umumiy işleyici INPUT'tan kelgen vaqialarnı itibarğa almay edi); üst-üste kelgen 3B yaftalar qarışmaq yerine ehemiyet sırasına köre (evel ufqlar, soñra galaktikalar uzaqlıq sırasınen) avtomatik gizlene; hoş keldiñiz turı birinci açılışta körülgen olaraq işaretlene, şuña köre ✕/Esc ile qapatılsa, er yüklengende qayta açılmay.
- Erişilebilirlik/temizlik: `main` / `complementary` yer ışaretleri (axe-core: 1280×800 ve 360×740 de 0 qaidebozuv), `catalog.html`: tablolar dar ekranlarda ufqiy sürgüle (360 px te sayfa taşması yoq); satır içi `onclick` işleyici çıqarıldı (körsetmeler tablosındaki "CSV ihraç et" butonı), ilovada, `catalog.html` te ve metalarda qurma tarihi 2026-10-11, sürüm numarası er yerde yañartıldı.
