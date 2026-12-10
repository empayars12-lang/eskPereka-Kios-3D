# Pereka Kios 3D — App Desktop (.exe)

## Isi folder
| Fail / folder | Fungsi |
|---|---|
| `app/index.html` | App anda (v9). Semua perpustakaan three.js disimpan dalam `app/vendor/`, jadi app berjalan **tanpa internet**. |
| `main.js` | Tetingkap app, menu, dialog **Simpan fail**, dan **kemas kini automatik**. |
| `preload.js` | Jambatan selamat antara HTML dan Windows (simpan fail, versi, kemas kini). |
| `package.json` | Nama app, versi, tetapan pemasang `.exe`. |
| `.github/workflows/build.yml` | GitHub bina `.exe` secara automatik & terbitkan kemas kini. |
| `build/icon.png` | Ikon app (tukar dengan logo anda, saiz 512×512 atau 1024×1024). |

## Apa yang baharu dalam v9
- **📸 Simpan PNG kini lutsinar secara lalai.** Tiada latar, hanya kios + bayang lembut di lantai. Pilihan tambahan: *potong tepi* (buang ruang kosong) dan *bayang*.
- **🧪 Uji Render (kekunci U).** Tukar semua bahan kepada bahan fizikal sebenar: besi tarik (brushed), zink bergalvani, ACP berkilat (clearcoat), akrilik, kayu bervarnis, kaca, cetakan vinyl dan muka lightbox yang menyala. Gambar dihimpun daripada 16–256 sampel untuk bayang lembut dan tepi licin. Latar boleh lutsinar, putih atau langit.
- **Simpan fail** dalam `.exe` membuka dialog Windows "Save As".
- **Butang ⟳ Semak kemas kini** dan semakan automatik setiap kali app dibuka.

## A. Projek lama dari versi web
App `.exe` mempunyai storan sendiri. Untuk bawa projek lama, buka versi web, tekan **Salin JSON** atau **Muat turun fail**, kemudian buka fail itu dalam app `.exe`.

## B. Pemasang .exe yang boleh kemas kini sendiri (sekali sahaja setup)
1. Buat akaun GitHub (percuma), kemudian buat repo baharu bernama **`pereka-kios-3d`**.
2. Dalam `package.json`, tukar `"owner": "NAMA-GITHUB-ANDA"` kepada nama pengguna GitHub anda.
3. Muat naik semua fail dalam folder ini ke repo tersebut (tidak termasuk `node_modules` dan `dist`).
4. Di GitHub, buka tab **Actions → Bina Pereka Kios 3D (.exe) → Run workflow**.
5. Tunggu ±5 minit. GitHub akan bina `Pereka-Kios-3D-Setup-1.0.0.exe` dan terbitkannya dalam **Releases** sebagai `v1.0.0`.
6. Muat turun dan pasang `.exe` itu pada komputer staf.

> Windows mungkin memaparkan "Windows protected your PC" kerana app belum ditandatangani. Klik **More info → Run anyway**.

## C. Keluarkan kemas kini kepada semua pengguna
1. Ubah `app/index.html` (atau ganti dengan versi baharu anda). Ini boleh dibuat terus dalam laman GitHub (ikon ✏️).
2. Naikkan versi dalam `package.json`, contohnya `"version": "1.0.1"`.
3. Tekan **Actions → Run workflow** sekali lagi. Jika guna Git, push tag: `git tag v1.0.1 && git push origin v1.0.1`.
4. GitHub bina `.exe` baharu secara automatik. Kemudian, setiap app yang sudah dipasang akan:
   - mengesan versi baharu semasa dibuka (atau bila anda tekan ⟳),
   - memuat turunnya di latar belakang,
   - bertanya **"Mula semula sekarang"**. Kemas kini juga dipasang sendiri bila app ditutup.

Projek yang disimpan (Simpan / localStorage) **kekal** selepas kemas kini.

## D. Bina sendiri di komputer Windows (pilihan)
Pasang [Node.js](https://nodejs.org) versi 20 ke atas, kemudian jalankan arahan ini dalam folder ini:
```
npm install
npm start          # buka app untuk diuji
npm run dist       # hasilkan dist/Pereka-Kios-3D-Setup-x.y.z.exe
```
