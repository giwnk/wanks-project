# Micro-Tasks: Refactor Prioritas 1 — Keamanan & Bug Kritis (`wanks-project`)

- **Sumber Input:** Hasil Audit Arsitektur `wanks-project` — **Prioritas 1 (Keamanan & Bug Kritis)**
- **Tujuan Akhir:** Layout publik dan admin terisolasi bersih via Route Group tanpa kebocoran env publik, `middleware.ts` aman dan tidak memperlambat halaman publik, `auth.service.ts` berjalan murni di server secara fail-closed, serta bug pagination `techStack` dan query `getRecentMessage` beres.
- **Estimasi Fokus:** 4 Kelompok Task (`T1`–`T4`), total 16 micro-task ringan (5–15 menit per micro-task).

> **Cara Pakai:**
> - Kerjakan urut dari `T1.1` ke bawah, satu sub-task satu waktu.
> - Jika ada sub-task yang masih terasa bingung atau terlalu luas, cukup bilang **"pecah lagi [ID]"** (contoh: *"pecah lagi T4.2"*).
> - Pastikan dev server (`npm run dev` / `bun dev`) jalan agar tiap selesai 1 kelompok task bisa langsung dites di browser.

---

## Ringkasan Scope Folder & File (Prioritas 1)

| Task | Folder / File yang Disentuh | Aksi |
| --- | --- | --- |
| **T1** | `src/app/(public)/layout.tsx` | **Buat baru** |
| **T1** | `src/app/page.tsx`, `about-me/`, `projects/`, `certificates/` | **Pindah** ke `src/app/(public)/` |
| **T1** | `src/app/layout.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx` | **Edit** |
| **T2** | `src/middleware.ts`, `.env.local`, `.env.example` | **Edit / Cek** |
| **T3** | `src/features/admin/services/auth.service.ts` | **Edit** |
| **T4** | `src/features/projects/services/project.service.ts`, `src/features/admin/services/dashboard.service.ts` | **Edit** |

---

## Daftar Micro-Tasks

### T1 — Isolasi Layout Publik dengan Next.js Route Group `(public)`
- **Scope Folder & File:**
  - `src/app/(public)/layout.tsx` *(baru)*
  - `src/app/page.tsx`, `src/app/about-me/`, `src/app/projects/`, `src/app/certificates/` *(pindah ke `src/app/(public)/`)*
  - `src/app/layout.tsx`, `src/components/Navbar.tsx`, `src/components/Footer.tsx` *(edit)*
- **Kenapa ini dulu:** Menghilangkan hack `if (pathname === ...)` di `Navbar` & `Footer` sekaligus mencegah kebocoran `NEXT_PUBLIC_ADMIN_SECRET_PATH` ke bundle JS browser.

- [ ] **T1.1 — Buat file layout khusus halaman publik `src/app/(public)/layout.tsx`**
  - **Cara kerjakan:**
    1. Buat folder `src/app/(public)/` dan file `layout.tsx` di dalamnya.
    2. Import `Navbar` dari `@/components/Navbar` dan `Footer` dari `@/components/Footer`.
    3. Export `PublicLayout({ children })` yang merender `<Navbar />`, `{children}`, dan `<Footer />`.
  - **Selesai jika:** File `src/app/(public)/layout.tsx` ada dan tidak ada error TypeScript.

- [ ] **T1.2 — Pindahkan 4 route publik ke dalam `src/app/(public)/`**
  - **Cara kerjakan:**
    1. Pindahkan `src/app/page.tsx` → `src/app/(public)/page.tsx`.
    2. Pindahkan folder `src/app/about-me/`, `src/app/projects/`, dan `src/app/certificates/` ke dalam `src/app/(public)/`.
    3. Cek ulang seluruh import di file-file yang dipindah — karena sudah memakai alias `@/...`, seharusnya tidak ada import relatif yang rusak (kecuali ada `./` lokal, biarkan tetap aman).
  - **Selesai jika:** Struktur `src/app/` hanya berisi `(public)/`, `(admin)/`, `layout.tsx`, dan `globals.css`.

