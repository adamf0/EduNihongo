const path = require('path');
const fs = require('fs');
const { PrismaClient } = require(path.resolve(__dirname, '../backend/node_modules/@prisma/client'));
const jwt = require(path.resolve(__dirname, '../backend/node_modules/jsonwebtoken'));

// Require playwright via global or local
let playwright;
try {
  playwright = require('playwright');
} catch (e) {
  playwright = require('/Users/adamf/.nvm/versions/node/v22.13.1/lib/node_modules/@playwright/cli/node_modules/playwright');
}

const prisma = new PrismaClient();
const BASE_DOWNLOAD_DIR = path.resolve(__dirname, '../semantic_download');
const BASE_URL = (process.env.BASE_URL || 'http://localhost:5173').replace(/\/$/, '');

async function main() {
  console.log('=== Memulai Unduh Seluruh Semantic Graph per Modul ===');

  // 1. Dapatkan Admin Token
  const users = await prisma.user.findMany({ select: { id: true, email: true, role: true } });
  const admin = users.find(u => u.role === 'ADMIN') || users[0];
  const secret = process.env.JWT_SECRET || 'edunihongo_secret_key';
  const token = jwt.sign({ id: admin.id, email: admin.email, role: admin.role }, secret, { expiresIn: '7d' });
  console.log(`[Auth] Menggunakan akun admin: ${admin.email}`);

  // 2. Ambil data Modul & Kanji dari Database
  const modules = await prisma.module.findMany({
    where: { kanjis: { some: {} } },
    orderBy: { id: 'asc' },
    include: {
      kanjis: { orderBy: { id: 'asc' } }
    }
  });

  console.log(`[Data] Ditemukan ${modules.length} modul aktif.`);
  let totalKanjis = 0;
  modules.forEach(m => totalKanjis += m.kanjis.length);
  console.log(`[Data] Total kanji yang akan diunduh: ${totalKanjis}`);

  // 3. Pastikan direktori utama ada
  if (!fs.existsSync(BASE_DOWNLOAD_DIR)) {
    fs.mkdirSync(BASE_DOWNLOAD_DIR, { recursive: true });
  }

  // 4. Launch Browser Playwright Chromium
  const browser = await playwright.chromium.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true
  });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    acceptDownloads: true
  });
  const page = await context.newPage();

  // Inject token ke localStorage
  await page.addInitScript((jwtToken) => {
    localStorage.setItem('kangraph_token', jwtToken);
    localStorage.setItem('musubi_token', jwtToken);
    localStorage.setItem('musubi_role', 'ADMIN');
    localStorage.setItem('kangraph_role', 'ADMIN');
  }, token);

  let processedCount = 0;
  let successCount = 0;
  let failCount = 0;

  for (let mIdx = 0; mIdx < modules.length; mIdx++) {
    const mod = modules[mIdx];
    const match = mod.title.match(/modul\s*(\d+)/i);
    const modNum = match ? match[1] : (mIdx + 1);

    // Buat direktori modul: modul_1, modul_2, dst.
    const modDirName = `modul_${modNum}`;
    const modFolderPath = path.join(BASE_DOWNLOAD_DIR, modDirName);
    if (!fs.existsSync(modFolderPath)) {
      fs.mkdirSync(modFolderPath, { recursive: true });
    }

    // Buat symlink format "Modul 1" -> "modul_1" agar fleksibel
    const symlinkPath = path.join(BASE_DOWNLOAD_DIR, `Modul ${modNum}`);
    if (!fs.existsSync(symlinkPath)) {
      try {
        fs.symlinkSync(modDirName, symlinkPath, 'dir');
      } catch (_) {}
    }

    console.log(`\n---------------------------------------------------------`);
    console.log(`[Modul ${modNum}] ${mod.title} (${mod.kanjis.length} kanji)`);
    console.log(`Folder: ${modFolderPath}`);
    console.log(`---------------------------------------------------------`);

    for (const kanji of mod.kanjis) {
      processedCount++;
      const targetFileName = `semantic_graph_${kanji.character}.png`;
      const targetFilePath = path.join(modFolderPath, targetFileName);

      // Unduh dan timpa file agar menggunakan styling dan layout terbaru
      console.log(`[${processedCount}/${totalKanjis}] Mengunduh Kanji '${kanji.character}' (ID: ${kanji.id})...`);

      let downloaded = false;
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const url = `${BASE_URL}/#/admin/kanji-form?moduleId=${mod.id}&kanjiId=${kanji.id}`;
          await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
          await page.waitForTimeout(1500);

          // Tunggu tombol dropdown download
          const dropdownBtn = await page.waitForSelector('button:has-text("Unduh Semantik")', { timeout: 12000 });
          await dropdownBtn.click();
          await page.waitForTimeout(400);

          // Klik 'Gambar PNG (Latar Terang)'
          const lightOption = await page.waitForSelector('button:has-text("Gambar PNG (Latar Terang)")', { timeout: 8000 });
          
          const [ download ] = await Promise.all([
            page.waitForEvent('download', { timeout: 45000 }),
            lightOption.click()
          ]);

          await download.saveAs(targetFilePath);
          const fileSizeKb = Math.round(fs.statSync(targetFilePath).size / 1024);
          console.log(`  -> Berhasil disimpan: ${targetFilePath} (${fileSizeKb} KB)`);
          downloaded = true;
          successCount++;
          break;
        } catch (err) {
          console.warn(`  [Attempt ${attempt}/2 gagal] ${err.message}`);
          await page.waitForTimeout(1500);
        }
      }

      if (!downloaded) {
        console.error(`  [GAGAL] Tidak dapat mengunduh Kanji ${kanji.character} (ID: ${kanji.id})`);
        failCount++;
      }
    }
  }

  await browser.close();
  await prisma.$disconnect();

  console.log(`\n=========================================================`);
  console.log(`PROSES SELESAI!`);
  console.log(`Total Diproses: ${processedCount}/${totalKanjis}`);
  console.log(`Berhasil: ${successCount}`);
  console.log(`Gagal: ${failCount}`);
  console.log(`Direktori: ${BASE_DOWNLOAD_DIR}`);
  console.log(`=========================================================`);
}

main().catch((err) => {
  console.error('Fatal Error:', err);
  process.exit(1);
});
