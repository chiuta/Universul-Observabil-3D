# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** tamamen çevrimdışı

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Canlı / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — ekran görüntüsü](screenshot.en.png)

Gözlemlenebilir evrenin, tek bir HTML dosyası içinde (WebGL / three.js) etkileşimli 3B haritası: 115'ten fazla galaksi (statik katalogda 118), 12 kozmik ufuk, bir zaman kaydırıcısı, rehberli turlar, arama, mesafe ölçümü, bir test (quiz), glTF/CSV dışa aktarma ve BibTeX. Arayüz 8 dilde.

**Diller:** eksiksiz kılavuz (11 sekme), 30 rehberli tur (yaklaşık 200 adım), 17 "Biliyor muydunuz?" bilgisi, ilk kullanım tanıtımı, 118 galaksinin ve 13 ufuk/BAO'nun açıklamaları, onlarca nesnenin adları, 45,6 Gly paradoksu iletişim kutusu ve bağlamsal sözlük (10 terim) 8 dilde mevcuttur. Olduğu gibi bırakılanlar: özel adlar (ör. M81 Bode, Maffei), iki dilli "Limbă / Language" etiketi, üretilen içerik ve CSV içe aktarımları. Çeviriler otomatiktir; ana dili konuşan biri tarafından gözden geçirilmesi önerilir (özellikle HU/PT/DE). Rumence kaynak, tartışmalı birkaç ifade içerir; bunlar esasa ilişkin değişiklik yapılmadan sadık biçimde çevrilmiştir.

- `index.html` — etkileşimli 3B uygulama;
- `catalog.html` — kataloğun statik, JavaScript içermeyen sürümü (erişilebilirlik ve SEO). İngilizce sürüm: [`catalog.en.html`](catalog.en.html).

## Veriler hakkında
Konumlar, mesafeler ve kütleler **yaklaşık ve basitleştirilmiş** değerlerdir; ΛCDM (Planck 2018) çerçevesinde hesaplanmış ve kamuya açık kataloglardan (NED, SIMBAD, JWST programları CEERS/JADES/UNCOVER) derlenmiştir. Ölçek logaritmiktir ve görselleştirme/eğitim amaçlıdır; özgün kataloglar yerine geçmez. "Dayanıksız" iddialar (ör. "bilinen en uzak galaksi", MoM-z14, z=14,44; katalog "Mayıs 2026'da güncellendi") zamanla güncelliğini yitirebilir. Kozmolojik değerlerin (Hubble sabiti dahil) belirsizlikleri ve açık gerilimleri vardır. Galaksi başına kaynakların tam listesi uygulamaya dahil değildir.

### "Rekor" iddiaları ve tarihler
"En uzak galaksi" türündeki iddialar **katalog tarihi (Mayıs 2026) itibarıyla** ifade edilmiştir ve sonraki gözlemlerle aşılabilir. 11.10.2026 tarihinde yeniden kontrol edildi: başvurulan kamuya açık kaynaklarda (STScI/NASA, Wikipedia, basın) MoM-z14, spektroskopik olarak doğrulanmış en uzak galaksi olmaya devam ediyor; yeni bir rekor bulunamadı. Kaynaklar: MoM-z14 (z_spec = 14,44) — Naidu ve ark., arXiv:2505.11263 (Mayıs 2025 ön baskısı, Ocak 2026'da Open Journal of Astrophysics'te yayımlandı); JADES-GS-z14-0 — Carniani ve ark. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (Mart 2026 girdisi, yazar tarafından bağımsız olarak doğrulanmadı; spektroskopik durumu burada doğrulanmadı). Adlardaki "NEW"/"RECORD" etiketleri açık tarihlerle ("Mart 2026'da eklendi", "rekor (Mayıs 2026)") değiştirildi. Galaksi başına kaynakların tamamı listelenmemiştir; kaynakça tamamlanmaktadır.

## Kullanım
`index.html` dosyasını WebGL destekli bir tarayıcıda açın. `R` tuşu kamerayı sıfırlar, `/` arama yapar, `?` kılavuzu ve turu açar.

