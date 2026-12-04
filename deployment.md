# Alur Deployment

Situs: **https://hesdin.cloud**

Kalau pemilik proyek bilang **"lakukan deploy"**, jalankan seluruh alur di bawah ini dari awal sampai akhir, lalu laporkan hasilnya.

## Gambaran

| Hal | Nilai |
|---|---|
| Server | VM2, alias SSH `pkksulselkvm2` (`72.62.125.71`, user `hesdin`) |
| Folder di server | `/home/hesdin/code` (salinan file, **bukan** repo git) |
| Container | `code-nginx` (dibangun dari `Dockerfile` di folder itu) |
| Routing | Caddy (`caddy-proxy`): `hesdin.cloud` -> `code-nginx:80` |
| Jaringan Docker | `nginx-proxy-network` (external) |
| Repo GitHub | `git@github.com:hesdin/hesdin-mukhsin.git` |

Container dibangun ulang di server: `npm ci && npm run build` (Node 22), hasilnya disajikan nginx. Tidak ada CI/CD, jadi deploy dilakukan manual lewat langkah di bawah.

## Langkah

Jalankan dari folder proyek lokal.

### 1. Cek kondisi lokal
```bash
git status --short
npx astro build
```
- Build harus lolos. Kalau gagal, **berhenti**, laporkan errornya, dan jangan deploy.

### 2. Commit dan push
Hanya jika ada perubahan yang belum di-commit dan pemilik meminta commit (misalnya "commit semua dan deploy"):
```bash
git add -A
git commit -m "<pesan singkat>"
git push origin <branch-aktif>
```
- Jangan commit file rahasia (`.env`, kredensial).
- Branch yang di-deploy adalah branch yang sedang aktif. Jangan menggabungkan ke `master` kecuali diminta.

### 3. Dry-run (lihat apa yang akan berubah)
```bash
rsync -avn --delete --itemize-changes \
  --exclude node_modules --exclude dist --exclude .git \
  --exclude .astro --exclude .DS_Store --exclude CLAUDE.md \
  ./ pkksulselkvm2:/home/hesdin/code/
```
- Periksa daftarnya. Isinya seharusnya hanya file yang memang diubah.
- Kalau ada baris penghapusan (`*deleting`) atau file yang tidak dikenali, **berhenti** dan tanyakan dulu ke pemilik.

### 4. Salin file ke server
```bash
rsync -a \
  --exclude node_modules --exclude dist --exclude .git \
  --exclude .astro --exclude .DS_Store --exclude CLAUDE.md \
  ./ pkksulselkvm2:/home/hesdin/code/
```
(Tanpa `--delete`, supaya tidak ada yang terhapus di server secara tidak sengaja.)

### 5. Bangun ulang dan jalankan container
```bash
ssh pkksulselkvm2 'cd /home/hesdin/code && docker compose up -d --build'
```
Proses ini sekitar 1-2 menit. Container `code-nginx` dibuat ulang otomatis.

### 6. Verifikasi
```bash
ssh pkksulselkvm2 'docker ps --filter name=code-nginx --format "{{.Names}} {{.Status}}"'
curl -s -o /dev/null -w "HTTP %{http_code}\n" https://hesdin.cloud
```
- Status container harus `Up`, dan HTTP harus `200`.
- Cek juga bahwa perubahan terbaru benar-benar muncul, misalnya dengan `curl -s https://hesdin.cloud | grep -o "<teks yang baru diubah>"`.

### 7. Laporan
Sampaikan ke pemilik:
- commit yang ter-deploy (hash dan pesan),
- status container dan HTTP,
- hal yang belum bisa dipastikan (misalnya tampilan visual yang belum dicek di browser).

## Rollback

Server tidak menyimpan riwayat git, jadi rollback dilakukan dengan men-deploy ulang versi lama dari lokal:

```bash
git log --oneline -10                       # pilih commit yang stabil
git worktree add /tmp/hesdin-rollback <hash>
rsync -a --exclude node_modules --exclude dist --exclude .git \
  --exclude .astro --exclude .DS_Store --exclude CLAUDE.md \
  /tmp/hesdin-rollback/ pkksulselkvm2:/home/hesdin/code/
ssh pkksulselkvm2 'cd /home/hesdin/code && docker compose up -d --build'
git worktree remove /tmp/hesdin-rollback
```
Lalu verifikasi seperti langkah 6.

## Catatan

- Server `pkksulselkvm2` menjalankan banyak container lain (adara, frametechid, smartlibrary, kampalodge, dan lainnya). **Jangan** menyentuh container atau konfigurasi Caddy selain `code-nginx` dan baris `hesdin.cloud`.
- Jangan menjalankan `docker compose down`, `docker system prune`, atau perintah yang memengaruhi container lain.
- Jika konfigurasi Caddy perlu diubah (domain baru, dan sebagainya), minta persetujuan pemilik terlebih dahulu.
- Untuk mengecek VM lain: `pkksulselkvm4` memakai Coolify dan tidak dipakai untuk situs ini.
