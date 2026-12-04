# Universul Observabil 3D

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versão:** 2.3.4 · **Última atualização:** 2026-11-30

**Estado:** estável · **Offline:** completo

Idiomas da interface: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

**Online / demo:** https://chiuta.github.io/Universul-Observabil-3D/

![Universul-Observabil-3D — captura de ecrã](screenshot.pt.png)

Mapa 3D interativo do universo observável, num único ficheiro HTML (WebGL / three.js): mais de 115 galáxias (118 no catálogo estático), 12 horizontes cósmicos, cursor de tempo, visitas guiadas, pesquisa, medição de distâncias, questionário, exportação glTF/CSV e BibTeX. Interface em 8 idiomas.

**Idiomas:** o guia completo (11 separadores), as 30 visitas guiadas (cerca de 200 passos), os 17 «Sabias que?», a introdução, as descrições das 118 galáxias e dos 13 horizontes/BAO, os nomes de dezenas de objetos, a janela do paradoxo de 45,6 Gal e o glossário contextual (10 termos) estão disponíveis nos 8 idiomas. Permanecem inalterados: os nomes próprios (p. ex. M81 Bode, Maffei), a etiqueta bilingue «Limbă / Language», o conteúdo gerado e as importações CSV. As traduções são automáticas; recomenda-se revisão nativa (sobretudo HU/PT/DE). A fonte romena contém algumas afirmações discutíveis, traduzidas fielmente sem alterações de fundo.

- `index.html` — a aplicação 3D interativa;
- `catalog.html` — versão estática, sem JavaScript, do catálogo (acessibilidade e SEO). Neste idioma: [`catalog.pt.html`](catalog.pt.html).

## Sobre os dados
As posições, distâncias e massas são valores **aproximados e simplificados**, calculados no âmbito do ΛCDM (Planck 2018) e reunidos a partir de catálogos públicos (NED, SIMBAD, programas JWST CEERS/JADES/UNCOVER). A escala é logarítmica e tem fins ilustrativos/educativos; não substitui os catálogos originais. Afirmações «perecíveis» (p. ex. «a galáxia conhecida mais distante», MoM-z14, z=14,44; catálogo «atualizado em maio de 2026») podem tornar-se desatualizadas. Os valores cosmológicos (incluindo a constante de Hubble) têm incertezas e tensões em aberto. A lista exata de fontes por galáxia não está incluída na aplicação.

### Afirmações de «recorde» e datas
As afirmações do tipo «a galáxia mais distante» são formuladas **à data do catálogo (maio de 2026)** e podem ser ultrapassadas por observações posteriores. Reverificado a 11.10.2026: nas fontes públicas consultadas (STScI/NASA, Wikipédia, imprensa) a MoM-z14 continua a ser a galáxia mais distante confirmada espectroscopicamente; não foi encontrado nenhum recorde novo. Fontes: MoM-z14 (z_spec = 14,44) — Naidu et al., arXiv:2505.11263 (pré-publicação de maio de 2025, publicada no Open Journal of Astrophysics, janeiro de 2026); JADES-GS-z14-0 — Carniani et al. 2024, Nature; EGS-z11-R0 — arXiv:2603.15841 (entrada de março de 2026, não verificada de forma independente pelo autor; o estatuto espectroscópico não foi aqui confirmado). As etiquetas «NOVO»/«RECORDE» nos nomes foram substituídas por datas explícitas («adicionada mar. 2026», «recorde (mai. 2026)»). As fontes por galáxia não estão listadas na íntegra; a bibliografia está em curso de preenchimento.

## Utilização
Abra `index.html` num navegador com WebGL. A tecla `R` repõe a câmara, `/` pesquisa, `?` abre o guia e a visita.

## Dados e privacidade
Verificado por auditoria: sem pedidos de rede no carregamento. Os tipos de letra estão incluídos; o idioma escolhido e os marcadores ficam guardados em `localStorage`. As ligações para o arXiv/sítios externos só se abrem ao clicar. Existe código (desativado, a lista `MIRROR_URLS` está vazia) para comparação de versões entre espelhos, que faria um `fetch` apenas se estivesse configurado. A CSP em `index.html` limita agora `connect-src` a `'self'` (estando vazia a lista `MIRROR_URLS`, o código dos espelhos não pode fazer pedidos externos; se a configurar, alargue `connect-src` com os anfitriões dos espelhos). Os scripts em linha só são permitidos através de um hash `sha256` em `script-src`: **depois de qualquer modificação de um script, recalcule os hashes** no meta CSP, caso contrário o script modificado não é executado.

## Limitações
- No iOS, os gestos de pinça iniciados **sobre a tela** estão reservados à câmara 3D; nos painéis e textos, o zoom nativo do sistema continua disponível (ronda 3).
- As citações BibTeX da aplicação (botão «Citar esta aplicação» e `catalog.html`) não têm campo DOI: a aplicação ainda não tem um DOI Zenodo; o campo falso foi removido (ronda 2).