### Turlarım (2.0.0)
Çekmecede "🧭 Turlarım" bölümünde: "Yeni tur kaydet"e basın, kamerayı hareket ettirin, isteğe bağlı olarak bir not yazın ve "＋ Nokta ekle"ye basın; bunu tekrarlayın, ardından "✔ Turu kaydet"e basın. Tur, rehberli turlarla aynı panelde oynatılır (önceki/sonraki, duraklat), tarayıcıda saklanır (`universul-observabil-3d.tours`, en fazla 20 tur × 60 nokta) ve bir `.json` dosyası olarak paylaşılır (⬇ dışa aktar / "Tur içe aktar"). Dosya yalnızca kamera konumunu, süreyi ve notlarınızı içerir; içe aktarmada tüm içerik doğrulanır, sınırlandırılır ve kesinlikle metin olarak ele alınır (HTML yok). Ağ üzerinden hiçbir şey gönderilmez. **Uygulanmadı:** WebXR dışa aktarımı (bu uygulamada bunun için güvenli, çevrimdışı, test edilebilir bir yol yok).

## Veriler ve gizlilik
Denetimle doğrulandı: yüklenirken ağ isteği yok. Yazı tipleri dahildir; seçilen dil ve yer imleri `localStorage` içinde tutulur. arXiv/harici sitelere bağlantılar yalnızca tıklandığında açılır. Sürümleri yansılar (mirror) arasında karşılaştırmak için (devre dışı, `MIRROR_URLS` listesi boş) bir kod vardır; yalnızca yapılandırılırsa bir `fetch` yapar. `index.html` içindeki CSP artık `connect-src` değerini `'self'` ile sınırlar (`MIRROR_URLS` listesi boş olduğundan yansı kodu harici istek yapamaz; yapılandırırsanız `connect-src` değerini yansıların ana makineleriyle genişletin). Satır içi betiklere yalnızca `script-src` içindeki bir `sha256` özeti aracılığıyla izin verilir: **bir betikte herhangi bir değişiklik yaptıktan sonra** CSP meta etiketindeki özetleri yeniden hesaplayın, aksi halde değiştirilen betik çalışmaz.

## Sınırlamalar
- iOS'ta **tuval (canvas) üzerinde** başlatılan çimdikleme hareketleri 3B kameraya ayrılmıştır; panellerde ve metinlerde sistemin yerel yakınlaştırması kullanılabilir kalır (3. tur).
- Uygulamanın BibTeX atıflarında ("Bu uygulamayı an" düğmesi ve `catalog.html`) DOI alanı yoktur: uygulamanın henüz bir Zenodo DOI'si yoktur; sahte alan kaldırıldı (2. tur).

## Lisans
MIT, dosya başlıklarına göre; bkz. `LICENSE`. Sayfada ayrıca ASFAN-România'ya ilişkin anmalar da yer alır.

## Haklar ve atıf
Uygulama ve kod yazara aittir (MIT lisansı, bkz. `LICENSE`). Astronomik veriler kamuya açık yayınlardan ve kataloglardan (NED, SIMBAD, arXiv, Planck 2018) gelir; üçüncü taraf materyallerin hakları sahiplerine aittir ve MIT lisansı bunları kapsamaz. Hak sahibiyseniz veya adı geçen bir kişiyseniz ve bir şeyin düzeltilmesini ya da kaldırılmasını istiyorsanız alexio@trom.tf adresine yazın; 7 gün içinde yanıt veririz.

Denetim: 2026-10-10; 2. tur: 2026-10-11 (atıflardan yer tutucu DOI kaldırıldı, `connect-src 'self'`).
3. tur: 2026-10-11 ("katalog tarihi itibarıyla" ifadeleri, rekorlar için kaynaklar, iOS hareketlerinin tuvalle sınırlandırılması).

## 11.10.2026 tarihinde doğrulanan kaynaklar
- MoM-z14 mesafe rekoru: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (28 Ocak 2026 tarihli basın bülteni), https://en.wikipedia.org/wiki/MoM-z14 ve https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — daha uzak bir spektroskopik rekor bulunamadı. Katalog verileri Mayıs 2026'dakiler olarak kalıyor (EGS-z11-R0 bağımsız olarak doğrulanmamış durumda).

## Seri genelinde katalog boyutları (2.0.1)

