/**
 * Math Juice: penerima pesanan online dan PO.
 * Tempel seluruh isi file ini di Google Sheet > Ekstensi > Apps Script, lalu ikuti PANDUAN.md.
 * Semua pengaturan ada di lembar "Menu" dan "Pengaturan", jadi kode ini tidak perlu diubah.
 */
const ZONA = 'Asia/Jakarta';
const RASA = [['melon', 'Melon'], ['mangga', 'Mangga'], ['tomat', 'Tomat'], ['alpukat', 'Alpukat'], ['jambu', 'Jambu']];
const STATUS = ['Baru', 'Diproses', 'Siap diambil', 'Selesai', 'Batal'];
const KOLOM = ['No', 'Waktu', 'Jenis', 'Tanggal ambil', 'Jam', 'Tempat', 'Nama', 'WhatsApp', 'Melon', 'Mangga', 'Tomat', 'Alpukat', 'Jambu',
  'Botol', 'Subtotal', 'Voucher', 'Potongan', 'Total', 'Bayar', 'Status', 'Catatan', 'Chat', 'Lunas', 'ID'];
const ATUR = [
  ['buka_online', 'YA', 'Terima pesanan untuk hari ini? YA atau TIDAK'],
  ['buka_po', 'YA', 'Terima pre-order? YA atau TIDAK'],
  ['po_minimal_hari', 2, 'PO paling cepat diambil berapa hari lagi'],
  ['po_maksimal_hari', 30, 'PO paling lama diambil berapa hari lagi'],
  ['tempat_ambil', 'ITB Ganesha; ITB Jatinangor', 'Pilihan tempat ambil, pisahkan dengan titik koma'],
  ['maksimal_botol', 50, 'Batas botol dalam satu pesanan'],
  ['pengumuman', '', 'Tulisan singkat di atas form pesanan. Boleh kosong'],
  ['wa_toko', '', 'Nomor WhatsApp toko, contoh 6281234567890. Boleh kosong'],
  ['email_notifikasi', '', 'Email yang diberi tahu tiap ada pesanan. Boleh lebih dari satu, pisahkan dengan koma. Boleh kosong'],
  ['telegram_token', '', 'Notif HP: token dari @BotFather. Boleh kosong. Jangan dibagikan ke luar tim'],
  ['telegram_chat', '', 'Terisi sendiri lewat menu Math Juice > Sambungkan Telegram'],
  ['diskon_melon', '500; 1000', 'Kuis level Melon: 2 benar; 3 benar'],
  ['diskon_mangga', '750; 1500', 'Kuis level Mangga: 2 benar; 3 benar'],
  ['diskon_alpukat', '1250; 2500', 'Kuis level Alpukat: 2 benar; 3 benar'],
  ['diskon_game', 1000, 'Menang satu game']
];