## Licença
Apache-2.0, conforme o cabeçalho dos ficheiros; veja `LICENSE`. A página também inclui menções à ASFAN-România.

## Direitos e atribuição
A aplicação e o código pertencem ao autor (licença Apache-2.0, veja `LICENSE`). Os dados astronómicos provêm de publicações e catálogos públicos (NED, SIMBAD, arXiv, Planck 2018); os direitos sobre materiais de terceiros pertencem aos respetivos titulares, e a licença Apache-2.0 não os abrange. Se é titular de direitos ou uma pessoa mencionada e deseja a correção ou a retirada, escreva para alexio@trom.tf; respondemos em 7 dias.

Auditoria: 2026-10-10; ronda 2: 2026-10-11 (removido o DOI de substituição das citações, `connect-src 'self'`).
Ronda 3: 2026-10-11 (formulações «à data do catálogo», fontes para os recordes, gestos iOS limitados à tela).

## Fontes verificadas a 11.10.2026
- O recorde de distância MoM-z14: https://www.stsci.edu/contents/news-releases/2026/news-2026-107 (comunicado de 28 de janeiro de 2026), https://en.wikipedia.org/wiki/MoM-z14 e https://en.wikipedia.org/wiki/List_of_the_most_distant_astronomical_objects — não foi encontrado nenhum recorde espectroscópico mais distante. Os dados do catálogo continuam a ser os de maio de 2026 (EGS-z11-R0 continua por verificar de forma independente).

## Tamanho dos catálogos na série (2.0.1)

- **Números.** Hub: 112 entradas (cópia idêntica do catálogo 1D). 1D: 112. 2D: 112 (111 galáxias + o horizonte do CMB; alguns textos dizem 111). 3D: 118 («mais de 115» nas descrições). Os números diferem porque os catálogos são independentes, não por erro de contagem.
- **Não unificados.** A 3D tem catálogo próprio, com outra estrutura (AR em horas, outros nomes e grafias), pelo que os seus nomes só coincidem em parte com 1D/2D. A fusão num único ficheiro comum não foi feita: cada aplicação é um ficheiro único offline sem passo de compilação comum, e fundir alteraria os dados de três aplicações sem forma de os validar aqui. Assinalado ao autor.
- **Conflito 1D ↔ 2D (resolvido em 2026-10-28; fontes e fórmulas em `docs/DISCREPANTE.md` do hub).** As 8 distâncias (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) seguem agora uma única convenção nas duas aplicações: d = lb = lookback(z), em Mal, ΛCDM plano Planck 2018 (H₀ = 67,4, Ωm = 0,315), com z confirmado por pelo menos 2 fontes; a 2D adotou os valores da 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). O desvio para o vermelho de Andrómeda (M31) é −0,001 em ambas (M31 está desviada para o azul, −301 km/s). A etiqueta «Perseus (BCG IC 310)» passou a «IC 310 (Perseus)»: IC 310 não é a galáxia mais brilhante do enxame (essa é NGC 1275, entrada separada).

## Recordes JWST reverificados (27.10.2026)

- **MoM-z14:** z = 14,44, ainda a galáxia mais distante confirmada espectroscopicamente (Naidu et al., arXiv:2505.11263; publicado no Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), compatível. O catálogo mantém o valor NIRSpec; o valor ALMA é indicado na descrição.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): quarta em distância, não um recorde. Não foi adicionada ao catálogo (coordenadas por verificar), apenas referida na nota de MoM-z14.

## JWST note in 8 languages (2.1.0)

_(English only; not yet translated into this language. Machine translation intentionally not added to avoid errors in technical statements.)_

- The citation note for JADES-GS-z14-0 ("Record JWST: z=14.32 NIRSpec; ALMA [OIII]88µm z=14.1793 (Schouws+ 2025, arXiv:2409.20549)") is now translated through the existing UI dictionary (`UI_DICT`) into en/fr/it/es/pt/de/hu — a **machine translation** of the "Record JWST" part; the ALMA/arXiv part is language-neutral. Existing keys were not modified.
- The 3D catalogue (118 entries) stays separate; the 1D↔2D discrepancies are in the 1D/2D/hub repositories (`docs/DISCREPANTE.md`). Catalogue merging: not done.

## Histórico / Changelog

### 2.1.1 — 2026-10-28
- Apenas README: o conflito 1D ↔ 2D está resolvido (ver `docs/DISCREPANTE.md` do hub); o catálogo 3D não mudou.


### 2.1.0 — 2026-10-27
- JWST note machine-translated.


### 1.4.11 — 2026-10-23
- Marcadores: dados corrompidos em `localStorage` (não é uma lista, entradas nulas/não numéricas) já não bloqueiam a aplicação — são ignorados; a versão mostrada no rodapé/«Sobre» e na citação volta a ser a real.

