# FAVO · Prototype Web (uji kegunaan)

Versi web yang bisa langsung dicoba dari desain Figma FAVO (mode **Penggemar** dan **Pengelola**).
Dibuat tanpa build step: cukup HTML, CSS, dan JavaScript biasa, jadi tidak perlu Node.js.

## Mencoba di laptop
- Klik dua kali `index.html` untuk membukanya di browser, **atau**
- Jalankan server kecil dari folder ini: `python -m http.server 5173` lalu buka http://localhost:5173

Di layar lebar, prototype tampil dalam bingkai HP dengan panel samping untuk:
- memilih mode (Penggemar / Pengelola),
- melompat langsung ke layar tertentu,
- memulai ulang.

Di HP, prototype tampil layar penuh.

## Deploy ke Vercel lewat GitHub
1. Buat repository baru di GitHub (mis. `favo-prototype`), boleh **Public** atau **Private**.
2. Di folder ini, jalankan:
   ```
   git init
   git add .
   git commit -m "FAVO prototype web"
   git branch -M main
   git remote add origin https://github.com/<username>/favo-prototype.git
   git push -u origin main
   ```
3. Buka https://vercel.com → **Add New… → Project** → pilih repository tadi → **Deploy**.
   - Framework Preset: **Other** (tidak ada build command, output directory biarkan kosong/root).
4. Setelah selesai, Vercel memberi link seperti `https://favo-prototype.vercel.app`. Bagikan link ini ke responden.
5. Setiap kali kamu `git push`, Vercel otomatis memperbarui link yang sama.

## Link langsung ke layar tertentu
Setiap layar punya alamat sendiri, berguna untuk memulai tugas tes dari titik tertentu:
- Penggemar: `/#/f01` (sambutan), `/#/f04` (beranda), `/#/f11a` (pesan cheki), `/#/f21` (tiket saya)
- Pengelola: `/#/m1` (beranda grup), `/#/m4` (event), `/#/m7` (antrean), `/#/m14` (dasbor)

## Struktur
```
index.html          bingkai HP + panel samping
css/app.css         token warna & komponen (sama dengan Figma)
js/ui.js            helper komponen (tombol, chip, kartu, navbar, maskot, QR …)
js/app.js           router (#/id) dan interaksi umum (sheet, stepper, toggle, toast)
js/data.js          data contoh
js/screens/*.js     layar penggemar (fan-a, fan-b) dan pengelola (manager)
```
