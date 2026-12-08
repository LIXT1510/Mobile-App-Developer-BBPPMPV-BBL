# Check-in Kamar (Flutter)
Aplikasi check-in kamar peserta pelatihan, modul mandiri untuk Banglis Mobile.

## Cara menjalankan
1. Pastikan Flutter SDK terpasang (`flutter doctor`).
2. Jika folder `android/ios` belum ada: `flutter create .` (di dalam folder proyek)
3. `flutter pub get`
4. `flutter run`

## Database (MySQL 8)
`database/01_schema.sql` lalu `database/02_seed.sql` (240 kamar).
Data `assets/data/rooms.json` = hasil view `v_kamar`.

## Status
- [x] Hari 1: navigasi, model, 4 halaman, data lokal
- [ ] Hari 2: Provider, validasi, API, loading/error
# Mobile-App-Developer-BBPPMPV-BBL