- **Sayılar.** Hub: 112 girdi (1B kataloğunun, aynısı olan bir kopyası). 1B: 112. 2B: 112 (111 galaksi + CMB ufku; bazı metinler 111 der). 3B: 118 (açıklamalarda "115'ten fazla"). Sayılar, bir sayım hatasından değil, katalogların ayrı olmasından dolayı farklıdır.
- **Birleştirilmedi.** 3B'nin farklı bir yapıda kendi kataloğu vardır (RA saat cinsinden, başka adlar ve yazımlar), bu yüzden adları 1B/2B ile yalnızca kısmen örtüşür. Tek bir ortak dosyada birleştirme yapılmadı: her uygulama ortak bir derleme adımı olmayan tek bir çevrimdışı dosyadır ve birleştirme, burada doğrulama imkânı olmadan üç uygulamadaki verileri değiştirirdi. Yazara bildirildi.
- **1B ↔ 2B çelişkisi (2026-10-28'de çözüldü; kaynaklar ve formüller hub'ın `docs/DISCREPANTE.md` dosyasında).** 8 mesafe (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) artık her iki uygulamada tek bir kurala uyuyor: d = lb = lookback(z), Mly cinsinden, düz ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), z en az 2 kaynakla doğrulanmış; 2B, 1B değerlerini benimsedi (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Andromeda'nın (M31) kırmızıya kayması her ikisinde de −0,001'dir (M31 maviye kayar, −301 km/s). "Perseus (BCG IC 310)" etiketi "IC 310 (Perseus)" oldu: IC 310 en parlak küme galaksisi değildir (o, ayrı bir girdi olan NGC 1275'tir).

## JWST rekorları yeniden doğrulandı (27.10.2026)

- **MoM-z14:** z = 14,44, spektroskopik olarak doğrulanmış en uzak galaksi olmayı sürdürüyor (Naidu ve ark., arXiv:2505.11263; Ocak 2026'da Open Journal of Astrophysics'te yayımlandı).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani ve ark. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws ve ark. 2025, arXiv:2409.20549), bununla tutarlı. Katalog NIRSpec değerini korur; ALMA değeri açıklamada belirtilmiştir.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan ve ark., arXiv:2601.11515, Ocak 2026): mesafede dördüncü, rekor değil. Kataloga eklenmedi (koordinatları doğrulanmadı), yalnızca MoM-z14 notunda anıldı.

## 8 dilde JWST notu (2.1.0)

- JADES-GS-z14-0 için atıf notu ("Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)") artık mevcut arayüz sözlüğü (`UI_DICT`) aracılığıyla en/fr/it/es/pt/de/hu dillerine çevriliyor — "Record JWST" kısmının **makine çevirisi**; ALMA/arXiv kısmı dilden bağımsızdır. Mevcut anahtarlar değiştirilmedi.
- 3B katalog (118 girdi) ayrı kalır; 1B↔2B uyumsuzlukları 1B/2B/hub depolarındadır (`docs/DISCREPANTE.md`). Katalog birleştirme: yapılmadı.

## Geçmiş / Değişiklik günlüğü