/* ---------- Menyiapkan lembar. Jalankan sekali. Aman dijalankan ulang. ---------- */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('Math Juice').addItem('Siapkan lembar', 'siapkan').addItem('Sambungkan Telegram', 'sambungkanTelegram').addItem('Coba kirim notif', 'cobaNotif').addToUi();
}
function siapkan() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone(ZONA);
  PropertiesService.getScriptProperties().setProperty('SHEET', ss.getId());
  const buat = (nama, kepala, isi) => {
    let s = ss.getSheetByName(nama);
    if (s) return [s, false];
    s = ss.insertSheet(nama);
    s.getRange(1, 1, 1, kepala.length).setValues([kepala]).setFontWeight('bold').setBackground('#1F5E20').setFontColor('#FFFFFF');
    s.setFrozenRows(1);
    if (isi && isi.length) s.getRange(2, 1, isi.length, isi[0].length).setValues(isi);
    return [s, true];
  };
  const [p, pBaru] = buat('Pesanan', KOLOM);
  if (pBaru) {
    const k = n => KOLOM.indexOf(n) + 1, n = p.getMaxRows() - 1;
    p.getRange(2, k('Status'), n).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUS, true).build());
    ['No', 'Jam', 'WhatsApp', 'Voucher', 'ID'].forEach(x => p.getRange(2, k(x), n).setNumberFormat('@'));
    p.getRange(2, k('Waktu'), n).setNumberFormat('dd/mm/yyyy hh:mm');
    p.getRange(2, k('Tanggal ambil'), n).setNumberFormat('ddd, dd mmm yyyy');
    ['Subtotal', 'Potongan', 'Total'].forEach(x => p.getRange(2, k(x), n).setNumberFormat('"Rp"#,##0'));
  }
  [['Waktu', 130], ['Tanggal ambil', 130], ['Tempat', 120], ['Nama', 140], ['WhatsApp', 120], ['Catatan', 220]].forEach(x => p.setColumnWidth(KOLOM.indexOf(x[0]) + 1, x[1]));
  const [m, mBaru] = buat('Menu', ['Kode', 'Rasa', 'Harga', 'Tersedia hari ini', 'Bisa PO'], RASA.map(r => [r[0], r[1], 10000, true, true]));
  if (mBaru) m.getRange(2, 4, RASA.length, 2).insertCheckboxes();
  m.setColumnWidth(4, 140);
  const [a, aBaru] = buat('Pengaturan', ['Kunci', 'Nilai', 'Keterangan'], ATUR);
  if (aBaru) { a.setColumnWidth(1, 160); a.setColumnWidth(2, 260); a.setColumnWidth(3, 420); }
  buat('Voucher', ['Kode', 'Waktu', 'Nilai', 'Dipakai di']);
  // Rumus memakai titik koma supaya jalan di Sheet berbahasa Indonesia maupun Inggris.
  // Ditulis ulang tiap kali dijalankan, jadi rumus yang terhapus bisa dipulihkan.
  const r = ss.getSheetByName('Rekap') || ss.insertSheet('Rekap');
  r.getRange('A1').setValue('Botol yang harus disiapkan (di luar pesanan Selesai dan Batal)').setFontWeight('bold');
  r.getRange('A3').setFormula('=IFERROR(QUERY(Pesanan!A1:T; "select D, sum(I), sum(J), sum(K), sum(L), sum(M), sum(N), sum(R) where A is not null and T <> \'Batal\' and T <> \'Selesai\' group by D order by D label D \'Tanggal ambil\', sum(I) \'Melon\', sum(J) \'Mangga\', sum(K) \'Tomat\', sum(L) \'Alpukat\', sum(M) \'Jambu\', sum(N) \'Total botol\', sum(R) \'Uang (Rp)\'"; 1); "Belum ada pesanan")');
  r.getRange('A3:H3').setFontWeight('bold');
  r.getRange('A4:A').setNumberFormat('ddd, dd mmm yyyy');
  r.getRange('H4:H').setNumberFormat('#,##0');
  r.setColumnWidth(1, 150);

  const j = ss.getSheetByName('Penjualan') || ss.insertSheet('Penjualan');
  j.getRange('A1').setValue('Penjualan per hari (di luar pesanan Batal)').setFontWeight('bold');
  j.getRange('A3').setFormula('=IFERROR(QUERY(Pesanan!A1:T; "select toDate(B), count(A), sum(N), sum(R) where A is not null and T <> \'Batal\' group by toDate(B) order by toDate(B) desc label toDate(B) \'Tanggal pesan\', count(A) \'Pesanan\', sum(N) \'Botol\', sum(R) \'Omzet (Rp)\'"; 1); "Belum ada pesanan")');
  [['Total pesanan', '=COUNTIFS(Pesanan!A2:A; "?*"; Pesanan!T2:T; "<>Batal")'],
    ['Total botol', '=SUMIFS(Pesanan!N2:N; Pesanan!T2:T; "<>Batal")'],
    ['Omzet (Rp)', '=SUMIFS(Pesanan!R2:R; Pesanan!T2:T; "<>Batal")'],
    ['Sudah lunas (Rp)', '=SUMIFS(Pesanan!R2:R; Pesanan!T2:T; "<>Batal"; Pesanan!W2:W; TRUE)'],
    ['Belum lunas (Rp)', '=G5-G6']].forEach((x, i) => {
    j.getRange(3 + i, 6).setValue(x[0]);
    j.getRange(3 + i, 7).setFormula(x[1]).setNumberFormat('#,##0').setFontWeight('bold');
  });
  j.getRange('A3:D3').setFontWeight('bold');
  j.getRange('A4:A').setNumberFormat('ddd, dd mmm yyyy');
  j.getRange('D4:D').setNumberFormat('#,##0');
  j.setColumnWidth(1, 150); j.setColumnWidth(6, 150);
}

