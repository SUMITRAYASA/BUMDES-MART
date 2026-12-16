# BUMDes Bondalem Mart — Aplikasi Katalog & Pemesanan WhatsApp

Aplikasi web katalog kebutuhan rumah tangga modern dengan desain POS 3-zona (warna Emerald Green), pemilihan satuan **Pcs / Karton**, keranjang belanja interaktif, modal formulir data pembeli saat tombol **Pesan** diklik, serta fitur **Import Massal CSV** untuk ratusan hingga ribuan produk.

## Struktur Folder Project

```text
BUMDes-Bondalem-Mart/
├── index.html            # Halaman utama aplikasi web
├── css/
│   └── style.css         # Gaya tampilan modern & responsif
├── js/
│   ├── data.js           # Data katalog produk default & pengaturan toko
│   └── app.js            # Logika pencarian, keranjang, checkout WA & import CSV
├── template-produk.csv   # Contoh file CSV untuk unggah produk massal
└── README.md             # Panduan penggunaan
```

## Cara Menjalankan di Komputer

1. Ekstrak file `BUMDes-Bondalem-Mart.zip`.
2. Buka folder `BUMDes-Bondalem-Mart`, lalu klik ganda file **`index.html`** untuk langsung membukanya di browser (atau jalankan menggunakan Live Server di VS Code).

## Cara Mengganti Nomor WhatsApp Tujuan

1. Buka aplikasi di browser.
2. Klik ikon **Pengaturan (Gerigi)** di pojok kiri bawah.
3. Pada tab **Pengaturan WhatsApp & Toko**, masukkan nomor WhatsApp admin penerima pesanan dengan format kode negara `62` (contoh: `6281234567890`).
4. Klik **Simpan Pengaturan**.
