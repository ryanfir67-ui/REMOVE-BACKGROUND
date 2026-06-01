# FotoKilat - Web Ubah Background & Ukuran Pas Foto

Fitur:
- Upload foto dari browser
- Hapus background otomatis
- Ganti background merah, biru, putih, abu, atau warna custom
- Ukuran 2x3, 3x4, 4x6, 6x8 cm
- Pilihan kualitas 100/200/300 DPI
- Download PNG

## Cara pakai lokal
Cukup buka `index.html` di browser. Agar library background removal lancar, jalankan lewat server lokal:

```bash
npx serve .
```

## Cara publish gratis paling mudah
### Netlify
1. Buka https://app.netlify.com/drop
2. Drag folder project ini atau file ZIP
3. Tunggu selesai, link website langsung jadi

### Vercel
1. Login ke https://vercel.com
2. New Project
3. Upload/import folder ini
4. Deploy

### GitHub Pages
Upload semua file ke repository GitHub, lalu aktifkan Pages dari Settings > Pages.

## Catatan
Fitur hapus background memakai library dari CDN, jadi website membutuhkan internet saat digunakan.
