# 🚀 Quick Setup EmailJS - 5 Menit!

## ⚡ Langkah Cepat (5 menit):

### 1️⃣ **Daftar EmailJS**
- Buka [emailjs.com](https://www.emailjs.com/)
- Klik "Sign Up" → buat akun
- Login ke dashboard

### 2️⃣ **Buat Email Service**
- Dashboard → "Email Services" → "Add New Service"
- Pilih "Gmail" → login dengan `garuruga02@gmail.com`
- Copy **Service ID** yang muncul

### 3️⃣ **Buat Email Template**
- Dashboard → "Email Templates" → "Create New Template"
- Nama: "Portfolio Contact"
- Subject: `Pesan Baru dari Portfolio: {{subject}}`
- Body:
```
Nama: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Pesan:
{{message}}

---
Dikirim dari portfolio website.
```
- Copy **Template ID** yang muncul

### 4️⃣ **Dapatkan Public Key**
- Dashboard → "Account" → "API Keys"
- Copy **Public Key**

### 5️⃣ **Update Config**
- Buka `src/config/emailjs.js`
- Ganti 3 credentials:
```javascript
publicKey: "PUBLIC_KEY_ANDA",
serviceId: "SERVICE_ID_ANDA", 
templateId: "TEMPLATE_ID_ANDA",
```

### 6️⃣ **Test**
- Restart website: `npm start`
- Buka Contact form
- Isi dan kirim
- Cek email `garuruga02@gmail.com`

## 🔧 Troubleshooting:

| Error | Solusi |
|-------|--------|
| "EmailJS not configured" | Credentials belum diisi |
| "Service not found" | Service ID salah |
| "Template not found" | Template ID salah |
| "Network error" | Cek internet connection |

## 📱 Template Variables:
- `{{from_name}}` = nama pengirim
- `{{from_email}}` = email pengirim
- `{{subject}}` = subject pesan  
- `{{message}}` = isi pesan

## ⚠️ Penting:
- Jangan commit `src/config/emailjs.js` ke public repo
- File sudah di `.gitignore`
- Restart website setelah update config