### 1.4.10 — 2026-10-23
- fff-kit 1.2.0: todas as chaves do navegador (idioma, marcadores, escolha de desempenho, introdução, arranque suave) têm agora o prefixo `universul-observabil-3d.`; as antigas (`up3_lang`, `univers_obs_bk`, `up3-perf-*`, `up3-onboarded-v2`, `up3-gentle-start`) são migradas automaticamente no arranque, pelo que os marcadores e as definições existentes se mantêm, também após a importação de uma cópia .fff.json antiga. A alternativa «copiar a ligação» já não usa a caixa nativa do navegador, mas um diálogo acessível.

### 1.4.8 — 2026-10-22
- fff-kit 1.1.4: alvos táteis e texto mínimo; alvos táteis/texto corrigidos

### 1.4.7 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 com 600.000 iterações, proteção anti-clickjacking.

### 1.4.6 — 2026-10-22
- Offline a sério: o manifesto embutido (URL data:) foi substituído por um sw.js real (cache primeiro com revalidação em segundo plano), um ficheiro de manifesto web e ícones; a aplicação abre agora sem rede após a primeira visita e pode ser instalada.
- Acessibilidade: a página tem agora exatamente um H1 (a barra de título); o campo de importação CSV e o controlo do fator de escala têm um nome anunciado pelos leitores de ecrã (8 idiomas); os controlos de tempo e de filtro de distância têm áreas táteis de 24 px.
- Móvel: o texto da interface tem pelo menos 12 px e os botões de pontos de referência têm áreas táteis maiores.

- **1.4.5 — 2026-10-22:** a abreviatura «unidades» na leitura da distância própria do widget da grelha comóvel segue agora o idioma da interface.
- **1.4.4 — 2026-10-22:** todas as etiquetas dos botões do guia de introdução e as referências do controlo de distância («Repor a câmara», «Voar até Andrómeda», «Rumo ao CMB»…) estão traduzidas nos 8 idiomas.
- **1.4.3 — 2026-10-22:** o título da página e as metadescrições acompanham o idioma da interface; a indicação «R reset» está localizada em romeno («resetare»).
- **1.4.2 — 2026-10-19:** traduzidos 20 nomes de objetos nas etiquetas 3D, no painel e na pesquisa; janela do paradoxo de 45,6 Gal totalmente traduzida; o glossário contextual funciona agora em todos os idiomas (10 termos × 7 idiomas, reaplicado ao mudar de idioma); corrigido «💡 SABIAS QUE» que ficara em romeno em fr, além do aria-label do canvas e do botão «‹ Voltar».
- **1.4.1 — 2026-10-19:** o guia completo (11 separadores), as 30 visitas, os «Sabias que?», a introdução e as descrições de galáxias/horizontes estão traduzidos para en, fr, it, es, pt, de, hu; o guia/visita é reapresentado ao mudar de idioma.
- 1.3.0 — 2026-10-14: Cópia de reserva e rotulagem de dados (fff-kit).
- **1.2.4 — 12 de outubro de 2026:** a versão e a data da última atualização são mostradas na aplicação (caixa de diálogo Guia).
- **1.2.3 — 11 de outubro de 2026:** a tecla `/` (ou Ctrl/Cmd+K) move imediatamente o foco para o campo de pesquisa, pelo que o que se escreve já não se perde nem quando a renderização 3D é lenta; em ecrãs estreitos (≤700 px) o guia de boas-vindas já não se abre automaticamente sobre a cena, mas o botão «?» pulsa até lhe tocar; 0 erros, axe 0 violações a 1280×800 e 360×740.
- **1.2.2 — 11 de outubro de 2026:** CSP com hash `sha256` para os quatro scripts em linha (sem `'unsafe-inline'` e sem `blob:` em `script-src`); ligação «Catálogo de texto acessível (sem JavaScript)» para `catalog.html`, primeiro elemento focável da página (visível ao receber o foco, RO/EN) e na mensagem `noscript`, como alternativa textual à cena WebGL para leitores de ecrã e teclado; versão 1.2.2 (aplicação, `catalog.html`, citação BibTeX).
- **1.2.1 — 11 de outubro de 2026:** no campo de pesquisa funcionam agora ↑/↓/Enter/Esc (antes o manipulador global ignorava os eventos de INPUT); as etiquetas 3D sobrepostas ocultam-se automaticamente por prioridade (horizontes, depois galáxias por ordem de distância) em vez de se misturarem; a visita de boas-vindas é marcada como vista na primeira abertura, pelo que já não volta a abrir-se em cada carregamento se tiver sido fechada com ✕/Esc.
- Acessibilidade/limpeza: pontos de referência `main` / `complementary` (axe-core: 0 violações a 1280×800 e 360×740), `catalog.html`: as tabelas deslocam-se horizontalmente em ecrãs estreitos (sem transbordo da página a 360 px); manipulador `onclick` em linha removido (o botão «Exportar CSV» da tabela de citações), data de compilação 2026-10-11 na aplicação, `catalog.html` e metas, número de versão atualizado em todo o lado.