/* ---------- Alat bantu ---------- */
const buku = () => SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET'));
const jawab = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const tolak = (ket, lain) => Object.assign({ ok: false, ket: ket }, lain || {});
const tgl = d => Utilities.formatDate(d, ZONA, 'yyyy-MM-dd');
const nomorHari = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const teks = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, n);
// Mencegah isian pembeli terbaca sebagai rumus di Sheet
const amanSel = s => /^[=+\-@]/.test(s) ? "'" + s : s;
// Jam yang diketik langsung di Sheet terbaca sebagai waktu, bukan tulisan
const jamTeks = v => v instanceof Date ? Utilities.formatDate(v, ZONA, 'HH:mm') : String(v);
const rupiah = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
const benar = v => v === true || /^(ya|true|1)$/i.test(String(v).trim());

function bacaToko(ss) {
  const a = {};
  ATUR.forEach(x => a[x[0]] = x[1]);
  ss.getSheetByName('Pengaturan').getDataRange().getValues().slice(1).forEach(r => { if (r[0]) a[String(r[0]).trim()] = r[1]; });
  const angka = (v, d) => { const n = Number(v); return isFinite(n) && n >= 0 ? n : d; };
  const dua = k => { const p = String(a[k]).split(';').map(x => angka(x.replace(/[^\d]/g, ''), 0)); return [p[0] || 0, p[1] || 0]; };
  const t = { harga: {}, ada: {}, adaPO: {} };
  ss.getSheetByName('Menu').getDataRange().getValues().slice(1).forEach(r => {
    const k = String(r[0]).trim();
    if (!RASA.some(x => x[0] === k)) return;
    t.harga[k] = angka(r[2], 10000); t.ada[k] = benar(r[3]); t.adaPO[k] = benar(r[4]);
  });
  t.online = benar(a.buka_online); t.po = benar(a.buka_po);
  t.poMin = Math.max(0, angka(a.po_minimal_hari, 2)); t.poMaks = Math.max(t.poMin, angka(a.po_maksimal_hari, 30));
  t.tempat = String(a.tempat_ambil).split(';').map(x => x.trim()).filter(String);
  t.maks = Math.max(1, angka(a.maksimal_botol, 50));
  t.pengumuman = teks(a.pengumuman, 200);
  t.wa = String(a.wa_toko).replace(/\D/g, '').replace(/^0/, '62');
  t.diskon = [dua('diskon_melon'), dua('diskon_mangga'), dua('diskon_alpukat')];
  t.diskonGame = angka(a.diskon_game, 1000);
  t.hariIni = tgl(new Date());
  return { toko: t, email: String(a.email_notifikasi).split(/[,;\s]+/).filter(x => x.indexOf('@') > 0).join(','), tg: { token: String(a.telegram_token).trim(), chat: String(a.telegram_chat).trim() } };
}

