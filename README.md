# 💕 Website Undangan Pernikahan Digital

Selamat datang di template website undangan pernikahan digital yang modern, elegan, dan responsif!

## 📋 Fitur Utama

✨ **Desain Modern & Elegan**
- Interface yang indah dengan gradient colors
- Animasi smooth pada setiap elemen
- Responsive design untuk semua perangkat (desktop, tablet, mobile)

📱 **Fully Responsive**
- Dioptimalkan untuk tampilan mobile
- Touch-friendly interface
- Media queries yang comprehensive

🎨 **Komponen Interaktif**
- Hero section dengan background image
- Story timeline pasangan
- Detail acara dengan integrasi Google Maps
- Gallery foto dengan lightbox
- Form RSVP dengan validasi
- Halaman hadiah & doa

📋 **Form RSVP Lengkap**
- Validasi input data
- Penyimpanan data ke localStorage
- Notifikasi sukses/error
- Support multiple guests

🎯 **Fitur Tambahan**
- Navbar sticky dengan smooth scroll
- Countdown timer ke hari pernikahan
- Share ke social media (WhatsApp, Facebook, Twitter, Telegram)
- Print-friendly invitation
- Copy nomor rekening otomatis

## 📁 Struktur File

```
Desain Undangan/
├── index.html          # File HTML utama
├── styles.css          # Styling dan CSS
├── script.js           # JavaScript interaktif
└── README.md           # File dokumentasi ini
```

## 🚀 Cara Menggunakan

### 1. **Membuka Website**
   - Buka file `index.html` dengan browser
   - Atau upload ke hosting untuk akses online

### 2. **Customize Data**
   Ubah informasi berikut di `index.html`:
   - Nama pengantin: "Budi & Siti"
   - Tanggal acara: "15 April 2024"
   - Waktu acara
   - Lokasi acara
   - Nomor rekening
   - Kontak telepon

### 3. **Tambah Foto**
   - Ganti URL foto di section "Galeri Foto"
   - Gunakan URL image dari Unsplash atau hosting Anda sendiri
   - Format: `https://your-image-url.jpg`

### 4. **Custimize Warna**
   Edit variabel warna di `styles.css`:
   ```css
   :root {
       --primary-color: #c41e3a;      /* Warna merah (tema utama) */
       --secondary-color: #d4a574;    /* Warna emas */
       --dark-color: #333333;
       --light-color: #f5f5f5;
       --accent-color: #ffd700;       /* Warna tombol */
   }
   ```

## 📱 Sektor yang Dapat Dikustomisasi

### Header/Navigation
- Logo text
- Menu items
- Warna navbar

### Hero Section
- Nama pengantin
- Tanggal undangan
- Background image
- CTA button text

### Story Section
- Timeline cerita pasangan
- Tanggal dan kejadian penting
- Deskripsi

### Event Details
- Waktu dan tanggal acara
- Lokasi (terintegrasi Google Maps)
- Alamat lengkap

### Gallery
- Foto-foto pasangan
- Caption foto
- Overlay text

### RSVP Form
- Field input
- Pesan error/success
- Data penyimpanan

### Gift Registry
- Bank dan nomor rekening
- Alamat pengiriman hadiah
- Nomor kontak

### Footer
- Nama pasangan
- Nomor kontak
- Social media links

## 💾 Penyimpanan Data

Data RSVP disimpan di **localStorage** browser:
- Tidak perlu server database
- Data tersimpan di browser user
- Bisa diunduh dan dibagikan

### Cara Import/Export Data
Buka DevTools (F12) → Console, kemudian jalankan kode:

```javascript
// Lihat semua data RSVP
JSON.parse(localStorage.getItem('rsvpList'))

// Export data ke JSON (copy-paste ke text editor)
JSON.stringify(JSON.parse(localStorage.getItem('rsvpList')), null, 2)

// Hapus semua data
localStorage.removeItem('rsvpList')
```

## 🎨 Customizing Warna Tema

### Palet Warna Yang Tersedia

**Default (Red & Gold):**
- Primary: #c41e3a (Merah)
- Secondary: #d4a574 (Emas)
- Accent: #ffd700 (Kuning emas)

**Opsi - Blue & Silver:**
```css
--primary-color: #1e5a96;
--secondary-color: #b0c4de;
--accent-color: #e8e8e8;
```

**Opsi - Pink & Purple:**
```css
--primary-color: #d81b60;
--secondary-color: #b19cd9;
--accent-color: #ffc0cb;
```

## 📲 Integrasi Social Media

Website ini sudah mendukung sharing ke:
- WhatsApp
- Facebook
- Twitter
- Telegram

Buka console pakai `shareToSocial('whatsapp')` untuk test.

## 🔧 Tips Technical

### Optimisasi Foto
- Gunakan ukuran max 400x300px untuk gallery
- Compress foto dengan tools seperti TinyPNG
- Gunakan format WebP untuk loading lebih cepat

### Hosting Gratis
- GitHub Pages (free, static hosting)
- Netlify (free, dengan custom domain)
- Vercel (free, performance tinggi)
- Firebase Hosting (free tier)

### Custom Domain
Beli domain di:
- Niagahoster
- Hostinger
- Namecheap
- GoDaddy

## 📞 Support & Contact

Untuk mengubah konten yang lebih kompleks atau menambah fitur baru, bisa contact developer melalui:
- Email: contact@yoursite.com
- WhatsApp: Sesuaikan nomor di footer
- Website: https://yoursite.com

## 📜 Lisensi

Template ini bebas digunakan untuk acara pernikahan Anda. Silakan modifikasi sesuai kebutuhan!

---

**Semoga acara pernikahan Anda berjalan lancar dan bahagia! 💕**

*Dibuat dengan ❤️ menggunakan HTML5, CSS3, dan Vanilla JavaScript*
