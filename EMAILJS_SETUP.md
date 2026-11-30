# Setup EmailJS untuk Form Contact

## Langkah 1: Daftar EmailJS
1. Kunjungi [https://www.emailjs.com/](https://www.emailjs.com/)
2. Klik "Sign Up" dan buat akun
3. Login ke dashboard

## Langkah 2: Buat Email Service
1. Di dashboard, klik "Email Services"
2. Klik "Add New Service"
3. Pilih "Gmail" (atau email provider lain)
4. Login dengan akun Gmail Anda (`garuruga02@gmail.com`)
5. Copy **Service ID** yang muncul

## Langkah 3: Buat Email Template
1. Di dashboard, klik "Email Templates"
2. Klik "Create New Template"
3. Beri nama template (misal: "Portfolio Contact")
4. Buat template dengan variabel berikut:

```html
Subject: Pesan Baru dari Portfolio: {{subject}}

Nama: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Pesan:
{{message}}

---
Email ini dikirim dari form portfolio website.
```

5. Copy **Template ID** yang muncul

## Langkah 4: Dapatkan Public Key
1. Di dashboard, klik "Account" → "API Keys"
2. Copy **Public Key**

## Langkah 5: Update Konfigurasi
1. Buka file `src/config/emailjs.js`
2. Ganti placeholder dengan credentials yang sebenarnya:

```javascript
export const emailjsConfig = {
  publicKey: "PUBLIC_KEY_ANDA_DISINI",
  serviceId: "SERVICE_ID_ANDA_DISINI", 
  templateId: "TEMPLATE_ID_ANDA_DISINI",
  toEmail: "garuruga02@gmail.com"
};
```

## Langkah 6: Test
1. Jalankan website: `npm start`
2. Buka section Contact
3. Isi form dan klik "Send Message"
4. Cek email `garuruga02@gmail.com`

## Catatan Penting:
- **JANGAN commit** file `src/config/emailjs.js` ke repository public
- File sudah ditambahkan ke `.gitignore`
- Credentials bersifat rahasia dan hanya untuk development lokal
- Untuk production, gunakan environment variables

## Troubleshooting:
- Pastikan Gmail mengizinkan "Less secure app access"
- Atau gunakan App Password untuk Gmail
- Cek console browser untuk error messages
- Pastikan semua credentials sudah benar