/* ---------- Notif HP lewat Telegram ---------- */
function telegram(tg, cara, isi) {
  const r = UrlFetchApp.fetch(`https://api.telegram.org/bot${tg.token}/${cara}`, { method: 'post', contentType: 'application/json', payload: JSON.stringify(isi || {}), muteHttpExceptions: true });
  return JSON.parse(r.getContentText());
}
// Jalankan setelah token diisi, bot dimasukkan ke grup, dan ada yang mengetik /mulai di grup itu
function sambungkanTelegram() {
  const ui = SpreadsheetApp.getUi(), ss = SpreadsheetApp.getActiveSpreadsheet(), { tg } = bacaToko(ss);
  if (!tg.token) return ui.alert('Isi dulu telegram_token di lembar Pengaturan.');
  const r = telegram(tg, 'getUpdates');
  if (!r.ok) return ui.alert('Token ditolak Telegram. Salin ulang dari @BotFather.');
  const chat = r.result.map(x => (x.message || x.my_chat_member || {}).chat).filter(Boolean).reverse();
  const c = chat.find(x => x.type !== 'private') || chat[0];
  if (!c) return ui.alert('Belum ada pesan. Masukkan bot ke grup, ketik /mulai di grup itu, lalu jalankan lagi.');
  const nama = c.title || c.first_name || 'chat ini';
  if (ui.alert(`Kirim notif pesanan ke "${nama}"?`, ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  const s = ss.getSheetByName('Pengaturan'), i = s.getDataRange().getValues().findIndex(x => x[0] === 'telegram_chat');
  if (i < 0) s.appendRow(['telegram_chat', "'" + c.id, '']); else s.getRange(i + 1, 2).setNumberFormat('@').setValue(String(c.id));
  telegram({ token: tg.token }, 'sendMessage', { chat_id: c.id, text: 'Tersambung. Pesanan Math Juice akan masuk ke sini.' });
  ui.alert(`Tersambung ke "${nama}". Cek HP kamu.`);
}
function cobaNotif() {
  const { email, tg } = bacaToko(SpreadsheetApp.getActiveSpreadsheet());
  const h = kabari(email, tg, 'Percobaan notif Math Juice', ['Kalau ini terbaca, notifnya sudah jalan.'], '');
  SpreadsheetApp.getUi().alert(h.length ? 'Terkirim lewat: ' + h.join(', ') : 'Belum ada yang terkirim. Isi email_notifikasi atau sambungkan Telegram dulu.');
}
// Gagal mengirim notif tidak boleh menggagalkan pesanan
function kabari(email, tg, judul, baris, wa) {
  const terkirim = [];
  if (tg.token && tg.chat) try {
    const tombol = wa ? { inline_keyboard: [[{ text: 'Chat pembeli', url: 'https://wa.me/' + wa }]] } : undefined;
    const r = telegram(tg, 'sendMessage', { chat_id: tg.chat, text: [judul, ''].concat(baris).join('\n'), reply_markup: tombol, disable_web_page_preview: true });
    if (r.ok) terkirim.push('Telegram'); else console.error(r.description);
  } catch (x) { console.error(x); }
  if (email) try {
    MailApp.sendEmail(email, judul, baris.concat(wa ? ['', 'Chat pembeli: https://wa.me/' + wa] : []).join('\n'));
    terkirim.push('email');
  } catch (x) { console.error(x); }
  return terkirim;
}

/* ---------- Voucher: rumusnya sama dengan inti.js ---------- */
const HRF = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
function cekAngka(s) {
  let h = 5381;
  for (const c of 'jus' + s + Utilities.formatDate(new Date(), ZONA, 'yyyy')) h = (h * 33 ^ c.charCodeAt(0)) >>> 0;
  return HRF[h & 31] + HRF[(h >>> 7) & 31];
}
function nilaiVoucher(kode, t) {
  const k = String(kode).toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^MJ/, '');
  if (k.length !== 8 || [...k].some(c => HRF.indexOf(c) < 0) || cekAngka(k.slice(0, 6)) !== k.slice(6)) return null;
  if (HRF.indexOf(k[1]) !== nomorHari(t.hariIni) % 32) return null;
  const i = HRF.indexOf(k[0]) % 7;
  return { kode: 'MJ-' + k, nilai: i === 6 ? t.diskonGame : t.diskon[i >> 1][i & 1] };
}
function voucherTerpakai(ss, kode) {
  const s = ss.getSheetByName('Voucher'), n = s.getLastRow();
  return n > 1 && s.getRange(2, 1, n - 1, 1).getValues().some(r => r[0] === kode);
}

/* ---------- Dibuka dari situs ---------- */
function doGet(e) {
  try {
    const q = (e && e.parameter) || {}, ss = buku(), t = bacaToko(ss).toko;
    if (q.aksi === 'status') return jawab(cekStatus(ss, q));
    if (q.aksi === 'voucher') {
      const v = nilaiVoucher(q.kode || '', t);
      return jawab(v ? { ok: true, nilai: v.nilai, terpakai: voucherTerpakai(ss, v.kode) } : tolak('Kode tidak dikenal atau bukan untuk hari ini.'));
    }
    return jawab({ ok: true, toko: t });
  } catch (x) { console.error(x); return jawab(tolak('Toko sedang tidak bisa dihubungi. Coba lagi sebentar.')); }
}
function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return jawab(tolak('Data tidak terbaca.')); }
  const kunci = LockService.getScriptLock();
  try { kunci.waitLock(15000); } catch (x) { return jawab(tolak('Sedang ramai. Coba kirim lagi sebentar.')); }
  try {
    const ss = buku();
    if (d.aksi === 'pesan') {
      const h = terimaPesanan(ss, d);
      kunci.releaseLock(); // pembeli berikutnya tidak perlu menunggu notif terkirim
      if (h.kabar) kabari(...h.kabar);
      delete h.kabar;
      return jawab(h);
    }
    if (d.aksi === 'pakaiVoucher') return jawab(pakaiVoucher(ss, d));
    return jawab(tolak('Permintaan tidak dikenal.'));
  } catch (x) { console.error(x); return jawab(tolak('Pesanan belum tersimpan. Coba kirim lagi.')); }
  finally { kunci.releaseLock(); }
}

