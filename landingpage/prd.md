# PRD - Pizza Hut Indonesia (Customer & Admin)

## 1. Overview
### Product Name
Pizza Hut Indonesia - Customer & Admin Single Page Application

### Purpose
Halaman web Pizza Hut dengan tampilan Customer dan Admin dalam satu file (index.html). Customer wajib login sebelum memesan. Admin hanya bisa mengelola menu dan melihat pesanan.

## 2. Login
- **Customer:** Nama + Nomor HP
- **Admin:** Email (admin@pizzahut.co.id) + Password (admin123)
- Keduanya bisa logout

## 3. Customer Features
- Login wajib sebelum akses halaman
- Lihat menu berdasarkan kategori (Pizza, Pasta, Chicken, Snack, Drinks, Dessert) - **tanpa Rice**
- Tambah ke keranjang, checkout, pilih pembayaran (QRIS, DANA, GoPay)
- Lihat rincian pembayaran setelah checkout (Order ID, total, metode bayar)
- Lacak pesanan dengan Order ID + Nomor HP

## 4. Admin Features
- Login terpisah dengan email + password
- Dashboard: statistik (total produk, pesanan, pendapatan)
- Kelola Menu: tambah, edit, hapus produk (tabel)
- Pesanan Masuk: lihat semua pesanan pelanggan (tabel)
- **Tidak bisa membeli** - hanya melihat data
- Tombol "Kembali ke Toko" dan Logout

## 5. Tech Stack
- HTML5, CSS3, Vanilla JavaScript
- localStorage untuk persistence
- Emoji sebagai gambar produk

## 6. Files
```
landingpage/
├── index.html  # Customer + Admin views
├── style.css   # Customer (merah/putih) + Admin (dark dashboard)
├── script.js   # Semua logic
└── prd.md
```

## 7. Business Rules
- Customer wajib login sebelum memesan
- Admin tidak bisa membeli
- Login customer dan admin berbeda
- Kategori: Pizza, Pasta, Chicken, Snack, Drinks, Dessert (tanpa Rice)
- Pembayaran: QRIS, DANA, GoPay
- Rincian pembayaran ditampilkan sebelum tracking
