# Panduan memasang situs Math Juice

Situsnya dari GitHub. Pesanan masuk ke Google Sheet lewat Apps Script. Keduanya gratis.

## 1. Siapkan Google Sheet (sekali saja)

1. Buat Google Sheet baru, beri nama `Pesanan Math Juice`.
2. Buka **Ekstensi > Apps Script**. Hapus isinya, tempel seluruh isi `apps-script/Kode.gs`, lalu simpan.
3. Di bilah atas pilih fungsi **siapkan**, tekan **Jalankan**, lalu izinkan aksesnya. Google menampilkan peringatan karena skrip ini buatanmu sendiri: pilih **Lanjutan**, lalu **Buka**.
4. Kembali ke Sheet. Sekarang ada lembar **Pesanan, Menu, Pengaturan, Voucher, Rekap, Penjualan**.
5. Di Apps Script tekan **Deploy > New deployment**, pilih jenis **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Tekan **Deploy**, lalu salin alamat yang berakhiran `/exec`.
7. Coba buka alamat itu di browser. Kalau muncul tulisan `"ok":true`, sudah benar.

### Notif ke HP lewat Telegram (gratis)

1. Di Telegram, buka **@BotFather**, kirim `/newbot`, lalu ikuti petunjuknya. Salin token yang diberikan.
2. Di Sheet, lembar **Pengaturan**, tempel token itu di baris `telegram_token`.
3. Buat grup Telegram tim, masukkan bot tadi, lalu ketik `/mulai` di grup itu.
4. Di Sheet pilih menu **Math Juice > Sambungkan Telegram**, lalu **Coba kirim notif**.

Token itu seperti kunci. Simpan hanya di Sheet, jangan ditaruh di GitHub atau grup umum.

Mau lewat email saja? Isi `email_notifikasi`. Bisa beberapa alamat, pisahkan dengan koma.

## 2. Sambungkan ke situs

Buka `pengaturan.js`, tempel alamat tadi:

```js
api: "https://script.google.com/macros/s/.../exec",
```

## 3. Unggah ke GitHub

1. Buat repositori baru di https://repo.new, beri nama `math-juice`, pilih **Public**.
2. Tekan **uploading an existing file**, seret semua isi folder ini (bukan foldernya), lalu **Commit changes**.
3. Buka **Settings > Pages**. Source: **Deploy from a branch**. Branch: **main**, folder **/(root)**. Tekan **Save**.
4. Tunggu beberapa menit. Situsnya ada di `https://npajar99-lang.github.io/math-juice/`.

Kalau nanti mau pindah ke Cloudflare Pages, sambungkan repositori yang sama. Build command kosong, output `/`.

## Dipakai sehari-hari

| Mau apa | Di mana |
| --- | --- |
| Lihat pesanan masuk | Lembar **Pesanan**. Tekan **Chat** untuk menghubungi pembeli |
| Ubah status | Kolom **Status**. Pembeli melihatnya di Cek pesanan |
| Tandai sudah dibayar | Centang kolom **Lunas** setelah uangnya masuk. Situs tidak bisa mengeceknya otomatis |
| Tahu berapa botol yang harus dibuat | Lembar **Rekap**, dikelompokkan per tanggal ambil |
| Ganti harga atau tandai habis | Lembar **Menu** |
| Buka/tutup PO, jarak hari PO, tempat ambil, pengumuman | Lembar **Pengaturan** |
| Lihat omzet dan botol terjual per hari | Lembar **Penjualan**, terisi otomatis |
| Dapat notif tiap ada pesanan | Telegram atau email, lihat bagian 1 |
| Kasir mengecek voucher di booth | Tombol gerigi di situs, buat PIN, lalu Cek voucher |

## Tambahan

- **QRIS:** sudah terpasang di `aset/qris.jpg` (atas nama Math Juice). Kodenya statis, jadi pembeli mengetik nominalnya sendiri. Cocokkan dengan mutasi GoPay Merchant sebelum mencentang Lunas.
- **Foto Tegalega:** simpan di folder `foto/` sebagai `tegalega-1.jpg`, `tegalega-2.jpg`, dan seterusnya.
- **Kalau Kode.gs diubah:** **Deploy > Manage deployments > Edit > New version > Deploy**. Alamatnya tetap sama.
- Lembar Pesanan berisi nama dan nomor WhatsApp pembeli. Bagikan Sheet-nya hanya ke tim, jangan ke "siapa saja yang punya tautan".