- [ ] **T1.3 — Bersihkan `src/app/layout.tsx` agar murni jadi RootLayout**
  - **Cara kerjakan:**
    1. Buka `src/app/layout.tsx`.
    2. Hapus import `Navbar` dan `Footer`.
    3. Hapus `<Navbar />` dan `<Footer />` dari JSX di dalam `<Providers>`, sehingga tinggal:
       ```tsx
       <Providers>
         {children}
         <Toaster />
       </Providers>
       ```
  - **Selesai jika:** `RootLayout` hanya mengurus font, `Providers`, `{children}`, dan `Toaster`.

- [ ] **T1.4 — Hapus hack `pathname` & `NEXT_PUBLIC_ADMIN_SECRET_PATH` di `Navbar.tsx` dan `Footer.tsx`**
  - **Cara kerjakan:**
    1. Buka `src/components/Navbar.tsx`, hapus blok `adminSecretSlug`, `adminSecretPath`, dan `if (pathname === "/admin-login" ...) return null;` (baris 21–34).
    2. Buka `src/components/Footer.tsx`, hapus blok `usePathname`, `adminSecretSlug`, `adminSecretPath`, dan `if (...) return null;` (baris 5, 9, 14–27).
    3. Tes di browser: buka `/`, `/about-me`, `/projects`, `/certificates` (Navbar & Footer tampil normal), lalu buka route admin (Navbar & Footer tidak ikut muncul).
  - **Selesai jika:** Tidak ada lagi string `ADMIN_SECRET_PATH` atau `/admin-dashboard` di `Navbar.tsx` dan `Footer.tsx`, dan semua halaman tampil sesuai layout masing-masing.

---

### T2 — Perketat `src/middleware.ts` (Hapus Fallback Secret Slug & Batasi `updateSession`)
- **Scope Folder & File:**
  - `src/middleware.ts` *(edit)*
  - `.env.local` & `.env.example` *(verifikasi)*
- **Kenapa ini penting:** Saat ini `updateSession()` memanggil `supabase.auth.getUser()` di **setiap** kunjungan halaman publik (menambah latency), dan fallback `"gatedev-wanks-796"` masih ter-hardcode di repo.

- [ ] **T2.1 — Pastikan environment variable admin benar di `.env.local` dan `.env.example`**
  - **Cara kerjakan:**
    1. Buka `.env.local` (lokal kamu) dan pastikan `ADMIN_SECRET_PATH` dan `ADMIN_EMAIL` sudah terisi.
    2. Pastikan **tidak ada** variabel `NEXT_PUBLIC_ADMIN_SECRET_PATH` atau `NEXT_PUBLIC_ADMIN_EMAIL` di `.env.local` maupun `.env.example`.
  - **Selesai jika:** Hanya `ADMIN_SECRET_PATH` dan `ADMIN_EMAIL` (tanpa prefix `NEXT_PUBLIC_`) yang dipakai untuk konfigurasi admin.

- [ ] **T2.2 — Hapus fallback hardcoded `"gatedev-wanks-796"` di `src/middleware.ts`**
  - **Cara kerjakan:**
    1. Buka `src/middleware.ts` baris 9–10.
    2. Ubah dari:
       ```ts
       const adminSecretSlug = (process.env.ADMIN_SECRET_PATH || "gatedev-wanks-796").replace(/^\/+|\/+$/g, "");
       const adminSecretPath = `/${adminSecretSlug}`;
       ```
       menjadi:
       ```ts
       const adminSecretSlug = (process.env.ADMIN_SECRET_PATH || "").replace(/^\/+|\/+$/g, "");
       const adminSecretPath = adminSecretSlug ? `/${adminSecretSlug}` : null;
       ```
    3. Pastikan pengecekan secret route memakai `if (adminSecretPath && normalizedPath === adminSecretPath)`.
  - **Selesai jika:** Tidak ada lagi string `"gatedev-wanks-796"` di codebase.

