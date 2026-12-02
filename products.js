/* ============================================================
   DATA PRODUK DONGETIK DIGITAL
   ------------------------------------------------------------
   SATU-SATUNYA tempat mengedit produk.
   Commit & push → Cloudflare Pages deploy ulang otomatis.

   SKEMA:
   - id            (wajib) slug unik, huruf kecil tanpa spasi
   - title         (wajib) nama produk
   - subtitle      (opsional) tagline singkat
   - category      (wajib) 'Aplikasi' | 'Ebook' | 'Jasa'
   - categoryLabel (opsional) label tampil; default = category
   - tags          (opsional) array sektor/subtopik, mis. ['Govtech','ASN']
   - price         (wajib) angka rupiah
   - normalPrice   (opsional) harga coret
   - status        (opsional) mis. 'Siap Pakai', 'Pre-Order'
   - featured      (opsional) true → tampil di halaman kategori (unggulan)
   - galeri        (opsional) array path foto. Foto pertama = thumbnail.
                   Kosongkan [] untuk pakai ikon.
   - icon          (wajib) kelas FontAwesome
   - iconBg        (wajib) kelas Tailwind warna latar ikon
   - badgeBg       (wajib) kelas Tailwind warna badge kategori
   - shortDesc     (wajib) 1-2 kalimat untuk kartu
   - longDesc      (opsional) deskripsi panjang untuk modal
   - features      (opsional) array fitur utama
   - url           (opsional) path halaman produk terpisah (jika ada)

   PANDUAN WARNA PER KATEGORI:
   - Aplikasi → biru   (bg-blue-*, text-blue-*, border-blue-*)
   - Ebook    → emerald (bg-emerald-*, text-emerald-*, border-emerald-*)
   - Jasa     → ungu   (bg-purple-*, text-purple-*, border-purple-*)

   CATATAN UNGGULAN:
   - Tandai produk dengan `featured: true` agar muncul di halaman
     kategori (apps.html / ebook.html / jasa.html).
   - Halaman kategori menampilkan maksimal 6 produk unggulan.
   - Jika tidak ada yang ditandai, fallback memilih yang bergambar
     dan berstatus 'Siap Pakai' (lihat window.pilihUnggulan).
   - Katalog tetap menampilkan SELURUH produk, tanpa terkecuali.
   ============================================================ */

