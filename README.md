# WargaKu Surabaya

WargaKu Surabaya adalah boilerplate/prototype portal layanan warga Kota Surabaya berbasis Next.js. Aplikasi ini memisahkan landing page, login, dashboard warga, dan dashboard admin dengan struktur modular yang mudah dikembangkan ke backend sungguhan.

## Fitur

### Landing Page

- Hero landing page WargaKu Surabaya.
- Ringkasan layanan kota.
- CTA menuju halaman login.
- Section layanan, pengaduan, data kota, dan benefit aplikasi.

### Autentikasi

- Login dengan Email/NIK + password.
- CAPTCHA demo.
- Pilihan role `Warga` atau `Admin`.
- SSO concept untuk semua layanan.
- Validasi form memakai `react-hook-form` + `zod`.
- Auth demo masih in-memory, belum memakai database/session produksi.

### Dashboard Warga

- Sidebar desktop dan mobile drawer.
- Beranda ringkasan layanan warga.
- Pengaduan masyarakat / Media Center:
  - kategori apresiasi, keluhan, kritik, permohonan informasi, saran
  - upload foto bukti
  - tambah lokasi
  - tracking status real-time
  - chat warga dan OPD
  - konsep eskalasi otomatis 1x24 jam
- Kesehatan / e-Health:
  - daftar rumah sakit/faskes
  - pilih layanan
  - kartu antrian pasien
  - link ke e-Health Surabaya
- Kependudukan / Klampid:
  - KTP, KK, akta, biodata, pindah datang, legalisir
  - step pengajuan online
- Perizinan / SSW:
  - pilih jenis izin
  - link ke SSW
  - shortcut lapor kendala perizinan ke pengaduan
- Sosial masyarakat / MBR:
  - cek status MBR demo
  - ringkasan sosial
- Pemberdayaan ekonomi:
  - daftar UMKM, toko kelontong, sentra wisata kuliner
  - filter dan search lokal
- Informasi dan agenda kota:
  - berita Pemkot
  - agenda dengan filter kategori, bulan, tahun
- Dashboard data kota:
  - pasangan usia subur
  - keluarga miskin
  - balita stunting
  - pra-stunting
- Survey kepuasan:
  - pilih layanan
  - rating
  - catatan
  - ringkasan indeks kepuasan

### Dashboard Admin

- Sidebar desktop dan mobile drawer.
- Ringkasan operasional admin.
- Manajemen pengaduan:
  - filter tiket dengan `next/form`
  - query search params
  - filter OPD
  - status, SLA, prioritas
  - aksi teruskan OPD, kirim pengingat, eskalasi Wali Kota
- Kinerja OPD:
  - jumlah tiket
  - respons
  - kepatuhan SLA
- Layanan terintegrasi:
  - beban layanan pengaduan, e-Health, Klampid, SSW, MBR
- Data kota:
  - status sinkronisasi dataset
- Konten dan agenda:
  - daftar berita/agenda dan status publikasi
- Survey kepuasan:
  - indeks kepuasan dan distribusi rating

## Stack

- Next.js `16.2.4` App Router
- React `19.2.4`
- TypeScript
- Tailwind CSS `4`
- shadcn/ui CLI `4.7.0`
- Base UI via shadcn base-nova
- lucide-react untuk ikon
- react-hook-form
- zod
- @hookform/resolvers
- next/form untuk form navigasi/search params
- ESLint `9`

## Arsitektur

Project ini memakai pendekatan modular yang mendekati MVC/Clean Architecture:

- Model/Domain:
  - entity OOP dan tipe domain
  - data model fitur
  - interface repository
- Controller/Application:
  - controller hook untuk interaksi UI
  - use case untuk business flow
  - dependency container sederhana
- View:
  - komponen React/Next
  - page route App Router
  - komponen UI shadcn

Design pattern yang dipakai:

- Repository Pattern: `AuthRepository`
- Use Case Pattern: `AuthenticateUserUseCase`
- Dependency Injection sederhana: `appContainer`
- Component Composition: `DashboardShell`
- Entity/Object Model: `UserAccount`, `ComplaintTicket`, `Metric`

## Struktur Folder

```text
app/
  components/
    AdminDashboard.tsx
    LoginPage.tsx
    WargaKuApp.tsx
    shared/
      DashboardShell.tsx
  dashboard/
    page.tsx
    admin/page.tsx
    warga/page.tsx
  login/page.tsx
  page.tsx
  layout.tsx
  globals.css

components/
  ui/
    badge.tsx
    button.tsx
    card.tsx
    input.tsx
    label.tsx
    select.tsx
    separator.tsx
    sheet.tsx
    table.tsx
    tabs.tsx
    textarea.tsx

core/
  application/
    use-cases/
      authenticateUser.ts
  config/
    app.ts
    routes.ts
  domain/
    entities.ts
    repositories.ts
  infrastructure/
    container.ts
    repositories/
      inMemoryAuthRepository.ts
  presentation/
    controllers/
      useLoginController.ts

features/
  admin/
    model/
      adminDashboardModel.ts
  warga/
    model/
      wargaDashboardModel.ts

lib/
  utils.ts

public/
  wargaku-city-services.png
```

## Routes

| Route | Deskripsi |
| --- | --- |
| `/` | Landing page |
| `/login` | Login role warga/admin |
| `/dashboard` | Redirect ke `/dashboard/warga` |
| `/dashboard/warga` | Dashboard warga |
| `/dashboard/admin` | Dashboard admin |

## Cara Menjalankan

Install dependency:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Buka:

```text
http://127.0.0.1:3000
```

Build production:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

## Demo Login

Role warga:

```text
Email/NIK: demo@surabaya.go.id
Password : demo1234
CAPTCHA  : 9
```

Role admin:

```text
Email/NIK: admin@surabaya.go.id
Password : demo1234
CAPTCHA  : 9
```

Tombol `Isi Demo` di halaman login akan mengisi kredensial sesuai role yang dipilih.

## Catatan Pengembangan

- Data saat ini masih seed/in-memory di folder `features/*/model`.
- Auth masih simulasi melalui `InMemoryAuthRepository`.
- Untuk produksi, ganti repository dengan API/database/session management.
- Route eksternal disimpan di `core/config/routes.ts`.
- Konfigurasi aplikasi disimpan di `core/config/app.ts`.
- Komponen UI memakai shadcn/ui agar bisa dimodifikasi langsung di repo.
- Ikuti instruksi `AGENTS.md`: sebelum mengubah API/pola Next.js, baca docs lokal di `node_modules/next/dist/docs/`.