- [ ] **T2.3 — Batasi pemanggilan `updateSession(request)` hanya untuk route admin**
  - **Cara kerjakan:**
    1. Di `src/middleware.ts`, hitung `normalizedPath` dan `adminSecretPath` **sebelum** memanggil `await updateSession(request)`.
    2. Buat pengecekan cepat:
       ```ts
       const isAdminLoginRoute = normalizedPath === "/admin-login";
       const isAdminDashboardRoute = normalizedPath.startsWith("/admin-dashboard");
       const isAdminSecretRoute = Boolean(adminSecretPath && normalizedPath === adminSecretPath);

       if (!isAdminLoginRoute && !isAdminDashboardRoute && !isAdminSecretRoute) {
         return NextResponse.next();
       }
       ```
    3. Baru setelah lolos guard di atas, panggil `const { supabaseResponse, user } = await updateSession(request);`.
    4. *(Opsional tambahan)* Jika `isAdminLoginRoute` terakses langsung, kamu bahkan bisa langsung rewrite ke `/404` sebelum `updateSession()`.
  - **Selesai jika:** Request ke `/`, `/about-me`, `/projects`, `/certificates` langsung `NextResponse.next()` tanpa hit Supabase Auth.

- [ ] **T2.4 — Verifikasi manual seluruh skenario routing admin & publik**
  - **Cara kerjakan:**
    1. Jalankan dev server, buka `/` dan `/projects` → pastikan loading cepat & normal.
    2. Buka `/admin-login` dan `/admin-dashboard` saat belum login → harus tampil `404`.
    3. Buka `/<isi-ADMIN_SECRET_PATH>` saat belum login → harus menampilkan halaman login dengan URL tetap di secret path.
  - **Selesai jika:** Ketiga skenario bekerja persis seperti ekspektasi tanpa redirect loop.

---

### T3 — Amankan `auth.service.ts` Menjadi Server-Side (`"use server"`) & Fail-Closed
- **Scope Folder & File:**
  - `src/features/admin/services/auth.service.ts` *(edit)*
  - `src/shared/stores/useAuthStore.ts`, `src/lib/admin-auth.ts` *(cek kompatibilitas)*
- **Kenapa ini penting:** Tanpa `"use server"`, `process.env.ADMIN_EMAIL` bernilai `undefined` di browser dan kondisi `if (adminEmail && ...)` menjadi *fail-open* (user non-admin bisa lolos).

- [ ] **T3.1 — Tambahkan `"use server"` dan gunakan Supabase Server Client langsung di `auth.service.ts`**
  - **Cara kerjakan:**
    1. Buka `src/features/admin/services/auth.service.ts`.
    2. Tambahkan `"use server";` di baris pertama file.
    3. Ganti import `getSupabase` dari `@/lib/supabase/get-supabase` menjadi `import { createClient } from "@/lib/supabase/server";` dan ganti semua `await getSupabase()` menjadi `await createClient()`.
  - **Selesai jika:** Semua fungsi di `auth.service.ts` (`signInWithPassword`, `signOut`, `getCurrentAdmin`) murni dieksekusi di server sebagai Server Actions.

- [ ] **T3.2 — Buat helper `isAuthorizedAdminEmail` yang bersifat fail-closed**
  - **Cara kerjakan:**
    1. Di bagian atas `src/features/admin/services/auth.service.ts` (sebagai fungsi non-exported atau di helper server terpisah), buat fungsi:
       ```ts
       function isAuthorizedAdminEmail(email?: string | null): boolean {
         const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
         if (!adminEmail || !email) return false;
         return email.trim().toLowerCase() === adminEmail;
       }
       ```
    2. Hapus seluruh referensi ke `process.env.NEXT_PUBLIC_ADMIN_EMAIL`.
  - **Selesai jika:** Jika `ADMIN_EMAIL` kosong/tidak diset di server, fungsi mengembalikan `false` (tidak pernah lolos diam-diam).

- [ ] **T3.3 — Terapkan `isAuthorizedAdminEmail` di `signInWithPassword` dan `getCurrentAdmin`**
  - **Cara kerjakan:**
    1. Di `signInWithPassword()` (baris 34–49): ganti blok cek email lama dengan:
       ```ts
       if (!isAuthorizedAdminEmail(data.user.email)) {
         await supabase.auth.signOut();
         return { success: false, error: MESSAGES.ERROR.FORBIDDEN };
       }
       ```
    2. Di `getCurrentAdmin()` (baris 117–130): ganti blok cek email lama dengan:
       ```ts
       if (!isAuthorizedAdminEmail(user.email)) {
         return { success: false, error: MESSAGES.ERROR.FORBIDDEN };
       }
       ```
  - **Selesai jika:** Kedua fungsi memakai aturan fail-closed yang sama tanpa duplikasi logika env.