window.PRODUCTS = [

    // ============================================================
    // KATEGORI: APLIKASI (biru)
    // ============================================================

    {
    id: 'gasekin',
    title: 'GASEKIN',
    subtitle: 'Bantu Siapkan Bahan Pengisian e-Kinerja ASN',
    category: 'Aplikasi',
    categoryLabel: 'Aplikasi',
    tags: ['Govtech', 'ASN'],
    price: 99000,
    normalPrice: 199000,
    status: 'Siap Pakai',
    featured: true,
    galeri: ['images/gasekin-1.jpg', 'images/gasekin-2.jpg', 'images/gasekin-3.jpg', 'images/gasekin-4.jpg'],
    icon: 'fa-solid fa-id-card-clip',
    iconBg: 'bg-blue-100 text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',

    shortDesc: 'Masukkan kegiatan, upload bukti dukung, dan biarkan GASEKIN membantu menyiapkan bahan e-Kinerja. Saat waktunya mengisi, tinggal salin dan tempel.',

    longDesc: 'GASEKIN adalah aplikasi sederhana yang membantu ASN menyiapkan bahan pengisian e-Kinerja dari kegiatan yang sudah dilakukan. Cukup masukkan KLU kegiatan, pilih target, lalu upload bukti dukung dan simpan. GASEKIN membantu menyiapkan Rencana Aksi dengan bantuan AI, Target, Nama Bukti Dukung, Link Bukti Dukung, Realisasi, dan Sumber Data. Semua kegiatan tersimpan dalam Riwayat GASEKIN sehingga bahan dapat dibuka kembali dan disalin saat waktunya mengisi e-Kinerja. Tidak perlu membuka Google Drive hanya untuk mengunggah bukti atau mencari dan menyalin link secara manual. Dapat digunakan melalui smartphone maupun laptop tanpa perlu instalasi aplikasi.',

    features: [
        'Menyiapkan Rencana Aksi kegiatan dengan bantuan AI',
        'Menyimpan dan menyiapkan nama serta link bukti dukung',
        'Upload bukti kegiatan langsung tanpa perlu membuka Google Drive',
        'Riwayat kegiatan tersusun dengan 6 bagian bahan pengisian e-Kinerja',
        'Salin dan tempel bahan ke aplikasi e-Kinerja saat waktunya input',
        'Dapat diakses melalui smartphone maupun laptop tanpa instalasi'
    ]
},

    {
    id: 'sasuke',
    title: 'SASUKE',
    subtitle: 'Sistem Agenda Surat Masuk & Keluar',
    category: 'Aplikasi',
    categoryLabel: 'Aplikasi',
    tags: ['Govtech', 'Persuratan', 'Administrasi Digital'],
    price: 149000,
    normalPrice: 299000,
    status: 'Siap Pakai',
    featured: true,
    galeri: ['images/sasuke-1.jpg', 'images/sasuke-2.jpg', 'images/sasuke-3.jpg', 'images/sasuke-4.jpg'],
    icon: 'fa-solid fa-box-archive',
    iconBg: 'bg-blue-100 text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',

    shortDesc: 'Solusi digital untuk mengelola agenda surat masuk dan surat keluar secara lebih tertib, praktis, dan terorganisir. Dilengkapi penomoran agenda, klasifikasi surat, dashboard monitoring, serta pencetakan laporan.',

    longDesc: 'SASUKE (Sistem Agenda Surat Masuk Keluar) merupakan aplikasi administrasi persuratan yang dirancang untuk membantu instansi pemerintah dalam mengelola pencatatan dan pengarsipan agenda surat secara digital. Melalui satu sistem, petugas dapat mencatat surat masuk, mengelola agenda surat keluar, mengambil nomor urut secara praktis, serta memantau aktivitas persuratan melalui dashboard. Dilengkapi pengelolaan klasifikasi surat, fitur perubahan data, dan pencetakan laporan PDF untuk memudahkan dokumentasi serta kebutuhan administrasi. Dapat diakses melalui browser tanpa perlu instalasi aplikasi tambahan maupun langganan server tahunan.',

    features: [
        'Pencatatan dan pengelolaan agenda surat masuk secara digital',
        'Pengelolaan agenda surat keluar dengan pengambilan nomor urut otomatis',
        'Master klasifikasi surat untuk membantu standarisasi pencatatan',
        'Dashboard monitoring statistik dan aktivitas persuratan',
        'Pencarian, pengelolaan, dan perubahan data agenda surat',
        'Pencetakan dan dokumentasi laporan agenda dalam format PDF'
    ]
},

    {
        id: 'eska',
        title: 'eSKA',
        subtitle: 'Otomasi Surat Keterangan & Administrasi Desa/Kelurahan',
        category: 'Aplikasi',
        categoryLabel: 'Aplikasi',
        tags: ['Govtech', 'Desa', 'Kelurahan'],
        price: 199000,
        normalPrice: 350000,
        status: 'Siap Pakai',
        featured: false,
        galeri: ['images/eska-1.jpg', 'images/eska-2.jpg'],
        icon: 'fa-solid fa-file-signature',
        iconBg: 'bg-blue-100 text-blue-600',
        badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
        shortDesc: 'Sistem pencetakan cepat puluhan jenis Surat Keterangan Warga (SKTM, Domisili, Usaha) dalam sekali klik.',
        longDesc: 'eSKA memangkas waktu pelayanan administrasi di tingkat Kelurahan/Desa dari hitungan puluhan menit menjadi hitungan detik. Data pemohon otomatis tersimpan di database. Sistem Web/App Script terintegrasi Google Docs & Sheets, siap pakai tanpa konfigurasi rumit.',
        features: [
            'Multi-template surat (SKTM, Domisili, Usaha, dll)',
            'Otomasi pembuatan PDF siap cetak atau cetak QR Code validasi',
            'Database Kependudukan lokal sederhana & pencarian NIK',
            'Laporan statistik pelayanan publik bulanan'
        ]
    },

    {
    id: 'adis',
    title: 'ADIS',
    subtitle: 'Absensi Digital Siswa Multi-Kanal untuk Sekolah',
    category: 'Aplikasi',
    categoryLabel: 'Aplikasi',
    tags: ['EdTech', 'Sekolah'],
    price: 149000,
    normalPrice: 299000,
    status: 'Siap Pakai',
    featured: true,
    galeri: ['images/adis-1.jpg', 'images/adis-2.jpg', 'images/adis-3.jpg', 'images/adis-4.jpg'],
    icon: 'fa-solid fa-graduation-cap',
    iconBg: 'bg-indigo-100 text-indigo-600',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    shortDesc: 'Sistem absensi sekolah multi-kanal (Admin, Guru, Wali Murid) dengan penjadwalan per jam pelajaran, notifikasi WA gratis, dan rekap siap lampir raport.',
    longDesc: 'ADIS adalah platform absensi digital siswa yang dirancang untuk sekolah modern dengan tiga kanal akses terpisah—Admin mengelola data master, kelas, dan jadwal per jam pelajaran; Guru melihat daftar jadwal mengajar hari itu dan langsung menginput absensi dengan satu klik; Wali Murid memantau kehadiran anaknya secara real-time tanpa bisa melihat data siswa lain. Dibangun di atas Cloudflare Pages untuk frontend dan Google Apps Script + Google Sheets sebagai backend, ADIS berjalan tanpa biaya server bulanan, mendukung multi-sekolah dengan isolasi data, dan dilengkapi notifikasi WhatsApp gratis langsung dari perangkat guru untuk siswa berstatus alpa atau sakit.',
    features: [
        'Tiga kanal akses terpisah: Admin (password), Guru (nama & password), Wali Murid (NIS & tanggal lahir)',
        'Penjadwalan per hari dan jam ke berapa—guru hanya melihat & menginput absensi untuk jadwalnya hari ini',
        'Notifikasi WhatsApp ke orang tua untuk siswa alpa/sakit, gratis via wa.me tanpa biaya API',
        'Rekap kehadiran bulanan siap ekspor Excel/PDF sebagai lampiran raport',
        'Multi-sekolah (multi-tenant) dengan data terisolasi dan backup otomatis'
    ]
},

    {
    id: 'sidika',
    title: 'SIDIKA',
    subtitle: 'Sistem Tes Diagnostik & Akademik Siswa',
    category: 'Aplikasi',
    categoryLabel: 'Aplikasi',
    tags: ['Edukasi', 'Bimbingan Konseling', 'Asesmen Digital'],
    price: 249000,
    normalPrice: 400000,
    status: 'Siap Pakai',
    featured: true,
    galeri: ['images/sidika-1.jpg', 'images/sidika-2.jpg', 'images/sidika-3.jpg'],
    icon: 'fa-solid fa-brain',
    iconBg: 'bg-blue-100 text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    shortDesc: 'Platform asesmen digital terintegrasi untuk memetakan gaya belajar, tipe kepribadian, kecerdasan majemuk, bakat karier, serta kemampuan akademik siswa dalam satu sistem.',
    longDesc: 'SiDIKA (Sistem Tes Diagnostik & Akademik) adalah aplikasi web berbasis Google Apps Script yang dirancang untuk membantu Guru Bimbingan Konseling (BK) dan Wali Kelas dalam memahami profil siswa secara menyeluruh. Siswa mengerjakan empat sesi tes diagnostik non-kognitif — Gaya Belajar (Visual/Auditori/Kinestetik), Tipe Kepribadian (MBTI), Kecerdasan Majemuk (Multiple Intelligences), dan Bakat Minat Karier — dilanjutkan dengan tes akademik terpadu yang mengukur kecenderungan siswa terhadap Paket A (MIPA) atau Paket B (IPS). Seluruh hasil tersimpan otomatis di spreadsheet, dihitung secara real-time, dan dapat dicetak dalam format laporan satu halaman melalui panel admin. Sistem dilengkapi manajemen siswa, verifikasi kode unik, pengaturan jumlah soal, konfigurasi nama & logo sekolah, serta penguncian waktu tes yang fleksibel.',
    features: [
        'Empat sesi tes diagnostik non-kognitif: Gaya Belajar, MBTI, Kecerdasan Majemuk, dan Bakat Minat Karier',
        'Tes akademik terpadu 80 soal untuk mengukur kecenderungan Paket A (MIPA) vs Paket B (IPS)',
        'Panel admin lengkap: dashboard statistik, manajemen siswa, impor/ekspor Excel, dan kontrol akses tes',
        'Verifikasi kode unik siswa untuk mencegah duplikasi peserta',
        'Perhitungan skor otomatis real-time dan penyimpanan jawaban mentah ke spreadsheet',
        'Cetak laporan hasil siswa dalam satu halaman lengkap dengan logo sekolah',
        'Pengaturan jumlah soal fleksibel, konfigurasi nama & logo sekolah, serta ganti password admin'
    ]
},

    {
        id: 'uplodrive',
        title: 'Uplodrive',
        subtitle: 'Unggah Cepat Dokumen ke Google Drive',
        category: 'Aplikasi',
        categoryLabel: 'Aplikasi',
        tags: ['Lintas Sektor', 'Google Drive', 'Produktivitas'],
        price: 29000,
        normalPrice: 99000,
        status: 'Siap Pakai',
        featured: true,
        galeri: ['images/uplodrive-1.jpg', 'images/uplodrive-2.jpg'],
        icon: 'fa-solid fa-cloud-arrow-up',
        iconBg: 'bg-blue-100 text-blue-600',
        badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
        shortDesc: 'Web app ringan untuk mengunggah dokumen ke Google Drive dengan cepat, rapi, dan tanpa ribet.',
        longDesc: 'Uplodrive membantu siapa pun—ASN, guru, penulis, maupun tim bisnis—mengunggah dokumen ke Google Drive dengan alur yang lebih cepat dan terorganisir. Cocok untuk pekerjaan harian yang menuntut efisiensi.',
        features: [
            'Antarmuka ringan dan cepat di HP maupun PC',
            'Struktur folder otomatis sesuai kebutuhan',
            'Mendukung unggahan banyak file sekaligus',
            'Cocok untuk lintas sektor: pemerintahan, pendidikan, bisnis'
        ]
    },

{
    id: 'manalupa',
    title: 'MANALUPA',
    subtitle: 'Kelola Lupa, Ingat Tanpa Batas',
    category: 'Aplikasi',
    categoryLabel: 'Aplikasi',
    tags: ['Produktivitas', 'Manajemen Waktu', 'Privasi', 'Offline'],
    price: 10000,
    normalPrice: 79000,
    status: 'Siap Pakai',
    featured: true,
    galeri: ['images/manalupakatalog.png'],
    icon: 'fa-solid fa-cloud-arrow-up',
    iconBg: 'bg-blue-100 text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',

    shortDesc: 'Lupa itu wajar. Manalupa membantumu mencatat, mengingat, dan mengelola beban pikiran tanpa perlu koneksi internet. 100% privat, 0% ribet.',

    longDesc: 'Manalupa adalah asisten anti-lupa pribadi yang berjalan sepenuhnya offline di browser Anda. Dirancang berdasarkan prinsip psikologi kognitif, Manalupa membantu Anda memindahkan beban ingatan dari kepala ke sistem yang aman (Single Point of Capture). Dilengkapi dengan indikator beban pikiran, fitur "Rumah Barang" untuk mencatat lokasi pasti barang, dan aturan "Kalau-Maka" (Implementation Intention) untuk mengikat pengingat pada rutinitas harian. Semua data disimpan secara lokal di perangkat Anda (tidak ada server, tidak ada pelacakan), dan dapat di-backup dengan mudah. Buka, ketik, tutup—kurang dari 10 detik.',

    features: [
        'Bekerja 100% Offline: Tidak butuh internet, data tersimpan aman di perangkat',
        'Single Point of Capture: Catat tugas, janji, atau ide dalam waktu < 10 detik',
        'Indikator Beban Pikiran: Pantau kapasitas kognitif agar tidak overthinking',
        'Fitur Rumah Barang: Catat lokasi pasti barang agar tak panik saat mencarinya',
        'Aturan Kalau-Maka: Ikat pengingat baru pada rutinitas yang sudah pasti dilakukan',
        'Gratis ebook eksklusif: Manajemen Lupa - Solusi Cerdas Hadapi Sifat Alami Manusia'
    ]
},

   {
    id: 'ppdb-online',
    title: 'PPDB ONLINE',
    subtitle: 'Sistem Penerimaan Siswa Baru Modern untuk Sekolah',
    category: 'Aplikasi',
    categoryLabel: 'Aplikasi',
    tags: ['Custom', 'Web App', 'PPDB', 'Sekolah'],
    price: 249000,                // harga khusus sekolah
    normalPrice: 799000,
    status: 'Siap Pakai',
    featured: true,
    galeri: ['images/ppdb-online.jpg', 'images/ppdb-online-1.jpg'],
    icon: 'fa-solid fa-cloud-arrow-up',
    iconBg: 'bg-blue-100 text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    shortDesc: 'Bukan sekadar formulir pendaftaran. Ini sistem manajemen PPDB lengkap dengan desain menarik dan panel admin yang memudahkan panitia.',
    longDesc: 'PPDB ONLINE mengubah wajah penerimaan siswa baru di sekolah Anda. Tinggalkan kesan "formulir kaku" ala Google Form — sistem ini hadir dengan desain yang profesional dan ramah untuk orang tua, sekaligus dilengkapi panel admin khusus yang memudahkan panitia mengelola seluruh proses pendaftaran. Dari orang tua yang mendaftar dengan nyaman, hingga panitia yang bekerja dengan rapi — semuanya dirancang agar PPDB tahun ini terasa jauh lebih modern, lebih cepat, dan lebih berkesan. Tanpa biaya server bulanan, tanpa install aplikasi, dan data tersimpan aman di Google Workspace sekolah.',
    features: [
        'Desain formulir modern & profesional — jauh lebih menarik dari Google Form',
        'Panel admin khusus panitia: kelola data, verifikasi, dan laporan dalam satu tempat',
        'Validasi otomatis cegah data ganda — NISN unik, format terjaga, tanpa cek manual',
        'Kelola berkas pendaftar dengan rapi — tidak lagi bercampur di satu folder',
        'Rekap & ekspor data siap pakai untuk rapat panitia dan laporan yayasan',
        'Notifikasi email otomatis + bukti pendaftaran siap cetak untuk orang tua',
        'Branding sekolah: logo dan nama sekolah tampil di setiap halaman',
        'Tanpa biaya server bulanan — data aman di Google Workspace sekolah'
    ]
},

       {
    id: 'sangkatan',
    title: 'SANGKATAN',
    subtitle: 'Platform Digital Komunitas Alumni & Manajemen Kenangan',
    category: 'Aplikasi',
    categoryLabel: 'Aplikasi',
    tags: ['Custom', 'Platform', 'Web App'],
    price: 149000,                // gratis untuk alumni
    normalPrice: 499000,
    status: 'Siap Pakai',
    featured: true,
    galeri: ['images/sangkatan.jpg'],
    icon: 'fa-solid fa-cloud-arrow-up',
    iconBg: 'bg-blue-100 text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    shortDesc: 'Ruang silaturahmi digital alumni: direktori, kisah inspiratif, galeri kenangan, etalase usaha, dan peta persebaran.',
    longDesc: 'SANGKATAN adalah platform digital yang dirancang khusus untuk menyatukan seluruh alumni angkatan dalam satu wadah. Dilengkapi direktori alumni dengan profil lengkap, galeri foto kenangan, kisah inspiratif, etalase usaha alumni, agenda kegiatan dengan fitur RSVP, serta peta persebaran alumni. Semua data terintegrasi dengan Google Sheets dan Apps Script, mudah dikelola melalui portal admin, dan dapat diakses kapan saja melalui smartphone maupun PC.',
    features: [
        'Direktori alumni lengkap dengan pencarian & filter jurusan',
        'Galeri kenangan interaktif dengan fitur like (❤️)',
        'Kisah inspiratif alumni untuk memotivasi sesama',
        'Etalase usaha alumni untuk mendukung bisnis teman',
        'Agenda kegiatan dengan konfirmasi kehadiran (RSVP) per alumni',
        'Peta persebaran alumni otomatis berdasarkan domisili',
        'Portal admin terpisah untuk mengelola semua konten',
        'Login aman dengan PIN angkatan + identitas nama alumni'
    ]
},
    // ============================================================
    // KATEGORI: EBOOK (emerald)
    // ============================================================
{
    id: 'ebook-kamu-nggak-malas-baca',
    title: 'Ebook: Kamu Nggak Malas Baca, Otakmu Cuma Lagi Kelelahan',
    subtitle: 'Cara Sederhana untuk Mulai Menikmati Membaca dan Membangun Kebiasaan Tanpa Paksaan',
    category: 'Ebook',
    categoryLabel: 'Ebook',
    tags: ['Pengembangan Diri', 'Kebiasaan', 'Literasi', 'Psikologi'],
    price: 0,
    normalPrice: 79000,
    status: 'Ebook Digital Gratis',
    featured: true,
    galeri: ['images/katalogbaca.png'],
    icon: 'fa-solid fa-book-open-reader',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

    shortDesc: 'Bukan karena malas, otakmu cuma lelah. Panduan hangat dan tak menghakimi untuk kembali menikmati membaca lewat langkah-langkah kecil: 5 halaman, buku di tempat strategis, izin berhenti (DNF), dan tantangan 7 hari.',

    longDesc: 'Banyak orang ingin membaca, tetapi selalu gagal memulai. Bukan karena tidak suka, melainkan karena era informasi cepat membuat otak terbiasa menerima potongan pendek, sementara buku menuntut perhatian lebih lama. Ebook ini hadir bukan untuk menuntut Anda menjadi pembaca rajin, melainkan membantu Anda kembali menikmati membaca. Ditulis dengan pendekatan psikologi kebiasaan dan literasi digital, ebook ini memandu Anda mengenali minat bacaan lewat kuis 1 menit, menerapkan 4 Jurus Membangun Kebiasaan Membaca (Aturan 5 Halaman, Buku di Tempat Strategis, Izin Resmi untuk Berhenti/DNF, Baca Sambil Mencatat), memanfaatkan perpustakaan digital seperti iPusnas, memilih buku pertama sesuai tingkat kenyamanan dan profil minat (Penjelajah Cerita, Pencari Solusi, Pengamat Kehidupan), hingga menjalani Tantangan 7 Hari dengan kartu catatan reflektif. Dilengkapi rekomendasi 7 buku dari berbagai tingkat (Filosofi Kopi, Ubur-Ubur Lembur, Keajaiban Toko Kelontong Namiya, Atomic Habits, Filosofi Teras, Senyum Karyamin, Catatan Seorang Demonstran). Bahasa hangat, tanpa jargon, dirancang nyaman dibaca di HP maupun dicetak A5.',

    features: [
        '4 Jurus Membangun Kebiasaan Membaca tanpa mengandalkan "niat kuat"',
        'Panduan memanfaatkan waktu layar menjadi waktu membaca',
        'Cara memilih buku pertama berdasarkan tiga tingkat kenyamanan',
        'Rekomendasi 7 buku dari berbagai tingkat dan profil minat, lengkap dengan alasan pemilihan',
        'Lima langkah sederhana memilih buku pertama, termasuk membaca sinopsis dan mencoba beberapa halaman',
        'Alternatif membaca tanpa membeli buku: perpustakaan umum, perpustakaan digital, bertukar buku, bacaan digital legal',
        'Tantangan 7 Hari dengan misi harian dan "Kartu Catatan Kecil Perjalanan Membacamu" untuk refleksi',
        'Bahasa hangat, tak menghakimi, dan mudah dipahami—cocok untuk siapa saja yang ingin menikmati "membaca"',
        'Ebook digital gratis, dirancang nyaman dibaca di HP maupun dicetak'
    ]
},
   
   {
    id: 'ebook-adab-ditularkan',
    title: 'Ebook: Adab Bukan Sekadar Diajarkan, Ia Ditularkan',
    subtitle: 'Panduan Praktis Menanamkan Adab di Era Digital',
    category: 'Ebook',
    categoryLabel: 'Ebook',
    tags: ['Parenting', 'Pendidikan Islam', 'Psikologi', 'Adab Digital'],
    price: 0,
    normalPrice: 99000,
    status: 'Ebook Digital + Lembar Kerja Harian',
    featured: true,
    galeri: ['images/katalogadab.png'],
    icon: 'fa-solid fa-book-open-reader',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

    shortDesc: 'Adab bukanlah pelajaran yang cukup diajarkan lewat ceramah. Ia harus ditularkan lewat keteladanan. Temukan panduan praktis membangun fondasi adab anak di tengah gempuran era digital, dimulai dari cermin orang tua di rumah.',

    longDesc: 'Sering merasa anak lebih patuh pada layar daripada pada nasihat? Ebook ini hadir bukan untuk menyalahkan generasi muda, melainkan untuk mengajak orang tua melihat cermin. Berangkat dari realita "Dunia Layar vs Dunia Nyata" hingga konsep Muroqobah (kesadaran diawasi Allah), ebook ini memandu Anda membangun ekosistem adab di rumah. Dilengkapi dengan 3 Fondasi Adab Utama (Lisan, Batasan, Emosi), panduan navigasi gawai dan media sosial, 7 Skenario Respon Orang Tua saat anak melanggar adab, serta Checklist Kebiasaan Harian yang bisa langsung dipraktikkan. Ditutup dengan Lembar Refleksi Orang Tua untuk memastikan adab tetap terjaga, bukan sekadar teori.',

    features: [
        'Pemahaman mendalam tentang mengapa adab kian terkikis di era digital',
        'Prinsip "Koneksi Sebelum Koreksi" dan keteladanan Uswah Hasanah Rasulullah ﷺ',
        'Tiga Fondasi Adab: Lisan, Batasan (Boundaries), dan Emosi',
        'Panduan Navigasi Gawai & Media Sosial berbasis Adab & Muroqobah',
        '7 Skenario praktis respon orang tua (tantrum, berbohong, membentak, gawai, dll)',
        'Checklist Adab Harian untuk Anak dan untuk Orang Tua (Cermin)',
        'Lembar Refleksi Harian, Mingguan, dan Bulanan',
        'Ebook digital berukuran A5 dengan tata letak modern, nyaman dibaca di HP maupun laptop',
        'Diterbitkan secara GRATIS oleh Dongetik Digital'
    ]
},

{
  id: 'ebook-generasi-sandwich-pundak-yang-kuat',
  title: 'Ebook: Generasi Sandwich — Pundak yang Kuat',
  subtitle: 'Bertahan dan Bertumbuh Tanpa Kehilangan Masa Depan',
  category: 'Ebook',
  categoryLabel: 'Ebook',
  tags: ['Keuangan Pribadi', 'Keluarga', 'Kesehatan Mental', 'Perencanaan Masa Depan'],
  price: 29000,
  normalPrice: 99000,
  status: 'Ebook Digital Gratis',
  featured: true,
  galeri: ['images/katalogsandwich.png'],
  icon: 'fa-solid fa-book-open-reader',
  iconBg: 'bg-emerald-100 text-emerald-600',
  badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

  shortDesc: 'Gaji habis untuk semua, tabungan nyaris nol, tapi semua bilang kamu anak yang baik. Panduan hangat dan tak menghakimi ini menemanimu mengatur uang, hati, dan masa depan saat menanggung orang tua, adik, dan anak sekaligus—tanpa merasa durhaka, tanpa kehilangan masa depan sendiri.',

  longDesc: 'Kita tahu rasanya: gajian, lalu dalam sekejap uang habis—bukan untuk diri sendiri. Ada kiriman untuk orang tua yang tak punya pensiun, biaya kuliah adik, kebutuhan anak, dan cicilan yang tak pernah tidur. Generasi sandwich sering dianggap "nasib", padahal ia bisa dikelola. Ebook ini hadir bukan untuk menambah rasa bersalah, melainkan menemani. Ditulis dengan bahasa hangat dan berbasis praktik, ebook ini memandumu dari sekadar bertahan menjadi bangkit: mengenali tipe beban Anda, mengaudit arus kas sederhana, membagi gaji dengan rumus yang realistis (tiga varian sesuai besarnya bantuan keluarga), menetapkan batas bantuan berbasis angka bukan perasaan, berbicara jujur pada orang tua dan pasangan tanpa merasa durhaka, memasang jaring pengaman lewat BPJS dan dana darurat, hingga perlahan memutus rantai agar anak Anda tidak mengalami hal yang sama. Dilengkapi lima worksheet, 15 skrip dialog siap pakai, template anggaran, checklist kesiapan finansial, daftar istilah sederhana, dan rencana aksi 30 hari pertama. Cocok untuk pekerja usia 20–40 tahun, baik yang sudah menikah maupun belum, di kota mana pun.',

  features: [
    'Rumus alokasi realistis dengan tiga varian sesuai besarnya bantuan keluarga',
    '15 skrip dialog siap pakai untuk bicara jujur pada orang tua dan pasangan',
    'Langkah konkret memasang jaring pengaman: BPJS, dana darurat, dan dana pensiun',
    'Lima worksheet dan rencana aksi 30 hari pertama yang bisa langsung dipraktikkan',
  ]
},

{
  id: 'ebook-ke-mana-perginya-gajiku',
  title: 'Ebook: Ke Mana Perginya Gajiku?',
  subtitle: 'Memahami Kebocoran Pengeluaran dan Belajar Mengatur Uang Bulanan',
  category: 'Ebook',
  categoryLabel: 'Ebook',
  tags: [
    'Keuangan Pribadi',
    'Mengatur Gaji',
    'Manajemen Keuangan',
    'Mengatur Pengeluaran',
    'Menabung',
    'Dana Darurat'
  ],
  price: 29000,
  normalPrice: 129000,
  status: 'Ebook Digital Berbayar',
  featured: true,
  galeri: ['images/kataloggajiku.png'],
  icon: 'fa-solid fa-book-open-reader',
  iconBg: 'bg-emerald-100 text-emerald-600',
  badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

  shortDesc: 'Gaji baru masuk, tetapi rasanya sudah habis? Pengeluaran kecil, tagihan, kebutuhan sehari-hari, dan kebiasaan belanja tanpa disadari bisa membuat uang cepat habis. Ebook ini membantumu mengenali kebocoran keuangan, membedakan kebutuhan dan keinginan, serta belajar mengatur penghasilan dengan lebih terencana tanpa harus menunggu kaya.',

  longDesc: 'Pernah merasa gaji baru saja masuk, tetapi sebagian besar sudah habis untuk berbagai kebutuhan? Kita sering bertanya-tanya ke mana perginya uang setiap bulan, padahal pengeluaran kecil yang dilakukan berulang kali, kebiasaan membeli sesuatu tanpa perencanaan, hingga tagihan rutin dapat memengaruhi kondisi keuangan. Ebook Ke Mana Perginya Gajiku? hadir sebagai panduan sederhana untuk memahami dan memperbaiki kebiasaan mengelola uang. Dengan bahasa yang ringan dan contoh yang dekat dengan kehidupan sehari-hari, kamu akan diajak mengenali kondisi keuangan sendiri, menemukan kebocoran pengeluaran, membedakan kebutuhan dan keinginan, menyusun anggaran sesuai kemampuan, membangun tabungan dan dana darurat secara bertahap, serta mengubah kebiasaan agar lebih bijak menggunakan penghasilan. Pembahasan juga dilengkapi contoh pembagian anggaran, cara menghadapi penghasilan terbatas atau tidak menentu, pentingnya komunikasi keuangan bersama keluarga, serta langkah praktis untuk mulai mengatur keuangan dari gaji bulan ini. Tidak hanya berisi penjelasan, ebook ini juga dilengkapi empat lembar kerja praktis: Catatan Pengeluaran Harian, Rencana Pembagian Penghasilan Bulanan, Evaluasi Kebocoran Keuangan, dan Tantangan 30 Hari Mengatur Keuangan. Cocok bagi siapa saja yang ingin mulai memahami ke mana uangnya digunakan dan membangun kebiasaan keuangan yang lebih terencana, sesuai kondisi dan kemampuan masing-masing.',

  features: [
    'Mengenali kebocoran keuangan dari pengeluaran kecil dan kebiasaan sehari-hari',
    'Belajar membedakan kebutuhan dan keinginan sebelum menggunakan uang',
    'Panduan menyusun anggaran bulanan sesuai penghasilan dan kondisi keuangan',
    'Memahami cara membangun tabungan dan dana darurat secara bertahap',
    'Strategi mengubah kebiasaan belanja dan menjaga konsistensi mengatur keuangan',
    'Contoh pembagian anggaran dengan simulasi penghasilan yang berbeda',
    'Empat worksheet praktis untuk mencatat, merencanakan, dan mengevaluasi keuangan',
    'Tantangan 30 hari untuk mulai membangun kebiasaan mengatur keuangan'
  ]
},
   
{
  id: 'ebook-seni-berkata-enggak',
  title: 'Ebook: Seni Berkata "Enggak" Tanpa Bikin Canggung',
  subtitle: 'Panduan Anti-Ribet untuk Si Paling Enggak Enakan dan Pecinta People Pleaser',
  category: 'Ebook',
  categoryLabel: 'Ebook',
  tags: ['Pengembangan Diri', 'Kesehatan Mental', 'Batas Diri', 'Komunikasi'],
  price: 29000,
  normalPrice: 99000,
  status: 'Ebook Digital',
  featured: true,
  galeri: ['images/katalogenggakenakan.png'],
  icon: 'fa-solid fa-book-open-reader',
  iconBg: 'bg-emerald-100 text-emerald-600',
  badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

  shortDesc: 'Sudah berapa kali minggu ini kamu mengangguk padahal kepalamu ingin teriak "Enggak!"? Catatan waras ini menemani si paling nggak enakan belajar menolak tanpa canggung, tanpa merasa jahat, dan tanpa dibenci satu RT—mulai dari kantor, keluarga besar, sampai ruang privasi diri sendiri.',

  longDesc: 'Buku ini lahir dari kegelisahan universal manusia modern yang kelebihan empati tapi kurang tega sama diri sendiri. Kita jadi pahlawan bagi semua orang, tapi algojo bagi kewarasan mental sendiri. Ditulis dengan bahasa obrolan yang santai dan tanpa istilah kedokteran yang bikin pusing, ebook ini memandumu dari sekadar "iya" menjadi berdaulat atas dirimu sendiri: membongkar akar penyakit nggak enakan dan tanda-tanda kronisnya, meluruskan mitos keliru soal batasan diri, memahami kekuatan berpikir panjang si introvert, menguasai Formula 3 Langkah menolak (Empati + Penolakan Tegas + Solusi), memasang pagar di kantor dan dunia kerja, menghadapi keluarga besar tanpa perang dunia, sampai menghadapi reaksi orang lain saat kamu berubah. Dilengkapi Bank Kalimat Penolakan siap pakai (copy-paste scripts) dan Ceklis Audit Energi Cepat. Cocok untuk para people pleaser, si paling enggak enakan, dan siapa pun yang ingin belajar jadi orang baik yang waras—bukan orang baik yang kena mental.',

  features: [
    'Formula 3 Langkah menolak: Empati + Penolakan Tegas + Solusi (opsional)',
    'Bank Kalimat Penolakan siap pakai untuk kantor, keluarga, dan teman',
    'Jurus pasang pagar di kantor: free rider, atasan, notifikasi grup, tongkrongan',
    'Strategi menghadapi pertanyaan horor keluarga dan permintaan pinjam uang',
    'Ceklis Audit Energi Cepat dan jurus menghadapi reaksi orang lain saat berubah',
  ]
},

{
  id: 'ebook-anak-tumbuh-bersama-layar',
  title: 'Ebook: Anak Tumbuh Bersama Layar',
  subtitle: 'Panduan Orang Tua Mendampingi Anak Menggunakan Gawai dengan Sehat, Bijak, dan Seimbang',
  category: 'Ebook',
  categoryLabel: 'Ebook',
  tags: [
    'Parenting',
    'Pengasuhan Anak',
    'Literasi Digital',
    'Keluarga',
    'Perkembangan Anak'
  ],
  price: 19000,
  normalPrice: 79000,
  status: 'Ebook Digital',
  featured: true,
  galeri: ['images/kataloganaklayar.png'],
  icon: 'fa-solid fa-book-open-reader',
  iconBg: 'bg-emerald-100 text-emerald-600',
  badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

  shortDesc: 'Anak semakin dekat dengan HP, tablet, dan berbagai layar digital. Bagaimana orang tua mendampinginya? Ebook ini membantu Anda memahami kebiasaan anak menggunakan gawai, menetapkan batasan yang sehat, menghadapi konflik saat waktu layar berakhir, serta menghadirkan kembali aktivitas menyenangkan di luar layar. Panduan praktis untuk membangun kebiasaan digital keluarga yang lebih sehat, bijak, dan seimbang tanpa harus memusuhi teknologi.',

  longDesc: 'Gawai sudah menjadi bagian dari kehidupan keluarga. Anak menggunakannya untuk menonton video, bermain gim, belajar, dan mencari hiburan. Namun, ketika layar mulai menjadi pilihan utama, orang tua sering menghadapi berbagai tantangan: anak terus meminta HP, marah ketika waktu bermain selesai, sulit makan tanpa menonton, atau lebih memilih layar daripada bermain bersama. Ebook Anak Tumbuh Bersama Layar hadir untuk menemani orang tua memahami situasi tersebut tanpa menghakimi anak maupun menyalahkan diri sendiri. Disusun dengan bahasa sederhana dan pendekatan praktis, ebook ini membahas mengapa anak tertarik pada layar, bagaimana mengenali perilaku dan kebutuhannya, serta mengapa perubahan kebiasaan perlu dimulai dari lingkungan keluarga. Anda akan diajak melihat kembali penggunaan gawai oleh orang tua, menyusun aturan yang realistis, menghadapi tangisan dan penolakan dengan lebih tenang, serta menghadirkan berbagai aktivitas menarik di luar layar. Pembahasan dilanjutkan dengan cara membangun kebiasaan digital keluarga, mendampingi anak mengakses internet sesuai usia, dan mengevaluasi perubahan secara bertahap. Dilengkapi bagian Coba Ini, Cerita dari Lapangan, Inti Bab Ini, serta lampiran praktis berupa kesepakatan penggunaan gawai keluarga, contoh jadwal aktivitas tanpa layar, ide permainan sederhana, kalender waktu kebersamaan, lembar evaluasi, dan panduan ringkas untuk guru. Ebook ini cocok bagi orang tua dan pengasuh yang ingin mendampingi anak tumbuh di era digital dengan lebih sadar, hangat, dan seimbang.',

  features: [
    'Panduan memahami alasan anak tertarik pada layar dan mengenali perilakunya tanpa memberi label negatif',
    'Cara mengevaluasi kebiasaan penggunaan HP oleh orang tua dan membangun contoh yang baik',
    'Panduan menyusun aturan penggunaan gawai yang realistis dan sesuai kebutuhan keluarga',
    'Langkah menghadapi tangisan, penolakan, dan konflik ketika waktu bermain layar berakhir',
    'Ide permainan, kegiatan keluarga, membaca buku, dan aktivitas sederhana di luar layar',
    'Panduan membangun kebiasaan digital keluarga dan mendampingi anak mengakses internet sesuai usia',
    'Lampiran praktis berupa kesepakatan keluarga, jadwal aktivitas, kalender kebersamaan, dan lembar evaluasi'
  ]
},
   
   {
  id: 'ebook-mahalnya-sekadar-duduk',
  title: 'Ebook: Mahalnya Sekadar Duduk',
  subtitle: 'Dari Teras Rumah ke Kafe, dari Kafe ke Layar Ponsel — Menemukan Kembali Ruang, Waktu, dan Manusia di Tengah Gempuran Dunia yang Serba Cepat',
  category: 'Ebook',
  categoryLabel: 'Ebook',
  tags: ['Esai Sosial', 'Kehidupan Urban', 'Refleksi', 'Kesehatan Mental'],
  price: 10000,
  normalPrice: 99000,
  status: 'Ebook Digital Gratis',
  featured: true,
  galeri: ['images/katalogmahalnya.png'],
  icon: 'fa-solid fa-book-open-reader',
  iconBg: 'bg-emerald-100 text-emerald-600',
  badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

  shortDesc: 'Kapan terakhir kali kita mengobrol tanpa melihat jam atau struk pembayaran? Catatan reflektif ini menelusuri perjalanan ruang temu kita—dari teras rumah yang kini sepi, kota yang tak lagi ramah untuk berhenti, kafe yang menagih sewa kursi, sampai layar ponsel yang jadi tempat pelarian. Bukan buku sedih tentang kesepian, tapi pengingat hangat bahwa hak untuk sekadar duduk masih bisa kita rebut kembali.',

  longDesc: 'Buku ini lahir dari satu pengamatan sederhana: kita menunggu-nunggu waktu luang sepanjang minggu, tapi begitu ia datang, kita justru tidak tahu harus berbuat apa dengannya. Duduk diam terasa seperti kesalahan yang belum ketahuan—dan ponsel adalah cara kita berpura-pura sibuk supaya tidak dihukum. Ditulis dengan bahasa obrolan yang santai dan tanpa istilah sosiologi yang bikin pusing, ebook ini menelusuri delapan bab perjalanan ruang temu kita: dari waktu yang terasa mahal, teras rumah yang berubah jadi carport, kota yang dirancang untuk kendaraan bukan pejalan kaki, kafe yang menagih "sewa kursi" terselubung, kafe yang ramai tapi sunyi, ilusi kedekatan lewat story dan grup chat, kesepian di tengah keramaian digital, sampai langkah-langkah kecil untuk menghidupkan kembali ruang singgah di sekitar kita. Dilengkapi gagasan-gagasan kecil yang bisa langsung dicoba—dari bangku panjang di pos ronda, "Jumat Ngopi di Teras", sampai makan malam tanpa ponsel. Cocok untuk siapa pun yang lelah jadi orang dewasa yang serba cepat, dan ingin belajar berhenti sejenak tanpa merasa bersalah.',

  features: [
    'Menelusuri delapan bab perjalanan ruang temu: dari teras rumah sampai layar ponsel',
    'Membedah "harga" waktu dan "sewa kursi" terselubung di kafe modern',
    'Memahami ilusi kedekatan: merasa dekat lewat story, tapi asing dengan tetangga sendiri',
    'Gagasan kecil yang bisa langsung dicoba: bangku pos ronda, Jumat Ngopi di Teras, zona bebas layar',
    'Ditutup dengan refleksi hangat: hak kita untuk sekadar duduk tanpa merasa bersalah',
  ]
},
   
    {
    id: 'ebook-rokok',
    title: 'Ebook: 100 Alasan Kuat Berhenti Merokok',
    subtitle: '100 Alasan untuk Memperkuat Keputusan Berhenti Merokok',
    category: 'Ebook',
    categoryLabel: 'Ebook',
    tags: ['Literasi', 'Kesehatan', 'Motivasi'],
    price: 35000,
    normalPrice: 99000,
    status: 'Ebook Digital + Bonus Web App',
    featured: true,
    galeri: ['images/100alasan-1.jpg', 'images/100alasan-2.jpg', 'images/100alasan-3.jpg', 'images/100alasan-4.jpg'],
    icon: 'fa-solid fa-book-open-reader',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

    shortDesc: '100 Alasan Kuat Mengapa Saya Harus Berhenti Merokok Hari Ini. Ebook berisi 100 alasan dari sisi kesehatan, keluarga, keuangan, dan masa depan untuk membantu memperkuat motivasi dan keputusan berhenti merokok.',

    longDesc: 'Sudah tahu rokok berbahaya, tetapi masih sulit berhenti? Ebook ini mengajak Anda melihat kebiasaan merokok dari berbagai sudut pandang melalui 100 alasan yang logis dan emosional. Bukan sekadar mengingatkan bahaya rokok, tetapi membantu menemukan alasan personal yang bisa menguatkan keputusan untuk berhenti. Dilengkapi bonus Web App BebasRokok sebagai pendamping perjalanan, untuk memantau hari tanpa rokok, menghitung uang yang berhasil dihemat, serta menggunakan tombol darurat sebagai pengalih perhatian ketika keinginan merokok datang. Produk digital, praktis dibaca dan diakses melalui HP.',

    features: [
        '100 alasan kuat dari sisi kesehatan, keluarga, keuangan, dan masa depan',
        'Membantu mengubah cara pandang terhadap kebiasaan merokok',
        'Alasan-alasan singkat, logis, dan emosional untuk direnungkan kembali',
'eBook interaktif dan bisa didengarkan (tersedia pemutar suara) sambil beraktifitas',
        'Bonus Web App BebasRokok untuk memantau perjalanan tanpa rokok',
        'Kalkulator penghematan uang dari rokok yang berhasil dihindari',
        'Tombol darurat untuk membantu mengalihkan perhatian saat craving',
        'Ebook digital yang praktis dibaca melalui HP atau laptop'
    ]
},
   
   {
    id: 'ebook-manajemen-lupa',
    title: 'Ebook: Manajemen Lupa',
    subtitle: 'Lupa Itu Wajar — Solusi Cerdas Hadapi Sifat Alami Manusia',
    category: 'Ebook',
    categoryLabel: 'Ebook',
    tags: ['Literasi', 'Produktivitas', 'Psikologi', 'Manajemen Waktu'],
    price: 10000,
    normalPrice: 79000,
    status: 'Ebook Digital + Lembar Kerja Interaktif',
    featured: true,
    galeri: ['images/Manajemen Lupa_ Solusi Cerdas.png'],
    icon: 'fa-solid fa-book-open-reader',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

    shortDesc: 'Lupa itu wajar. Yang membedakan individu produktif adalah bagaimana mereka mengantisipasinya. Temukan sistem mitigasi memori berbasis psikologi kognitif untuk melindungi Anda dari keterbatasan alami otak.',

    longDesc: 'Sering lupa jadwal, menaruh kunci, atau melewatkan tenggat kerja? Buku ini hadir bukan untuk memaksa otak Anda memiliki ingatan fotografi, melainkan untuk membangun sistem eksternal yang kokoh. Berangkat dari Kurva Lupa Ebbinghaus hingga teori Extended Mind, ebook ini memandu Anda membangun "Otak Kedua". Dilengkapi dengan kontekstualisasi realitas kerja Indonesia (seperti kebiasaan WhatsApp dan budaya "nanti dulu"), 3 pilar sistem mitigasi, serta 10 skenario praktis sehari-hari. Ditutup dengan Lembar Kerja (Worksheet) yang bisa langsung Anda isi untuk merancang sistem manajemen lupa versi Anda sendiri.',

    features: [
        'Pemahaman mendalam tentang anatomi lupa dan 7 jenis dosa memori',
        'Tiga Pilar Sistem Manajemen Lupa (Offloading, Triggers, Batching)',
        'Kontekstualisasi solusi untuk realitas kerja Indonesia yang sesungguhnya',
        '10 Skenario praktis (tagihan, janji temu, instruksi rapat, dokumen, dll)',
        'Lembar Kerja (Worksheet) interaktif untuk audit dan perancangan sistem',
        'Pendekatan Self-Compassion: berhenti menyalahkan diri karena lupa',
        'Ebook digital dengan tata letak modern, nyaman dibaca di HP maupun laptop',
        'Gratis Aplikasi: Manalupa - Kelola Lupa, Ingat Tanpa Batas'
    ]
},

   {
    id: 'ebook-skripsi-beres-tanpa-stres',
    title: 'Ebook: Skripsi Beres Tanpa Stres',
    subtitle: 'Strategi Ampuh Menyelesaikan Skripsi: Dari Pemilihan Topik hingga Sidang',
    category: 'Ebook',
    categoryLabel: 'Ebook',
    tags: ['Akademik', 'Manajemen Waktu', 'Produktivitas', 'Kesehatan Mental'],
    price: 29000,
    normalPrice: 99000,
    status: 'Ebook Digital Gratis',
    featured: true,
    galeri: ['images/katalogskripsiberes.png'],
    icon: 'fa-solid fa-book-open-reader',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

    shortDesc: 'Skripsi bukan monster. Panduan hangat dan tak menghakimi ini akan menemanimu mengubah skripsi dari momok menakutkan menjadi proyek akhir yang bisa kamu selesaikan—tanpa harus kehilangan kewarasan.',

    longDesc: 'Kita tahu banget rasanya: buka laptop, buka Google Scholar, lalu... bengong. Skripsi sering dianggap monster yang harus dilawan sendirian. Padahal, dengan cara pandang dan strategi yang tepat, ia hanyalah proyek akhir yang bisa kamu kelola. Ebook ini hadir bukan untuk menambah tekanan, melainkan menemani. Ditulis dari sudut pandang akademisi, dosen pembimbing, dan mahasiswa yang pernah berjuang, ebook ini memandumu mengubah mentalitas dari "takut mulai" menjadi "Project Manager" atas skripsimu sendiri. Mulai dari memilih topik yang cepat selesai, mencari referensi tanpa bingung, menyusun latar belakang yang tidak di-revisi dosen, berkomunikasi asertif dengan pembimbing, hingga menghadapi sidang dengan tenang. Dilengkapi panduan menggunakan AI secara bijak, mengelola energi agar tidak burnout, dan lampiran praktis yang bisa langsung kamu pakai. Bahasa hangat, tanpa jargon, cocok untuk mahasiswa semua jurusan—kapan saja.',

    features: [
        'Cara pandang baru: skripsi bukan monster, tapi proyek akhir yang bisa kamu kelola',
        'Panduan memilih topik yang cepat selesai, bukan sekadar topik yang "keren"',
        'Teknik mencari referensi yang efisien, tanpa harus baca puluhan jurnal',
        'Logika menyusun latar belakang agar tidak bolak-balik di-revisi dosen',
        'Tips berkomunikasi asertif dan bargaining revisi dengan dosen pembimbing',
        'Panduan menggunakan AI secara bijak: antara asisten dan jebakan',
        'Strategi mengelola energi agar tetap produktif tanpa burnout',
        'Persiapan sidang: dari checklist, latihan tanya-jawab, hingga mental survival',
        'Panduan revisi pasca-sidang dan publikasi jurnal untuk nilai tambah karier',
        'Lampiran praktis: timeline fleksibel, template WA, daftar tools, dan checklist skripsi',
        'Bahasa hangat, tak menghakimi, dan mudah dipahami—cocok untuk mahasiswa semua jurusan',
      ]
},
   
{
    id: 'ebook-jangan-jadi-penonton',
    title: 'Ebook: Jangan Jadi Penonton saat Kecelakaan',
    subtitle: 'Panduan Hangat untuk Menjadi Penolong yang Cerdas dan Berempati',
    category: 'Ebook',
    categoryLabel: 'Ebook',
    tags: ['Keselamatan', 'Kesehatan', 'Psikologi', 'Kewargaan Digital'],
    price: 0,
    normalPrice: 55000,
    status: 'Ebook Digital Gratis',
    featured: true,
    galeri: ['images/stopjadipenontonkatalog.png'],
    icon: 'fa-solid fa-book-open-reader',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

    shortDesc: 'Kecelakaan bukan tontonan. Panduan ringkas, hangat, dan tak menghakimi untuk mengubah kita dari penonton pasif menjadi penolong pertama yang cerdas—tanpa harus jadi dokter.',

    longDesc: 'Setiap hari kita berpapasan dengan kecelakaan di jalan raya. Sayangnya, mayoritas dari kita memilih memperlambat kendaraan, merekam, atau sekadar berkerumun—bukan menolong. Ebook ini hadir bukan untuk menghakimi, melainkan membekali. Ditulis bersama perspektif psikolog, tim medis, dan tim penyelamat, ebook ini memandu Anda mengubah mentalitas dari pengamat menjadi penolong responsif. Dimulai dari memahami fenomena bystander effect, protokol "Amankan, Nilai, Bertindak", nomor darurat yang benar (119, 110, 113, 112), batas aman pertolongan pertama (termasuk kapan JANGAN melepas helm), etika digital di lokasi kejadian, hingga Lampiran "Kartu Cepat" yang bisa disimpan di ponsel atau ditempel di dasbor. Bahasa hangat, tanpa jargon, bisa diterapkan siapa saja—kapan saja.',

    features: [
        'Penjelasan sederhana fenomena bystander effect dan mengapa kita sering hanya menonton',
        'Protokol tiga langkah: Amankan, Nilai, Bertindak',
        'Panduan lengkap nomor darurat Indonesia (119, 110, 113, 112) dan cara menelepon yang benar',
        'Batas aman pertolongan pertama: apa yang boleh, apa yang jangan, apa yang harus tunggu instruksi',
        'Etika digital di lokasi kejadian: simpan ponsel, ulurkan tangan',
        'Lampiran "Kartu Cepat" berisi tiga langkah emas, nomor darurat, dan daftar boleh/tidak boleh',
        'Bahasa hangat, tak menghakimi, dan mudah dipahami—cocok untuk pembaca umum',
        'Ebook digital gratis, dirancang nyaman dibaca di HP maupun dicetak A5'
    ]
},

   
{
    id: 'ebook-jangan-asal-klik',
    title: 'Ebook: JANGAN ASAL KLIK!',
    subtitle: 'Panduan Sederhana Mengenali dan Menghindari Penipuan Digital',
    category: 'Ebook',
    categoryLabel: 'Ebook',
    tags: ['Keamanan Digital', 'Penipuan Online', 'Literasi Digital', 'Perlindungan Data Pribadi'],
    price: 0,
    normalPrice: 95000,
    status: 'Ebook Digital Gratis',
    featured: true,
    galeri: ['images/katalogjanganklik.png'],
    icon: 'fa-solid fa-book-open-reader',
    iconBg: 'bg-emerald-100 text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',

    shortDesc: 'Jangan mudah percaya dan terburu-buru bertindak di dunia digital. Kenali berbagai modus penipuan online, lindungi akun dan data pribadi, serta pelajari langkah yang perlu dilakukan jika terlanjur menjadi korban.',

    longDesc: 'Pesan mencurigakan, tautan palsu, hadiah yang menggiurkan, lowongan kerja dengan iming-iming penghasilan, hingga orang yang mengaku sebagai keluarga atau petugas resmi. Penipuan digital hadir dalam berbagai bentuk dan dapat menyasar siapa saja. Ebook ini disusun sebagai panduan praktis untuk membantu masyarakat mengenali modus penipuan yang sering terjadi, memahami cara pelaku membangun kepercayaan dan memanipulasi korban, serta melindungi akun dan data pribadi. Pembahasan dilengkapi langkah-langkah yang dapat dilakukan jika terlanjur mengeklik tautan, memasang aplikasi mencurigakan, memberikan kode OTP, kehilangan akses akun, atau mentransfer uang kepada pelaku. Dilengkapi contoh pesan penipuan, panduan awal menghadapi insiden, kanal resmi untuk memeriksa dan melaporkan penipuan, serta kartu pengingat BERHENTI – PERIKSA – PASTIKAN. Disajikan dengan bahasa ringan dan mudah dipahami agar siapa saja dapat menggunakan teknologi dengan lebih aman dan bijak.',

    features: [
        'Mengenali berbagai modus penipuan melalui pesan, telepon, belanja online, lowongan kerja, investasi, dan media sosial',
        'Memahami cara pelaku membangun kepercayaan, memainkan emosi, dan mendorong korban bertindak terburu-buru',
        'Panduan melindungi akun, kata sandi, WhatsApp, media sosial, dan data pribadi',
        'Mengenali risiko tautan palsu, kode QR, aplikasi mencurigakan, dan permintaan berbagi layar',
        'Langkah awal yang perlu dilakukan jika terlanjur mengeklik tautan, memasang aplikasi, memberikan OTP, atau mentransfer uang',
        'Panduan menghadapi pengambilalihan akun dan pemerasan digital',
        'Informasi kanal resmi untuk memeriksa dan melaporkan penipuan digital',
        'Lampiran praktis berupa checklist, contoh pesan mencurigakan, dan kartu pengingat BERHENTI – PERIKSA – PASTIKAN',
        'Bahasa ringan, praktis, dan mudah dipahami oleh masyarakat umum',
        'Ebook digital gratis, dirancang nyaman dibaca di HP maupun dicetak'
    ]
},


    // ============================================================
    // KATEGORI: JASA (ungu)
    // ============================================================

{
    id: 'jasa-custom',
    title: 'Jasa Custom Micro-Web',
    subtitle: 'Solusi Pengembangan Sistem Kerja Khusus',
    category: 'Jasa',
    categoryLabel: 'Jasa',
    tags: ['Custom', 'Otomasi', 'Web App'],
    priceLabel: 'Sesuai Kebutuhan',
    status: 'Pre-Order',
    featured: true,
    galeri: ['images/jasa.jpg'],
    icon: 'fa-solid fa-laptop-code',
    iconBg: 'bg-purple-100 text-purple-600',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
    shortDesc: 'Layanan rancang bangun web internal, spreadsheet otomatis, atau aplikasi dinas sesuai spesifikasi unik Anda.',
    longDesc: 'Tim Dongetik Digital akan menganalisis alur kerja manual di instansi/sekolah/bisnis Anda dan mengubahnya menjadi aplikasi berbasis web yang cepat & efisien. Pengerjaan 3-7 hari kerja, sertifikat garansi teknis.',
    features: [
        'Konsultasi kebutuhan alur sistem via WA/Zoom',
        'Desain antarmuka bersih & ramah pengguna HP',
        'Garansi perbaikan bug & pendampingan penggunaan',
        'Biaya fleksibel menyesuaikan tingkat kerumitan'
    ]
}

];

