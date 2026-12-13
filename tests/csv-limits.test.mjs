// Import CSV: limite (2 MB, 2000 de linii), validare Dec ∈ [-90, 90] și distanță ≥ 0, mesaje traduse. Rulare: PW_ROOT=<dir> node tests/csv-limits.test.mjs
import {launch, check, summary} from "./_lib.mjs";
const notif = async page => { try { await page.waitForFunction(() => { const n = document.getElementById("shareNotif"); return n.style.display === "block" && n.textContent; }, null, {timeout: 60000}); } catch (e) {} return page.evaluate(() => document.getElementById("shareNotif").textContent); };
const feed = (page, name, content) => page.setInputFiles("#csvImportInp", {name, mimeType: "text/csv", buffer: Buffer.from(content)}, {timeout: 90000});
{
  const {browser, page, st} = await launch({locale: "en-US", hash: "?lang=en"});
  await page.waitForTimeout(3500);
  await feed(page, "ok.csv", "name,ra,dec,dist\nA,10,20,100\nB,11,95,100\nC,12,-30,-5\nD,x,1,1\nE,5,-45,2000\n");
  { const N = await notif(page); check("doar liniile valide sunt importate (2)", /2 OBIECTE|2 OBJECTS|2 .*IMPORT/i.test(N), N); }
  await page.waitForTimeout(2500);
  await feed(page, "big.csv", "n,1,2,3\n".repeat(400000));
  { const N = await notif(page); check("fișier > 2 MB respins (EN)", /TOO LARGE/.test(N), N); }
  await page.waitForTimeout(2500);
  let rows = "name,ra,dec,dist\n"; for (let i = 0; i < 3000; i++) rows += `S${i},${i % 24},${(i % 150) - 70},${100 + i}\n`;
  await feed(page, "many.csv", rows);
  { const N = await notif(page); check("peste 2000 de linii: avertisment de limită (EN)", /ONLY THE FIRST 2000 LINES/.test(N), N); }
  check("fără erori JS", st.errs.length === 0, st.errs);
  await browser.close();
}
{
  const {browser, page, st} = await launch({locale: "de-DE", hash: "?lang=de"});
  await page.waitForTimeout(3500);
  await feed(page, "big.csv", "n,1,2,3\n".repeat(400000));
  { const N = await notif(page); check("fișier > 2 MB respins (DE, tradus)", /ZU GROSS/.test(N), N); }
  check("fără erori JS (DE)", st.errs.length === 0, st.errs);
  await browser.close();
}
summary();
