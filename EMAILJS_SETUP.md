# Setup EmailJS

## 1. Siapkan EmailJS

Di dashboard EmailJS, buat email service dan template. Template menggunakan variabel:

```text
{{from_name}}
{{from_email}}
{{subject}}
{{message}}
{{to_email}}
```

Catat Service ID, Template ID, dan Public Key dari dashboard EmailJS.

## 2. Atur untuk development lokal

Salin `.env.example` menjadi `.env.local`, lalu isi nilainya:

```dotenv
REACT_APP_EMAILJS_PUBLIC_KEY=public_key
REACT_APP_EMAILJS_SERVICE_ID=service_id
REACT_APP_EMAILJS_TEMPLATE_ID=template_id
```

Jalankan ulang server development setelah mengubah variabel.

## 3. Atur di Vercel

Di project Vercel, buka **Settings → Environment Variables** dan tambahkan ketiga variabel di atas. Pilih environment yang diperlukan, lalu deploy ulang agar nilainya masuk ke build.

Jika variabel belum diatur, situs tetap bisa dibangun dan ditayangkan, tetapi form kontak akan menampilkan pesan bahwa konfigurasi belum tersedia.

Jangan masukkan private key atau kredensial server ke aplikasi frontend. File `.env.local` tidak boleh di-commit.