/* ============================================================
   FUNGSI GLOBAL: pilihUnggulan(list, max)
   ------------------------------------------------------------
   Dipakai oleh apps.html, ebook.html, jasa.html.

   Aturan:
   1. Jika ada produk `featured: true` → ambil itu, maksimal `max`.
   2. Jika tidak ada → fallback: prioritaskan yang punya gambar
      (galeri berisi) dan berstatus 'Siap Pakai'.
   3. Katalog TIDAK memakai fungsi ini—katalog menampilkan semua.

   Contoh pemakaian di halaman kategori:
       const produkKategori = window.PRODUCTS.filter(
           p => (p.category || '').trim().toLowerCase() === 'ebook'
       );
       const unggulan = window.pilihUnggulan(produkKategori);
   ============================================================ */
window.pilihUnggulan = function (list, max = 6) {
    if (!Array.isArray(list)) return [];

    const featured = list.filter(p => p.featured === true);
    if (featured.length) return featured.slice(0, max);

    const skor = p => {
        const bergambar = Array.isArray(p.galeri) && p.galeri[0] ? 2 : 0;
        const siapPakai = p.status === 'Siap Pakai' ? 1 : 0;
        return bergambar + siapPakai;
    };

    return [...list].sort((a, b) => skor(b) - skor(a)).slice(0, max);
};
