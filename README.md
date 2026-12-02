# LUDEVICA

Website katalog parfum berbahasa Indonesia. Lima halaman HTML statis menggunakan CSS responsif, foto lokal, dan JavaScript opsional untuk Google Analytics 4. Semua file website siap disajikan dari folder public.

## Menjalankan di komputer

1. Ekstrak ZIP, buka folder ludevica, lalu buka terminal di folder yang berisi vercel.json.
2. Dengan Python 3 terpasang, jalankan perintah berikut di Windows.

   ```sh
   py -m http.server 8000 --bind 127.0.0.1 --directory public
   ```

   Di macOS atau Linux, gunakan perintah berikut.

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1 --directory public
   ```

3. Buka http://localhost:8000 di browser. Gunakan Ctrl+C untuk menghentikan server.

## GitHub dan Vercel

1. Buat repository GitHub kosong, misalnya ludevica-website. Di halaman repository gunakan **uploading an existing file** atau **Add file → Upload files**. Seret folder public beserta README.md dan vercel.json ke halaman unggah, lalu pilih **Commit changes**. Folder public dan vercel.json harus terlihat langsung di halaman utama repository. Unggah isi hasil ekstraksi.
2. Di Vercel pilih **Add New → Project**, hubungkan GitHub, beri akses ke repository LUDEVICA, lalu pilih **Import**.
3. Gunakan direktori akar repository sebagai **Root Directory**. Framework preset **Other**, tanpa install atau build, dan **Output Directory** bernilai public. Konfigurasi proyek disertakan dalam vercel.json.
4. Klik **Deploy**. Sesudah Vercel menyatakan deployment siap, buka URL yang ditampilkan. Uji About → Shop, ketiga halaman produk, serta tombol Beli di Shopee. Ketiga tombol menuju etalase shopee.co.id/ludevica, tempat pembeli memilih produk dan menyelesaikan pesanan.
5. Untuk pembaruan, commit perubahan ke branch produksi yang terhubung (umumnya main). Vercel membuat deployment baru dari commit tersebut.

Dokumentasi resmi [Deployments di Vercel](https://vercel.com/docs/deployments).

## Mengaktifkan Google Analytics 4

1. Di Google Analytics, pilih properti GA4 LUDEVICA atau buat properti baru lewat **Admin → Create → Property**. Pilih zona waktu Jakarta dan mata uang IDR jika sesuai dengan pelaporan bisnis.
2. Di **Admin → Data streams**, buat atau buka stream **Web** untuk domain produksi LUDEVICA. Salin **Measurement ID** dengan awalan G-.
3. Edit public/assets/config.js. Ganti isi tanda kutip dengan Measurement ID asli dari stream tersebut.

   ```js
   window.LUDEVICA_GA4_ID = "G-XXXXXXXXXX";
   ```

4. Simpan dan commit perubahan. Tunggu deployment terbaru siap. File config.js dimuat di kelima halaman. Saat ID kosong, situs berfungsi dan tag Google tidak dimuat.
5. Untuk menguji, buka URL produksi dengan tambahan /?debug=1, gulir ke katalog, lalu pilih produk. Untuk memeriksa detail produk di DebugView, tambahkan ?debug=1 juga ke URL halaman produk, misalnya /parfum/ethereal/?debug=1. Buka **Admin → DebugView** pada properti yang sama. Laporan **Realtime** juga dapat digunakan untuk mengecek aktivitas terbaru. Jika data belum muncul, periksa ID, deployment yang sedang dibuka, dan pemblokir pelacakan di browser uji.

| Event | Kapan dikirim |
| --- | --- |
| page_view | Google tag mencatat pembukaan halaman setelah konfigurasi aktif. |
| view_item_list | Kartu parfum masuk area pandang. Setiap kartu dihitung sekali per pemuatan halaman. |
| select_item | Pengunjung memilih kartu parfum di katalog. |
| view_item | Pengunjung membuka halaman detail parfum. |
| shopee_click | Pengunjung menekan Beli di Shopee. Parameter item_id dan item_name mengidentifikasi produk asal. |
| contact_click | Pengunjung menekan WhatsApp, Instagram, atau TikTok. Parameter channel menunjukkan kanal. Di halaman produk, item_id menunjukkan variannya. |

Untuk membandingkan kanal di laporan kustom, daftarkan channel sebagai dimensi kustom dengan cakupan event. Pembelian diselesaikan di Shopee. Klik kontak mengukur minat, sehingga situs tidak mengirim event purchase atau nilai omzet.

Panduan resmi [penyiapan GA4](https://support.google.com/analytics/answer/9304153).

## Mengubah isi website

| File | Isi |
| --- | --- |
| public/index.html | Promo Mei 2027, tombol Belanja Sekarang, kartu katalog dan harga. |
| public/about/index.html | Cerita, tagline, visi dan misi. |
| public/parfum/{young-boss,ethereal,fresh-linen}/index.html | Deskripsi, harga, aroma, performa dan tautan toko Shopee per produk. |
| public/assets/style.css | Tata letak desktop dan ponsel, warna dan tipografi. |
| public/assets/ | Foto koleksi, foto produk, dan logo resmi LUDEVICA dari gambar yang diberikan. Ikon tab public/favicon.ico memakai huruf L dari logo yang sama. |
| public/assets/analytics.js | Event analitik dan data produk untuk GA4. |
| vercel.json | Pengaturan deployment. |

Banner menampilkan periode promosi sebagaimana ditulis dalam brief. Ubah teks di public/index.html setelah kampanye berakhir. Atur promo pembelian pertama langsung di Shopee agar dapat dipakai saat checkout. Jika harga berubah, perbarui kartu katalog, halaman produk, dan nilai di analytics.js. Kontak footer terdapat di kelima halaman.