### 2.1.1 — 2026-10-28
- Yalnızca README: 1B ↔ 2B çelişkisi çözüldü (bkz. hub'ın `docs/DISCREPANTE.md` dosyası); 3B katalog değişmedi.


### 2.1.0 — 2026-10-27
- JWST notu makine çevirisiyle çevrildi.


### 2.0.0 — 2026-10-26
- Kullanıcı yapımı turlar: notlarla kamera noktalarını kaydetme, oynatma, JSON dosyası olarak dışa/içe aktarma.

### 1.4.11 — 2026-10-23
- Yer imleri: bozulmuş `localStorage` verileri (liste olmayan, null/sayısal olmayan girdiler) artık uygulamayı bozmuyor — yok sayılıyor; alt bilgide/“Hakkında”da ve atıfta gösterilen sürüm yeniden gerçek sürüm.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: tüm tarayıcı anahtarları (dil, yer imleri, performans seçimi, ilk kullanım tanıtımı, yumuşak başlangıç) artık `universul-observabil-3d.` önekini taşıyor; eskileri (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) açılışta otomatik olarak taşınıyor, böylece mevcut yer imleri ve ayarlar, eski bir .fff.json yedeği içe aktarıldığında da korunuyor. “Bağlantıyı kopyala” yedeği artık tarayıcının yerel istem kutusunu değil, erişilebilir bir iletişim kutusunu kullanıyor.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama saldırısına (clickjacking) karşı koruma.

### 1.4.6 — 2026-10-22
- Gerçekten çevrimdışı: satır içi (data: URL) manifest, gerçek bir sw.js (önce önbellek, arka planda yeniden doğrulama), bir web manifest dosyası ve simgelerle değiştirildi; uygulama artık ilk ziyaretten sonra ağ olmadan açılıyor ve kurulabiliyor.
- Erişilebilirlik: sayfada artık tam olarak bir H1 var (başlık çubuğu); CSV içe aktarma alanı ve ölçek faktörü kaydırıcısının ekran okuyucular tarafından duyurulan adları var (8 dilde); zaman ve mesafe süzgeci kaydırıcılarının 24 px'lik dokunma hedefleri var.
- Mobil: arayüz metni en az 12 px ve yer işareti düğmeleri daha büyük dokunma hedefleri.

- **1.4.5 — 2026-10-22:** birlikte hareket eden ızgara (comoving-grid) bileşeninin uygun mesafe göstergesindeki “birim” kısaltması artık arayüz dilini izliyor.
- **1.4.4 — 2026-10-22:** giriş kılavuzundaki tüm düğme etiketleri ve mesafe kaydırıcısının yer işaretleri (“Kamerayı sıfırla”, “Andromeda'ya uç”, “CMB'ye doğru”…) artık 8 dilin hepsinde çevrildi.
- **1.4.3 — 2026-10-22:** sayfa başlığı ve meta açıklamaları arayüz dilini izliyor; “R reset” ipucu Rumencede yerelleştirildi (“resetare”).
- **1.4.2 — 2026-10-19:** 3B etiketlerindeki, panel ve aramadaki 20 nesne adı çevrildi; 45,6 Gly paradoksu iletişim kutusu tamamen çevrildi; bağlamsal sözlük artık tüm dillerde çalışıyor (10 terim × 7 dil, dil değişiminde yeniden uygulanır); fr'de Rumence kalan “💡 DID YOU KNOW” ile tuvalin aria-label'ı ve “‹ Geri” düğmesi düzeltildi.
- **1.4.1 — 2026-10-19:** eksiksiz kılavuz (11 sekme), 30 tur, "Biliyor muydunuz?" bilgileri, ilk kullanım tanıtımı ve galaksi/ufuk açıklamaları en, fr, it, es, pt, de, hu dillerine çevrildi; dil değiştiğinde kılavuz/tur yeniden görüntüleniyor.
- 1.3.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).
- **1.2.4 — 12 Ekim 2026:** sürüm ve son güncelleme tarihi uygulamada gösteriliyor (Kılavuz iletişim kutusu).
- **1.2.3 — 11 Ekim 2026:** `/` tuşu (veya Ctrl/Cmd+K) odağı hemen arama alanına taşıyor, böylece 3B oluşturma yavaş olsa bile yazılanlar artık kaybolmuyor; dar ekranlarda (≤700 px) karşılama kılavuzu artık sahnenin üzerinde kendiliğinden açılmıyor, bunun yerine siz dokunana kadar "?" düğmesi nabız gibi yanıp sönüyor; 0 hata, 1280×800 ve 360×740'ta axe 0 ihlal.
- **1.2.2 — 11 Ekim 2026:** dört satır içi betik için `sha256` özetli CSP (`script-src` içinde `'unsafe-inline'` ve `blob:` yok); `catalog.html` için, sayfadaki ilk odaklanabilir öğe olan (odaklanınca görünür, RO/EN) ve `noscript` iletisinde yer alan, ekran okuyucular ve klavye için WebGL sahnesinin metinsel alternatifi olarak "Erişilebilir metin kataloğu (JavaScript yok)" bağlantısı; sürüm 1.2.2 (uygulama, `catalog.html`, BibTeX atfı).
- **1.2.1 — 11 Ekim 2026:** ↑/↓/Enter/Esc artık arama alanında çalışıyor (öncesinde genel işleyici INPUT'tan gelen olayları yok sayıyordu); çakışan 3B etiketler birbirine karışmak yerine öncelik sırasına göre (önce ufuklar, sonra galaksiler uzaklık sırasıyla) otomatik olarak gizleniyor; karşılama turu ilk açılışta görüldü olarak işaretleniyor, böylece ✕/Esc ile kapatılmışsa her yüklemede yeniden açılmıyor.
- Erişilebilirlik/temizlik: `main` / `complementary` yer işaretleri (axe-core: 1280×800 ve 360×740'ta 0 ihlal), `catalog.html`: tablolar dar ekranlarda yatay kaydırılıyor (360 px'de sayfa taşması yok); satır içi `onclick` işleyicisi kaldırıldı (atıf tablosundaki "CSV dışa aktar" düğmesi), uygulamada, `catalog.html` dosyasında ve meta etiketlerinde derleme tarihi 2026-10-11, sürüm numarası her yerde güncellendi.
