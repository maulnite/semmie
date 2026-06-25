# SEMMIE App Prototype

SEMMIE App Prototype adalah prototipe aplikasi digital untuk mendukung proses pemesanan produk SEMMIE, pencatatan pesanan, pembayaran QRIS, pelacakan status pesanan, edukasi *food waste sustainability*, *impact tracking*, *eco points*, dan pengumpulan *feedback* pelanggan.

SEMMIE sendiri merupakan inovasi produk mie yang memanfaatkan kulit semangka sebagai komponen *upcycled* dalam formulasi produk. Aplikasi ini dikembangkan sebagai MVP pendukung bisnis, bukan sebagai sistem final produksi.

## Fitur Utama

* **Product Catalog**
  Menampilkan daftar produk SEMMIE, seperti SEMMIE Mie Goreng dan SEMMIE Chili Oil.

* **Cart & Checkout**
  Mendukung proses pemilihan produk, penambahan ke keranjang, dan checkout pesanan.

* **Delivery / Pick Up Option**
  Memberikan pilihan metode penerimaan pesanan, baik melalui delivery maupun pick up.

* **QRIS Payment Flow**
  Menampilkan simulasi alur pembayaran menggunakan QRIS.

* **Order Tracking**
  Menampilkan status pesanan mulai dari pembayaran berhasil, pesanan diproses, hingga pesanan diterima.

* **Impact Tracker**
  Menampilkan estimasi kontribusi pemanfaatan kulit semangka berdasarkan pembelian produk.

* **Eco Points & Badge**
  Memberikan pengalaman interaktif melalui poin dan badge sebagai bentuk apresiasi terhadap pembelian produk berkelanjutan.

* **Learn Sustainability**
  Menyediakan konten edukasi mengenai food waste, upcycled food, dan konsumsi berkelanjutan.

* **Rating & Feedback**
  Mendukung pengumpulan feedback pelanggan untuk evaluasi produk dan layanan.

## Tech Stack

* React
* Vite
* Tailwind CSS
* ShadCN UI
* Lucide React Icons

## Struktur Project

```bash
.
├── src
│   ├── app
│   │   ├── App.tsx
│   │   └── components
│   ├── imports
│   ├── styles
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── README.md
```

## Cara Menjalankan Project

Pastikan Node.js sudah terinstall.

Install dependencies:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Build project:

```bash
npm run build
```

## Catatan Prototype

Aplikasi ini masih berada pada tahap prototype/MVP. Beberapa fitur seperti pembayaran QRIS, order tracking, impact tracker, eco points, dan data pengguna masih berupa simulasi antarmuka untuk menggambarkan alur bisnis SEMMIE.

Pengembangan lanjutan dapat mencakup integrasi backend, database, autentikasi pengguna, sistem pembayaran nyata, manajemen pesanan, dashboard admin, serta perhitungan impact berbasis data transaksi aktual.

## Tujuan Pengembangan

Prototype ini dibuat untuk menunjukkan bagaimana SEMMIE dapat mengintegrasikan produk pangan berkelanjutan dengan dukungan teknologi digital. Aplikasi berperan sebagai sistem pendukung untuk meningkatkan akses pemesanan, memperkuat edukasi sustainability, mencatat impact, dan meningkatkan keterlibatan pelanggan.