function pakaiVoucher(ss, d) {
  const v = nilaiVoucher(d.kode || '', bacaToko(ss).toko);
  if (!v) return tolak('Kode tidak dikenal atau bukan untuk hari ini.');
  if (voucherTerpakai(ss, v.kode)) return tolak('Voucher ini sudah dipakai.');
  ss.getSheetByName('Voucher').appendRow([v.kode, new Date(), v.nilai, 'Kasir booth']);
  return { ok: true, nilai: v.nilai };
}

function terimaPesanan(ss, d) {
  if (d.situs) return tolak('Pesanan ditolak.'); // kolom jebakan untuk robot
  const { toko: t, email, tg } = bacaToko(ss), s = ss.getSheetByName('Pesanan'), k = n => KOLOM.indexOf(n);
  const id = teks(d.id, 40), baris = s.getLastRow();
  // Kiriman yang sama (misalnya sinyal putus lalu dikirim ulang) tidak dicatat dua kali
  if (id && baris > 1) {
    const lama = s.getRange(2, 1, baris - 1, KOLOM.length).getValues().find(r => r[k('ID')] === id);
    if (lama) return { ok: true, no: lama[0], total: lama[k('Total')], ulang: true };
  }
  const po = d.jenis === 'po';
  if (!po && d.jenis !== 'online') return tolak('Pilih dulu: buat hari ini atau PO.');
  if (po ? !t.po : !t.online) return tolak(po ? 'PO sedang ditutup.' : 'Pesanan untuk hari ini sedang ditutup.', { toko: t });

  let tanggal = t.hariIni;
  if (po) {
    tanggal = teks(d.tanggal, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) return tolak('Isi tanggal ambilnya.');
    const beda = nomorHari(tanggal) - nomorHari(t.hariIni);
    if (!(beda >= t.poMin && beda <= t.poMaks)) return tolak(`PO bisa diambil ${t.poMin} sampai ${t.poMaks} hari dari sekarang.`);
  }
  const nama = teks(d.nama, 40), wa = String(d.wa || '').replace(/\D/g, '').replace(/^0/, '62').replace(/^8/, '628');
  if (nama.length < 2) return tolak('Isi nama kamu.');
  if (!/^628\d{7,12}$/.test(wa)) return tolak('Nomor WhatsApp belum benar. Contoh: 081234567890.');
  const tempat = t.tempat.length ? t.tempat.find(x => x === d.tempat) : 'Sesuai kesepakatan';
  if (!tempat) return tolak('Pilih tempat ambilnya.');

  const isi = RASA.map(([r, n]) => ({ r, n, q: Math.floor(Number((d.isi || {})[r]) || 0) }));
  if (isi.some(x => x.q < 0)) return tolak('Jumlah botol belum benar.');
  const botol = isi.reduce((a, x) => a + x.q, 0);
  if (botol < 1) return tolak('Pilih minimal satu botol.');
  if (botol > t.maks) return tolak(`Maksimal ${t.maks} botol per pesanan. Untuk lebih banyak, hubungi kami langsung.`);
  const habis = isi.find(x => x.q > 0 && !(po ? t.adaPO : t.ada)[x.r]);
  if (habis) return tolak(`${habis.n} sedang tidak tersedia. Ganti rasa lain.`, { toko: t });
  const sub = isi.reduce((a, x) => a + x.q * t.harga[x.r], 0);

  let v = null;
  if (d.voucher) {
    v = nilaiVoucher(d.voucher, t);
    if (!v) return tolak('Voucher ini tidak berlaku hari ini. Kirim lagi tanpa voucher.', { voucherGagal: true });
    if (voucherTerpakai(ss, v.kode)) return tolak('Voucher ini sudah dipakai. Kirim lagi tanpa voucher.', { voucherGagal: true });
  }
  const potong = v ? Math.min(v.nilai, sub) : 0, total = sub - potong;
  if (d.total !== undefined && Number(d.total) !== total) return tolak('Harganya baru berubah. Cek lagi totalnya, lalu kirim ulang.', { toko: t });

  const c = CacheService.getScriptCache(), kc = 'wa' + wa, kali = Number(c.get(kc) || 0);
  if (kali >= 5) return tolak('Sudah 5 pesanan dari nomor ini dalam satu jam. Hubungi kami langsung ya.');

  const p = PropertiesService.getScriptProperties(), urut = 'URUT' + t.hariIni, n = Number(p.getProperty(urut) || 0) + 1;
  const no = 'P' + t.hariIni.slice(8, 10) + t.hariIni.slice(5, 7) + '-' + String(n).padStart(3, '0');
  const bayar = d.bayar === 'qris' ? 'QRIS' : 'Tunai saat ambil';
  const jam = /^\d{2}:\d{2}$/.test(d.jam || '') ? d.jam : '', cat = teks(d.catatan, 240);
  s.appendRow([no, new Date(), po ? 'PO' : 'Hari ini', Utilities.parseDate(tanggal, ZONA, 'yyyy-MM-dd'), jam && "'" + jam, amanSel(tempat), amanSel(nama), wa, ...isi.map(x => x.q),
    botol, sub, v ? v.kode : '', potong, total, bayar, 'Baru', amanSel(cat), `=HYPERLINK("https://wa.me/${wa}";"Chat")`, false, id]);
  s.getRange(s.getLastRow(), k('Lunas') + 1).insertCheckboxes(); // centang kalau uangnya sudah masuk
  if (v) ss.getSheetByName('Voucher').appendRow([v.kode, new Date(), v.nilai, no]);
  p.setProperty(urut, String(n)); c.put(kc, String(kali + 1), 3600);
  p.getKeys().filter(x => x.startsWith('URUT') && x !== urut).forEach(x => p.deleteProperty(x));

  const kabar = [email, tg, `${po ? 'PO baru' : 'Pesanan baru'} ${no}: ${botol} botol, Rp${rupiah(total)}`,
    [isi.filter(x => x.q).map(x => `${x.q} botol ${x.n}`).join(', '), `Ambil: ${Utilities.formatDate(Utilities.parseDate(tanggal, ZONA, 'yyyy-MM-dd'), ZONA, 'dd/MM/yyyy')}${jam ? ' jam ' + jam : ''}, ${tempat}`,
      `Bayar: ${bayar}`, `Pemesan: ${nama}`].concat(cat ? ['Catatan: ' + cat] : []), wa];
  return { ok: true, no, total, potong, tanggal, jam, tempat, bayar, kabar };
}