- [ ] **T3.4 — Cek kompatibilitas pemanggil (`useAuthStore.ts` & `admin-auth.ts`)**
  - **Cara kerjakan:**
    1. Cek `src/shared/stores/useAuthStore.ts` dan `src/lib/admin-auth.ts` — pastikan tidak ada error import saat memanggil Server Action dari `auth.service.ts` (semua fungsi di file `"use server"` harus `async`, dan ketiganya sudah `async`).
    2. Jalankan `npm run build` (atau `bun run build`) untuk memastikan bundler Next.js tidak protes soal `"use server"`.
  - **Selesai jika:** Build sukses tanpa error di `auth.service.ts`, `useAuthStore.ts`, maupun `admin-auth.ts`.

---

### T4 — Perbaiki Bug Pagination Filter `techStack` & Limit `getRecentMessage()`
- **Scope Folder & File:**
  - `src/features/projects/services/project.service.ts` *(edit)*
  - `src/features/admin/services/dashboard.service.ts` *(edit)*
- **Kenapa ini penting:** Filter `techStack` saat ini berjalan di JS *setelah* `.range(from, to)` di SQL, sehingga `totalItems`/`totalPages` salah dan halaman bisa kosong. Sementara `getRecentMessage()` mengambil semua pesan `UNREAD` tanpa urutan maupun batas jumlah.

- [ ] **T4.1 — Perbaiki query `getProjects()` agar filter `techStack` dieksekusi di SQL sebelum pagination**
  - **Cara kerjakan:**
    1. Buka `src/features/projects/services/project.service.ts` (`getProjects`, baris 35–104).
    2. Tentukan apakah filter `techStack` aktif:
       ```ts
       const hasTechStackFilter = Boolean(techStack.trim() && techStack !== "Semua");
       ```
    3. Ubah string `select` secara dinamis agar memakai inner join (`tags!inner(*)`) saat filter aktif:
       ```ts
       const selectQuery = hasTechStackFilter
         ? `*, tags!inner (*)`
         : `*, tags (*)`;

       let query = supabase
         .from("projects")
         .select(selectQuery, { count: "exact" });
       ```
    4. Tambahkan filter sebelum `.order(...)` dan `.range(from, to)`:
       ```ts
       if (hasTechStackFilter) {
         query = query.ilike("tags.name", `%${techStack.trim()}%`);
       }
       ```
    5. Hapus blok filter JS di baris 96–103 (`formattedData = formattedData.filter(...)`).
    6. *Catatan penting:* Saat `tags!inner(*)` dipakai dengan filter `tags.name`, array `item.tags` yang kembali hanya berisi tag yang cocok dengan filter — jika card tetap perlu menampilkan semua tag milik project, cek hasilnya di UI; jika terpotong, nanti kita pecah `T4.1` jadi 2 langkah query ID project dulu lalu fetch full tags.
  - **Selesai jika:** Filter `techStack` di `/projects` menghasilkan `totalItems`, `totalPages`, dan isi halaman yang akurat sejak SQL.

- [ ] **T4.2 — Tambahkan `.order()` & `.limit(5)` di `getRecentMessage()` + hapus unused import**
  - **Cara kerjakan:**
    1. Buka `src/features/admin/services/dashboard.service.ts`.
    2. Hapus unused import `import { getFeaturedProject } from "@/features/home/services/home.service";` di baris 7.
    3. Di `getRecentMessage()` (baris 75–78), ubah query menjadi:
       ```ts
       const { data, error } = await supabase
         .from("messages")
         .select("*")
         .eq("status", MESSAGE_STATUS.UNREAD)
         .order("created_at", { ascending: false })
         .limit(5);
       ```
  - **Selesai jika:** `getRecentMessage()` selalu mengembalikan maksimal 5 pesan unread terbaru, dan tidak ada unused import lintas-fitur.

- [ ] **T4.3 — Verifikasi akhir Prioritas 1 (`lint` + `build` + uji cepat di browser)**
  - **Cara kerjakan:**
    1. Jalankan `npm run lint` dan `npm run build` (atau `bun run lint` & `bun run build`).
    2. Buka `/projects` di browser, coba pilih salah satu filter `Tech Stack`, lalu cek apakah pagination dan daftar card cocok.
  - **Selesai jika:** Lint & build hijau tanpa error baru, dan seluruh 4 area Prioritas 1 berfungsi normal.
