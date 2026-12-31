/* Pengaturan toko. Setelah Apps Script terpasang, cukup isi "api". Harga, stok, diskon,
   dan jadwal PO lalu diatur dari Google Sheet, bukan dari sini. */
window.PENGATURAN = {
  // Alamat web app dari Apps Script, contoh "https://script.google.com/macros/s/AKfy.../exec"
  // Selama kosong, pesanan dikirim lewat WhatsApp atau DM Instagram.
  api: "https://script.google.com/macros/s/AKfycbwXn4mTYaiIHxFr6GcNETVUKpaeh-ro_3Cu16almzVcZRocRz0hbNwgAMRrsEQ7qm8oUg/exec",

  wa: "",                 // nomor WhatsApp toko, contoh "6281234567890"
  ig: "juice.math",

  // Dipakai hanya kalau "api" kosong
  harga: { melon: 10000, mangga: 10000, tomat: 10000, alpukat: 10000, jambu: 10000 },
  ada:   { melon: true,  mangga: true,  tomat: true,  alpukat: true,  jambu: true },
  tempat: ["ITB Ganesha", "ITB Jatinangor"],
  diskon: [[500, 1000], [750, 1500], [1250, 2500]],   // kuis: [2 benar, 3 benar]
  diskonGame: 1000                                    // menang satu game
};