function cekStatus(ss, q) {
  const no = teks(q.no, 12).toUpperCase(), akhir = String(q.akhir || '').replace(/\D/g, '');
  if (!/^P\d{4}-\d{3,}$/.test(no) || akhir.length !== 4) return tolak('Isi nomor pesanan dan 4 angka terakhir WhatsApp.');
  const c = CacheService.getScriptCache(), kc = 'st' + no, kali = Number(c.get(kc) || 0);
  if (kali >= 10) return tolak('Terlalu banyak percobaan. Coba lagi 15 menit lagi.');
  const s = ss.getSheetByName('Pesanan'), n = s.getLastRow(), k = x => KOLOM.indexOf(x);
  const r = n > 1 && s.getRange(2, 1, n - 1, KOLOM.length).getValues().reverse().find(x => x[0] === no && String(x[k('WhatsApp')]).slice(-4) === akhir);
  if (!r) { c.put(kc, String(kali + 1), 900); return tolak('Pesanan tidak ditemukan. Cek lagi nomornya.'); }
  return { ok: true, no, status: r[k('Status')], jenis: r[k('Jenis')], tanggal: tgl(new Date(r[k('Tanggal ambil')])), jam: jamTeks(r[k('Jam')]), tempat: r[k('Tempat')],
    total: r[k('Total')], bayar: r[k('Bayar')], lunas: benar(r[k('Lunas')]), isi: RASA.map(([a, b]) => [b, Number(r[k(b)]) || 0]).filter(x => x[1]) };
}
