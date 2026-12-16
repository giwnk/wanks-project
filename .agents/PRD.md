# Software Requirements Specification (SRS)

## Website Portfolio Personal — Fullstack Next.js & Supabase

**Versi Dokumen:** 1.0 **Tanggal:** 17 Agustus 2026 **Status:** Draft

---

## Daftar Isi

1. [Pendahuluan](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#1-pendahuluan)
2. [Deskripsi Umum Sistem](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#2-deskripsi-umum-sistem)
3. [Tech Stack](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#3-tech-stack)
4. [Arsitektur Sistem](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#4-arsitektur-sistem)
5. [Kebutuhan Fungsional](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#5-kebutuhan-fungsional)
6. [Kebutuhan Non-Fungsional](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#6-kebutuhan-non-fungsional)
7. [Desain Database (Supabase/PostgreSQL)](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#7-desain-database-supabasepostgresql)
8. [Struktur Halaman & Routing](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#8-struktur-halaman--routing)
9. [Desain API / Server Actions](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#9-desain-api--server-actions)
10. [Autentikasi & Otorisasi](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#10-autentikasi--otorisasi)
11. [Struktur Folder Project](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#11-struktur-folder-project)
12. [UI/UX Requirements](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#12-uiux-requirements)
13. [SEO & Performance](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#13-seo--performance)
14. [Deployment & DevOps](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#14-deployment--devops)
15. [Rencana Pengujian (Testing)](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#15-rencana-pengujian-testing)
16. [Roadmap Pengembangan](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#16-roadmap-pengembangan)
17. [Lampiran](https://claude.ai/chat/e2fc941e-3468-49ae-b3b4-b355d1e35d31#17-lampiran)

---

## 1. Pendahuluan

### 1.1 Tujuan Dokumen

Dokumen ini menjelaskan kebutuhan perangkat lunak (software requirements) untuk pembangunan website portfolio personal yang bersifat **fullstack**, dibangun menggunakan **Next.js** (App Router) sebagai framework frontend & backend, serta **Supabase** sebagai Backend-as-a-Service (BaaS) untuk database, autentikasi, storage, dan realtime.

### 1.2 Ruang Lingkup Produk

Website portfolio ini berfungsi sebagai media untuk menampilkan profil, proyek, keahlian, pengalaman kerja/pendidikan, blog/artikel, serta form kontak. Website juga dilengkapi **dashboard admin (CMS pribadi)** yang memungkinkan pemilik portfolio mengelola konten tanpa perlu mengedit kode secara langsung.

### 1.3 Definisi, Akronim, dan Singkatan

|Istilah|Definisi|
|---|---|
|SRS|Software Requirements Specification|
|BaaS|Backend as a Service|
|SSR|Server-Side Rendering|
|SSG|Static Site Generation|
|ISR|Incremental Static Regeneration|
|RLS|Row Level Security (fitur keamanan Supabase/PostgreSQL)|
|CMS|Content Management System|
|CRUD|Create, Read, Update, Delete|
|API|Application Programming Interface|

### 1.4 Target Pengguna

- **Owner/Admin**: Pemilik portfolio, mengelola seluruh konten melalui dashboard admin.
- **Visitor/Guest**: Pengunjung umum (recruiter, klien, sesama developer) yang melihat portfolio dan dapat mengirim pesan melalui form kontak.

---

## 2. Deskripsi Umum Sistem

### 2.1 Perspektif Produk

Website ini adalah aplikasi web modern berbasis **Jamstack/fullstack hybrid**, menggabungkan rendering di sisi server (SSR/SSG/ISR) dari Next.js dengan backend terkelola dari Supabase (PostgreSQL, Auth, Storage, Realtime).

### 2.2 Fungsi Utama Produk

1. Menampilkan halaman **Home/Landing** dengan hero section, ringkasan diri, dan CTA.
2. Menampilkan daftar **Proyek/Portfolio** dengan detail masing-masing proyek.
3. Menampilkan **Tentang Saya** (bio, skill, pengalaman, pendidikan, sertifikasi).
4. Menampilkan **Blog/Artikel** (opsional, bisa Markdown/MDX yang disimpan di database).
5. Menyediakan **Form Kontak** yang mengirim pesan ke database & notifikasi email.
6. Menyediakan **Dashboard Admin** (private, butuh login) untuk CRUD seluruh konten di atas.
7. Menyediakan **Autentikasi** khusus admin (single-user atau multi-user jika diperlukan kolaborasi).
8. **Analytics** sederhana (jumlah pengunjung, proyek paling banyak dilihat — opsional).

### 2.3 Karakteristik Pengguna

- Admin: 1 pengguna (pemilik), memiliki akses penuh ke dashboard.
- Visitor: publik, tidak memerlukan akun, hanya mengakses halaman publik dan form kontak.

### 2.4 Batasan (Constraints)

- Harus fullstack menggunakan Next.js (App Router direkomendasikan, versi 14/15+).
- Database & Auth wajib menggunakan Supabase.
- Hosting direkomendasikan di Vercel (native support Next.js), namun bisa juga di platform lain yang mendukung Node.js.
- Free tier Supabase memiliki batasan (500MB database, 1GB file storage, 50.000 MAU) — cukup untuk skala portfolio personal.

### 2.5 Asumsi & Ketergantungan

- Pengguna memiliki akun Supabase & Vercel (atau platform hosting lain).
- Koneksi internet stabil untuk mengakses Supabase API.
- Domain custom (opsional) sudah dimiliki atau akan dibeli terpisah.

---

## 3. Tech Stack

### 3.1 Frontend

|Kebutuhan|Teknologi|
|---|---|
|Framework|Next.js 15+ (App Router, React Server Components)|
|Bahasa|TypeScript|
|Styling|Tailwind CSS|
|Komponen UI|shadcn/ui + Radix UI|
|Server State / Data Fetching|TanStack Query (React Query) — untuk fetching, caching, dan sinkronisasi data di client component (khususnya dashboard admin)|
|Client State Management|Zustand — untuk state UI global (misal: sidebar toggle, modal, filter state)|
|Animasi|Framer Motion|
|Icon|lucide-react|
|Form Handling|React Hook Form + Zod (validasi)|
|Validasi Schema|Zod — digunakan bersama di client & server (shared schema)|

### 3.2 Backend & Database

|Kebutuhan|Teknologi|
|---|---|
|Backend as a Service|Supabase|
|Database|PostgreSQL (dikelola Supabase)|
|ORM/Query Builder|Supabase JS Client (`@supabase/supabase-js`) atau Drizzle ORM (opsional, untuk type-safety lebih ketat)|
|Autentikasi|Supabase Auth (Email/Password + OAuth Google, opsional)|
|File Storage|Supabase Storage (untuk gambar proyek, CV/resume, avatar)|
|Realtime (opsional)|Supabase Realtime (misal notifikasi pesan masuk secara live di dashboard admin)|
|Server Logic|Next.js Server Actions & Route Handlers (`app/api/**`)|

### 3.3 Pola Penggunaan TanStack Query

Karena data awal untuk halaman publik sudah di-fetch di **Server Component** (SSG/ISR) untuk kebutuhan SEO & performa, **TanStack Query** difokuskan penggunaannya pada:

- **Dashboard admin** (`/admin/**`) — seluruh listing data (proyek, skill, pesan, blog) menggunakan `useQuery` untuk fetching dari Supabase client, dengan caching & auto-refetch.
- **Mutasi data** (create/update/delete) menggunakan `useMutation`, memanggil Server Action atau Supabase client langsung, lalu melakukan `invalidateQueries` agar data ter-refresh otomatis.
- **Optimistic update** untuk aksi ringan seperti menandai pesan "sudah dibaca" atau reorder proyek, agar UX terasa instan.
- Query key mengikuti konvensi per-fitur, misal: `['projects', 'list']`, `['projects', 'detail', id]`, `['messages', 'list']`.

### 3.4 Infrastruktur & Tools Pendukung

|Kebutuhan|Teknologi|
|---|---|
|Hosting|Vercel|
|Version Control|Git + GitHub|
|Email Notifikasi|Resend / Nodemailer (SMTP) untuk notifikasi form kontak|
|Analytics|Vercel Analytics / Plausible / Google Analytics (opsional)|
|Monitoring Error|Sentry (opsional)|
|CI/CD|GitHub Actions atau built-in Vercel CI/CD|
|Testing|Vitest / Jest (unit), Playwright (E2E)|
|Linting/Formatting|ESLint + Prettier|

---

## 4. Arsitektur Sistem

### 4.1 Diagram Arsitektur (Deskriptif)

```
[ Browser / Visitor ]
        |
        v
[ Next.js App (Vercel) ]
   - Halaman Publik (SSG/ISR): Home, About, Projects, Blog, Contact
   - Dashboard Admin (SSR + Protected): CRUD Content
   - Server Actions / API Routes: Handle form submit, mutasi data
        |
        v
[ Supabase ]
   - PostgreSQL Database (tabel: projects, skills, experiences, blog_posts, messages, profile)
   - Supabase Auth (autentikasi admin)
   - Supabase Storage (bucket: project-images, avatar, resume)
   - Row Level Security (RLS Policies)
        |
        v
[ Layanan Eksternal (opsional) ]
   - Resend/SMTP (notifikasi email saat ada pesan masuk)
   - Analytics Provider
```

### 4.2 Alur Data Utama

1. **Visitor mengakses halaman publik** → Next.js melakukan fetch data dari Supabase (via Server Component, menggunakan SSG/ISR agar cepat) → data dirender sebagai HTML.
2. **Visitor mengisi form kontak** → data dikirim via Server Action → disimpan ke tabel `messages` di Supabase → (opsional) trigger email notifikasi ke admin.
3. **Admin login** → Supabase Auth memverifikasi kredensial → session disimpan di cookie (via `@supabase/ssr`) → admin diarahkan ke dashboard.
4. **Admin melakukan CRUD** → Server Action/Route Handler memvalidasi session & role → melakukan query ke Supabase dengan RLS yang memastikan hanya admin yang bisa menulis data.

---

## 5. Kebutuhan Fungsional

### 5.1 Modul Halaman Publik

#### FR-01 — Halaman Home

- Sistem harus menampilkan hero section berisi nama, tagline/deskripsi singkat, foto profil, dan tombol CTA (misal "Lihat Proyek", "Download CV", "Hubungi Saya").
- Sistem harus menampilkan ringkasan skill utama (max 6-8 item unggulan).
- Sistem harus menampilkan 3-4 proyek unggulan (featured projects).
- Sistem harus menampilkan testimoni (opsional).

#### FR-02 — Halaman About/Tentang Saya

- Sistem harus menampilkan bio lengkap.
- Sistem harus menampilkan daftar skill dengan kategori (misal: Frontend, Backend, Tools) dan level (opsional, dalam bentuk progress bar/badge).
- Sistem harus menampilkan riwayat pendidikan.
- Sistem harus menampilkan riwayat pengalaman kerja/organisasi (timeline).
- Sistem harus menyediakan tombol download CV/resume (file PDF dari Supabase Storage).

#### FR-03 — Halaman Projects (Daftar Proyek)

- Sistem harus menampilkan seluruh proyek dalam bentuk grid/card.
- Sistem harus menyediakan filter berdasarkan kategori/tech stack (misal: "Web", "Mobile", "Next.js", "Fullstack").
- Sistem harus menyediakan pencarian (search) berdasarkan judul proyek.
- Setiap card proyek menampilkan: thumbnail, judul, deskripsi singkat, tech stack (badge), link demo, link repository.

#### FR-04 — Halaman Detail Proyek

- Sistem harus menampilkan detail lengkap proyek: deskripsi panjang, galeri gambar/screenshot, tech stack, fitur utama, tantangan & solusi, link live demo, link GitHub.
- Sistem harus menampilkan navigasi ke proyek sebelumnya/berikutnya (opsional).

#### FR-05 — Halaman Blog (Opsional)

- Sistem harus menampilkan daftar artikel blog dengan pagination.
- Sistem harus menampilkan detail artikel dalam format Markdown/MDX yang dirender menjadi HTML.
- Sistem harus mendukung kategori/tag artikel.
- Sistem harus menghitung estimasi waktu baca (reading time).

#### FR-06 — Halaman Contact

- Sistem harus menyediakan form kontak dengan field: nama, email, subjek, pesan.
- Sistem harus melakukan validasi input (client-side dan server-side) menggunakan Zod.
- Sistem harus mengirim data pesan ke tabel `messages` di Supabase.
- Sistem harus menampilkan notifikasi sukses/gagal setelah submit.
- Sistem harus menerapkan proteksi spam (misal: rate limiting, honeypot field, atau Cloudflare Turnstile/reCAPTCHA).
- Sistem harus mengirimkan notifikasi email ke admin saat ada pesan baru masuk (opsional namun direkomendasikan).

### 5.2 Modul Dashboard Admin (Protected Routes)

#### FR-07 — Autentikasi Admin

- Sistem harus menyediakan halaman login (`/admin/login`) menggunakan Supabase Auth.
- Sistem harus melindungi seluruh rute `/admin/**` dan hanya bisa diakses oleh user yang sudah login dan memiliki role admin.
- Sistem harus menyediakan fitur logout.
- Sistem harus melakukan redirect otomatis ke halaman login jika sesi tidak valid/kadaluarsa.

#### FR-08 — Manajemen Profil

- Admin dapat mengubah data profil (nama, tagline, bio, foto, link sosial media, email kontak).
- Admin dapat mengunggah/mengganti foto profil dan file CV/resume ke Supabase Storage.

#### FR-09 — Manajemen Proyek (CRUD)

- Admin dapat menambah, mengubah, menghapus, dan melihat daftar proyek.
- Admin dapat mengunggah beberapa gambar/screenshot per proyek ke Supabase Storage.
- Admin dapat menandai proyek sebagai "featured" agar tampil di halaman Home.
- Admin dapat mengatur urutan tampilan proyek (drag & drop reorder — opsional).

#### FR-10 — Manajemen Skill

- Admin dapat menambah, mengubah, menghapus skill beserta kategorinya.

#### FR-11 — Manajemen Pengalaman & Pendidikan

- Admin dapat menambah, mengubah, menghapus data pengalaman kerja dan riwayat pendidikan.

#### FR-12 — Manajemen Blog (Opsional)

- Admin dapat menulis, mengedit, menghapus, dan mempublikasikan/menyimpan draft artikel blog.
- Editor mendukung format Markdown/MDX dengan live preview.

#### FR-13 — Manajemen Pesan Masuk

- Admin dapat melihat daftar pesan yang masuk dari form kontak.
- Admin dapat menandai pesan sebagai "sudah dibaca" atau menghapus pesan.

#### FR-14 — Dashboard Overview

- Sistem menampilkan ringkasan statistik: jumlah total proyek, jumlah pesan baru, jumlah artikel blog, (opsional) jumlah pengunjung.

---

## 6. Kebutuhan Non-Fungsional

|ID|Kategori|Deskripsi|
|---|---|---|
|NFR-01|Performance|Skor Google Lighthouse minimal 90 untuk Performance, Accessibility, Best Practices, dan SEO.|
|NFR-02|Performance|Waktu load halaman utama (First Contentful Paint) < 2 detik pada koneksi 4G.|
|NFR-03|Scalability|Arsitektur harus mampu menangani pertumbuhan konten (proyek, artikel) tanpa perubahan struktural besar.|
|NFR-04|Security|Seluruh endpoint yang memodifikasi data (create/update/delete) wajib melalui autentikasi & otorisasi (RLS).|
|NFR-05|Security|Kredensial (API key, service role key) tidak boleh ter-expose di sisi client; hanya `anon key` yang publik.|
|NFR-06|Security|Password admin di-hash otomatis melalui mekanisme Supabase Auth (bcrypt).|
|NFR-07|Usability|Website harus responsif (mobile-first) di berbagai ukuran layar (mobile, tablet, desktop).|
|NFR-08|Usability|Mendukung dark mode/light mode.|
|NFR-09|Accessibility|Mematuhi standar WCAG 2.1 level AA minimal (kontras warna, alt text, keyboard navigation).|
|NFR-10|Maintainability|Kode harus modular, terstruktur, dan menggunakan TypeScript untuk type-safety.|
|NFR-11|Availability|Uptime minimal 99.5% (mengikuti SLA Vercel & Supabase).|
|NFR-12|SEO|Setiap halaman publik harus memiliki metadata dinamis (title, description, Open Graph, Twitter Card).|
|NFR-13|Portability|Website harus dapat di-deploy ulang dengan mudah menggunakan environment variables tanpa perubahan kode.|
|NFR-14|Backup|Data di Supabase harus memiliki backup otomatis (built-in point-in-time recovery pada tier berbayar, atau manual export berkala pada free tier).|

---

## 7. Desain Database (Supabase/PostgreSQL)

### 7.1 Entity Relationship Diagram (Deskriptif)

```
profile (1) ────────< tidak ada relasi FK langsung, tabel single-row/global config >

projects (1) ──< project_images (many)
projects (1) ──< project_tech_stack (many, atau kolom array/jsonb)

skills (standalone, dikelompokkan via kolom "category")

experiences (standalone, dibedakan via kolom "type": work/education)

blog_posts (standalone) ──< blog_post_tags (many, atau kolom array)

messages (standalone, hasil submit form kontak)

admin_users → dikelola oleh Supabase Auth (auth.users), tidak perlu tabel custom
             kecuali butuh role tambahan → gunakan tabel "user_roles"
```

### 7.2 Detail Skema Tabel

#### Tabel: `profile`

|Kolom|Tipe|Keterangan|
|---|---|---|
|id|uuid (PK)|default `gen_random_uuid()`|
|full_name|text|Nama lengkap|
|tagline|text|Tagline singkat (misal: "Fullstack Developer")|
|bio|text|Deskripsi panjang tentang diri|
|avatar_url|text|URL gambar dari Supabase Storage|
|resume_url|text|URL file CV/resume|
|email|text|Email kontak publik|
|phone|text|Nomor telepon (opsional)|
|location|text|Lokasi/domisili|
|social_links|jsonb|`{ "github": "", "linkedin": "", "twitter": "", "instagram": "" }`|
|updated_at|timestamptz|default `now()`|

#### Tabel: `projects`

|Kolom|Tipe|Keterangan|
|---|---|---|
|id|uuid (PK)|default `gen_random_uuid()`|
|title|text|Judul proyek (NOT NULL)|
|slug|text|Unique, untuk URL (`/projects/[slug]`)|
|short_description|text|Deskripsi singkat untuk card|
|long_description|text|Deskripsi lengkap (mendukung markdown)|
|thumbnail_url|text|Gambar utama/cover|
|tech_stack|text[]|Array teknologi, misal `{Next.js, Supabase, Tailwind}`|
|category|text|Misal: "Web", "Mobile", "API"|
|demo_url|text|Link live demo|
|repo_url|text|Link GitHub repository|
|is_featured|boolean|default `false`|
|display_order|integer|Untuk urutan tampil|
|status|text|`draft` / `published`, default `draft`|
|created_at|timestamptz|default `now()`|
|updated_at|timestamptz|default `now()`|

#### Tabel: `project_images`

|Kolom|Tipe|Keterangan|
|---|---|---|
|id|uuid (PK)|default `gen_random_uuid()`|
|project_id|uuid (FK → projects.id)|on delete cascade|
|image_url|text|URL gambar dari Storage|
|caption|text|Keterangan gambar (opsional)|
|display_order|integer|Urutan galeri|

#### Tabel: `skills`

|Kolom|Tipe|Keterangan|
|---|---|---|
|id|uuid (PK)|default `gen_random_uuid()`|
|name|text|Nama skill, misal "Next.js"|
|category|text|Misal: "Frontend", "Backend", "Tools", "Design"|
|proficiency|integer|Skala 1-100 (opsional)|
|icon_url|text|URL/nama ikon (opsional)|
|display_order|integer||

#### Tabel: `experiences`

|Kolom|Tipe|Keterangan|
|---|---|---|
|id|uuid (PK)|default `gen_random_uuid()`|
|type|text|`work` atau `education`|
|title|text|Jabatan/gelar, misal "Software Engineer"|
|institution|text|Nama perusahaan/sekolah|
|location|text|Lokasi (opsional)|
|description|text|Deskripsi tugas/pencapaian|
|start_date|date||
|end_date|date|nullable (null = "sekarang/present")|
|display_order|integer||

#### Tabel: `blog_posts` (opsional)

|Kolom|Tipe|Keterangan|
|---|---|---|
|id|uuid (PK)|default `gen_random_uuid()`|
|title|text||
|slug|text|Unique|
|excerpt|text|Ringkasan singkat|
|content|text|Isi artikel (Markdown/MDX)|
|cover_image_url|text||
|tags|text[]||
|status|text|`draft` / `published`|
|published_at|timestamptz|nullable|
|created_at|timestamptz|default `now()`|
|updated_at|timestamptz|default `now()`|

#### Tabel: `messages`

|Kolom|Tipe|Keterangan|
|---|---|---|
|id|uuid (PK)|default `gen_random_uuid()`|
|name|text|NOT NULL|
|email|text|NOT NULL|
|subject|text||
|message|text|NOT NULL|
|is_read|boolean|default `false`|
|created_at|timestamptz|default `now()`|

### 7.3 Row Level Security (RLS) Policies

Prinsip umum: **Semua tabel diaktifkan RLS**. Data publik (`projects`, `skills`, `experiences`, `blog_posts` dengan status `published`, `profile`) dapat **dibaca (SELECT)** oleh siapa saja (`anon` dan `authenticated`), namun **hanya admin (authenticated dengan role tertentu)** yang dapat **INSERT/UPDATE/DELETE**.

Contoh kebijakan untuk tabel `projects`:

```sql
-- Aktifkan RLS
alter table projects enable row level security;

-- Publik hanya bisa SELECT proyek berstatus 'published'
create policy "Public can view published projects"
on projects for select
using (status = 'published');

-- Admin (authenticated user tertentu) bisa melakukan semua operasi
create policy "Admin full access"
on projects for all
using (auth.uid() = 'UUID_ADMIN_ANDA')
with check (auth.uid() = 'UUID_ADMIN_ANDA');
```

Kebijakan serupa diterapkan untuk `skills`, `experiences`, `blog_posts`, `project_images`, dan `profile`.

Untuk tabel `messages`:

```sql
alter table messages enable row level security;

-- Siapa saja (termasuk anon) boleh INSERT (submit form kontak)
create policy "Anyone can send a message"
on messages for insert
with check (true);

-- Hanya admin yang boleh SELECT/UPDATE/DELETE
create policy "Only admin can read messages"
on messages for select
using (auth.uid() = 'UUID_ADMIN_ANDA');

create policy "Only admin can update messages"
on messages for update
using (auth.uid() = 'UUID_ADMIN_ANDA');
```

> **Catatan:** Untuk multi-admin, sebaiknya buat tabel `user_roles (user_id, role)` dan gunakan subquery dalam policy, bukan hardcode UUID.

### 7.4 Supabase Storage Buckets

|Bucket|Akses|Isi|
|---|---|---|
|`avatars`|Public read, admin write|Foto profil|
|`project-images`|Public read, admin write|Thumbnail & galeri proyek|
|`resume`|Public read, admin write|File CV/resume (PDF)|
|`blog-images`|Public read, admin write|Gambar cover artikel blog|

---

## 8. Struktur Halaman & Routing

### 8.1 Halaman Publik

|Route|Deskripsi|Rendering|
|---|---|---|
|`/`|Home/Landing page|SSG/ISR|
|`/about`|Tentang saya|SSG/ISR|
|`/projects`|Daftar semua proyek|SSG/ISR|
|`/projects/[slug]`|Detail proyek|SSG/ISR (`generateStaticParams`)|
|`/blog`|Daftar artikel blog|SSG/ISR|
|`/blog/[slug]`|Detail artikel blog|SSG/ISR|
|`/contact`|Form kontak|SSR (form perlu interaktivitas)|

### 8.2 Halaman Admin (Protected)

|Route|Deskripsi|
|---|---|
|`/admin/login`|Halaman login admin|
|`/admin`|Dashboard overview (statistik)|
|`/admin/profile`|Kelola data profil|
|`/admin/projects`|Daftar & kelola proyek|
|`/admin/projects/new`|Tambah proyek baru|
|`/admin/projects/[id]/edit`|Edit proyek|
|`/admin/skills`|Kelola skill|
|`/admin/experiences`|Kelola pengalaman & pendidikan|
|`/admin/blog`|Daftar & kelola artikel blog|
|`/admin/blog/new`|Tulis artikel baru|
|`/admin/blog/[id]/edit`|Edit artikel|
|`/admin/messages`|Daftar pesan masuk|

### 8.3 Middleware

Sistem harus memiliki `middleware.ts` di root project untuk:

- Memvalidasi session Supabase pada setiap request ke `/admin/**`.
- Melakukan redirect ke `/admin/login` jika session tidak valid.
- Melakukan refresh token secara otomatis (menggunakan `@supabase/ssr`).

---

## 9. Desain API / Server Actions

Karena menggunakan Next.js App Router, sebagian besar operasi data dapat dilakukan melalui **Server Actions**, namun beberapa operasi (misal untuk dikonsumsi client-side secara dinamis atau webhook) tetap menggunakan **Route Handlers** (`app/api/**`).

### 9.1 Server Actions (contoh)

|Fungsi|Deskripsi|
|---|---|
|`createProject(data)`|Menambahkan proyek baru (admin only)|
|`updateProject(id, data)`|Mengubah data proyek (admin only)|
|`deleteProject(id)`|Menghapus proyek (admin only)|
|`submitContactMessage(data)`|Menyimpan pesan dari form kontak (public)|
|`uploadFile(file, bucket)`|Upload file ke Supabase Storage (admin only)|
|`updateProfile(data)`|Update data profil (admin only)|

### 9.2 Route Handlers (jika diperlukan)

|Endpoint|Method|Deskripsi|
|---|---|---|
|`/api/contact`|POST|Alternatif endpoint untuk submit form kontak (jika tidak pakai Server Action, misal untuk integrasi eksternal)|
|`/api/revalidate`|POST|Webhook untuk trigger revalidasi ISR setelah admin update konten|
|`/api/og`|GET|Generate dynamic Open Graph image (opsional, pakai `next/og`)|

### 9.3 Validasi Data

- Seluruh input dari form (baik client maupun server) divalidasi menggunakan **Zod schema** yang didefinisikan satu kali dan digunakan bersama (shared schema) antara client dan server untuk konsistensi.

---

## 10. Autentikasi & Otorisasi

### 10.1 Metode Autentikasi

- **Email & Password** melalui Supabase Auth sebagai metode utama untuk login admin.
- **OAuth (Google)** dapat ditambahkan sebagai alternatif login (opsional).

### 10.2 Alur Autentikasi

1. Admin membuka `/admin/login`, memasukkan email & password.
2. Sistem memanggil `supabase.auth.signInWithPassword()`.
3. Jika berhasil, Supabase mengembalikan session (access token & refresh token) yang disimpan sebagai cookie melalui `@supabase/ssr`.
4. `middleware.ts` memverifikasi cookie session pada setiap request ke rute `/admin/**`.
5. Jika session valid, request dilanjutkan; jika tidak, redirect ke `/admin/login`.

### 10.3 Otorisasi

- Karena hanya ada satu admin (portfolio personal), otorisasi dapat disederhanakan dengan mengecek `user.id` terhadap satu UUID admin tertentu, atau menggunakan custom claim/role di Supabase Auth (`app_metadata.role = 'admin'`) untuk fleksibilitas ke depan (multi-admin).

---

## 11. Struktur Folder Project

Struktur project menggunakan pendekatan **modular per-fitur (feature-based architecture)**. Setiap fitur (`projects`, `blog`, `skills`, `experiences`, `messages`, `profile`, `auth`, `contact`) memiliki folder sendiri di dalam `features/`, berisi `components`, `hooks`, `services`, `types`, `constants`, dan `schemas` miliknya masing-masing. Folder `app/` hanya berisi routing (page & layout) yang meng-import dari `features/`.

```
portfolio-app/
├── app/
│   ├── (public)/
│   │   ├── page.tsx                        # Home
│   │   ├── about/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   └── contact/page.tsx
│   ├── admin/
│   │   ├── layout.tsx                      # Layout dengan sidebar admin
│   │   ├── page.tsx                        # Dashboard overview
│   │   ├── login/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   ├── new/page.tsx
│   │   │   └── [id]/edit/page.tsx
│   │   ├── skills/page.tsx
│   │   ├── experiences/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   ├── new/page.tsx
│   │   │   └── [id]/edit/page.tsx
│   │   └── messages/page.tsx
│   ├── api/
│   │   ├── contact/route.ts
│   │   └── revalidate/route.ts
│   ├── layout.tsx                          # Root layout (provider QueryClient, ThemeProvider, dll)
│   └── globals.css
│
├── features/                               # <-- Modular per fitur
│   ├── auth/
│   │   ├── components/                     # LoginForm, LogoutButton
│   │   ├── hooks/                          # useLogin, useSession
│   │   ├── services/                       # authService.ts (panggil Supabase Auth)
│   │   ├── schemas/                        # loginSchema.ts (Zod)
│   │   ├── types/                          # auth.types.ts
│   │   └── constants/                      # auth.constants.ts
│   │
│   ├── projects/
│   │   ├── components/                     # ProjectCard, ProjectGrid, ProjectForm, ProjectGallery
│   │   ├── hooks/                          # useProjects, useProjectDetail, useCreateProject, useUpdateProject, useDeleteProject
│   │   ├── services/                       # project.service.ts (query/mutasi ke Supabase)
│   │   ├── schemas/                        # project.schema.ts (Zod)
│   │   ├── types/                          # project.types.ts
│   │   └── constants/                      # project.constants.ts (kategori, status, dll)
│   │
│   ├── blog/
│   │   ├── components/                     # BlogCard, BlogList, BlogEditor, BlogContent
│   │   ├── hooks/                          # useBlogPosts, useBlogDetail, useCreatePost, dst
│   │   ├── services/                       # blog.service.ts
│   │   ├── schemas/                        # blog.schema.ts
│   │   ├── types/                          # blog.types.ts
│   │   └── constants/                      # blog.constants.ts
│   │
│   ├── skills/
│   │   ├── components/                     # SkillBadge, SkillList, SkillForm
│   │   ├── hooks/                          # useSkills, useCreateSkill, dst
│   │   ├── services/                       # skill.service.ts
│   │   ├── schemas/                        # skill.schema.ts
│   │   ├── types/                          # skill.types.ts
│   │   └── constants/                      # skill.constants.ts (daftar kategori)
│   │
│   ├── experiences/
│   │   ├── components/                     # ExperienceTimeline, ExperienceForm
│   │   ├── hooks/                          # useExperiences, useCreateExperience, dst
│   │   ├── services/                       # experience.service.ts
│   │   ├── schemas/                        # experience.schema.ts
│   │   ├── types/                          # experience.types.ts
│   │   └── constants/                      # experience.constants.ts
│   │
│   ├── messages/
│   │   ├── components/                     # MessageList, MessageItem
│   │   ├── hooks/                          # useMessages, useMarkAsRead, useDeleteMessage
│   │   ├── services/                       # message.service.ts
│   │   ├── schemas/                        # message.schema.ts
│   │   ├── types/                          # message.types.ts
│   │   └── constants/
│   │
│   ├── contact/
│   │   ├── components/                     # ContactForm
│   │   ├── hooks/                          # useSubmitContact
│   │   ├── services/                       # contact.service.ts
│   │   ├── schemas/                        # contact.schema.ts (Zod, dipakai client & server)
│   │   ├── types/                          # contact.types.ts
│   │   └── constants/
│   │
│   └── profile/
│       ├── components/                     # ProfileForm, AvatarUploader, ResumeUploader
│       ├── hooks/                          # useProfile, useUpdateProfile
│       ├── services/                       # profile.service.ts
│       ├── schemas/                        # profile.schema.ts
│       ├── types/                          # profile.types.ts
│       └── constants/
│
├── components/                             # Komponen benar-benar global/shared, lintas fitur
│   ├── ui/                                 # shadcn/ui components (button, dialog, input, dll)
│   └── layout/                             # Navbar, Footer, Sidebar, AdminSidebar
│
├── stores/                                 # Zustand stores (state UI global, bukan server state)
│   ├── useSidebarStore.ts
│   ├── useThemeStore.ts
│   └── useFilterStore.ts                   # misal: filter kategori di halaman projects
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts                       # Supabase client (browser)
│   │   ├── server.ts                       # Supabase client (server component/action)
│   │   └── middleware.ts                   # Helper untuk middleware
│   ├── query/
│   │   └── query-client.ts                 # Konfigurasi QueryClient (TanStack Query)
│   └── utils.ts
│
├── actions/                                # Server Actions (dipanggil dari hooks/services tiap fitur)
│   ├── project.actions.ts
│   ├── blog.actions.ts
│   ├── skill.actions.ts
│   ├── experience.actions.ts
│   ├── message.actions.ts
│   ├── contact.actions.ts
│   └── profile.actions.ts
│
├── types/
│   └── database.types.ts                   # Auto-generated dari Supabase CLI (global, dipakai semua fitur)
│
├── providers/
│   └── query-provider.tsx                  # Wrapper <QueryClientProvider>
│
├── middleware.ts
├── next.config.js
├── tailwind.config.ts
├── .env.local
└── package.json
```

### 11.1 Konvensi Modular per Fitur

- Setiap folder di `features/` bersifat **self-contained**: idealnya tidak saling import langsung antar fitur (kecuali lewat `types` atau `lib` yang sifatnya generik) untuk menjaga low-coupling.
- **`services/`** — berisi fungsi murni yang berkomunikasi dengan Supabase (baik lewat `supabase-js` client langsung untuk read, maupun memanggil `actions/` untuk write/mutasi yang butuh privilese server).
- **`hooks/`** — berisi custom hooks berbasis TanStack Query (`useQuery`/`useMutation`) yang membungkus pemanggilan `services/`, sehingga komponen tidak perlu tahu detail fetching.
- **`schemas/`** — berisi Zod schema untuk validasi form (dipakai bareng oleh React Hook Form di client dan Server Action di server, agar validasi konsisten).
- **`types/`** — tipe data TypeScript spesifik fitur (bisa extend dari `types/database.types.ts` global).
- **`constants/`** — nilai statis seperti daftar kategori, status enum, default pagination size, dll.
- **`components/`** — UI spesifik fitur tersebut (misal `ProjectCard` hanya dipakai di fitur `projects`), berbeda dengan `components/ui` yang isinya adalah primitives shadcn/ui yang reusable lintas fitur.

---

## 12. UI/UX Requirements

### 12.1 Prinsip Desain

- Desain minimalis, modern, dan mencerminkan personal branding pemilik.
- Konsisten menggunakan design system (spacing, typography scale, color palette) melalui Tailwind config.
- Mendukung **dark mode** dan **light mode** dengan toggle.

### 12.2 Komponen Utama

- Navbar responsif (hamburger menu di mobile).
- Hero section dengan animasi masuk (fade-in/slide-up via Framer Motion).
- Grid/card proyek dengan hover effect.
- Timeline untuk pengalaman & pendidikan.
- Skeleton loading state saat data sedang di-fetch.
- Toast notification untuk feedback aksi (submit form, error, sukses).

### 12.3 Aksesibilitas

- Semua gambar wajib memiliki atribut `alt`.
- Kontras warna teks-background minimal rasio 4.5:1.
- Navigasi dapat diakses penuh via keyboard.
- Gunakan elemen semantik HTML5 (`<nav>`, `<main>`, `<section>`, `<footer>`).

---

## 13. SEO & Performance

### 13.1 SEO

- Gunakan Next.js Metadata API (`generateMetadata`) untuk setiap halaman.
- Sediakan `sitemap.xml` otomatis (`app/sitemap.ts`).
- Sediakan `robots.txt` (`app/robots.ts`).
- Implementasi **JSON-LD structured data** (schema.org `Person`, `CreativeWork` untuk proyek).
- Open Graph & Twitter Card image untuk setiap halaman (bisa dinamis via `next/og`).

### 13.2 Performance

- Gunakan `next/image` untuk optimasi gambar otomatis.
- Terapkan **ISR** (`revalidate`) pada halaman yang datanya jarang berubah, dan trigger revalidasi manual (on-demand) saat admin update konten.
- Lazy load komponen non-kritikal (misal galeri, komentar).
- Minimalkan penggunaan client component; prioritaskan **Server Components**.
- Font optimization menggunakan `next/font`.

---

## 14. Deployment & DevOps

### 14.1 Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=        # hanya digunakan di server, jangan expose ke client
RESEND_API_KEY=                   # jika menggunakan Resend untuk email
NEXT_PUBLIC_SITE_URL=
```

### 14.2 Alur Deployment

1. Push kode ke repository GitHub.
2. Hubungkan repository ke Vercel.
3. Konfigurasi environment variables di dashboard Vercel.
4. Vercel otomatis build & deploy setiap kali ada push ke branch `main` (CI/CD).
5. Setup custom domain (opsional) melalui pengaturan Vercel.

### 14.3 Supabase Setup

1. Buat project baru di Supabase.
2. Jalankan migration SQL untuk membuat seluruh tabel (lihat bagian 7).
3. Aktifkan RLS dan terapkan policy untuk setiap tabel.
4. Buat bucket storage yang diperlukan beserta policy aksesnya.
5. (Opsional) Gunakan Supabase CLI untuk generate TypeScript types: `supabase gen types typescript`.

---

## 15. Rencana Pengujian (Testing)

|Jenis Testing|Tools|Cakupan|
|---|---|---|
|Unit Testing|Vitest / Jest|Fungsi utilitas, validasi Zod schema|
|Integration Testing|Vitest + Supabase local (Docker)|Server Actions, query database|
|E2E Testing|Playwright|Alur login admin, submit form kontak, CRUD proyek|
|Manual Testing|-|Responsivitas cross-device, aksesibilitas, cross-browser|
|Performance Testing|Lighthouse CI|Skor performance setiap halaman publik|

### 15.1 Skenario Uji Utama

- Admin berhasil login dengan kredensial valid.
- Admin gagal login dengan kredensial salah (error message muncul).
- Admin berhasil menambah, mengubah, dan menghapus proyek.
- Visitor berhasil mengirim pesan melalui form kontak dan menerima notifikasi sukses.
- Visitor tidak dapat mengakses `/admin/**` tanpa login (redirect ke login).
- Halaman publik tetap dapat diakses meskipun tidak login.

---

## 16. Roadmap Pengembangan

|Fase|Deskripsi|Estimasi Waktu|
|---|---|---|
|Fase 1|Setup project (Next.js, Tailwind, Supabase, struktur folder)|2-3 hari|
|Fase 2|Desain & implementasi database + RLS policies|2 hari|
|Fase 3|Implementasi autentikasi admin|1-2 hari|
|Fase 4|Pengembangan halaman publik (Home, About, Projects, Contact)|5-7 hari|
|Fase 5|Pengembangan dashboard admin (CRUD semua modul)|6-8 hari|
|Fase 6|Implementasi blog (opsional)|3-4 hari|
|Fase 7|SEO, optimasi performance, aksesibilitas|2-3 hari|
|Fase 8|Testing menyeluruh (unit, integration, E2E)|3 hari|
|Fase 9|Deployment & konfigurasi domain|1 hari|
|Fase 10|Dokumentasi & maintenance plan|1 hari|

**Total estimasi: ± 26-34 hari kerja** (dapat disesuaikan dengan ketersediaan waktu developer).

---

## 17. Lampiran

### 17.1 Contoh `.env.local`

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
RESEND_API_KEY=your-resend-key
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### 17.2 Referensi Package Utama (`package.json` - dependencies inti)

```json
{
  "dependencies": {
    "next": "^15.x",
    "react": "^19.x",
    "react-dom": "^19.x",
    "@supabase/supabase-js": "^2.x",
    "@supabase/ssr": "^0.x",
    "@tanstack/react-query": "^5.x",
    "@tanstack/react-query-devtools": "^5.x",
    "zustand": "^4.x",
    "tailwindcss": "^3.x",
    "framer-motion": "^11.x",
    "react-hook-form": "^7.x",
    "@hookform/resolvers": "^3.x",
    "zod": "^3.x",
    "lucide-react": "^0.x",
    "date-fns": "^3.x"
  }
}
```

### 17.3 Catatan Tambahan

- Dokumen ini dapat diperbarui seiring berjalannya development apabila ditemukan kebutuhan baru.
- Fitur blog, analytics, dan multi-admin bersifat **opsional** dan dapat ditunda ke fase pengembangan berikutnya (v2) apabila waktu terbatas.
- Disarankan menggunakan **Supabase CLI** untuk local development (menjalankan Supabase secara lokal via Docker) agar development lebih cepat dan tidak selalu bergantung pada koneksi ke instance cloud.

---

**Akhir Dokumen**