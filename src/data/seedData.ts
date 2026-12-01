import {
  ExamResult,
  ExamSettings,
  GlossaryCard,
  MaterialItem,
  QuestionPackage,
  Student,
  TeacherAccount,
} from '../types';
import { simpleHash } from '../utils/security';

export const SEED_STUDENTS: Student[] = [
  {
    id: 'stu-x-1',
    nis: '240101',
    nisn: '0081001001',
    name: 'Raka Pratama Wijaya',
    grade: 'X',
    className: 'X-A',
    absentNo: '01',
    tempatLahir: 'Semarang',
    tanggalLahir: '2010-03-14',
    email: 'raka.pratama@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Pandanaran No. 42, Semarang',
    noHp: '081234560101',
    jenisKelamin: 'L',
    status: 'Aktif',
    waliKelas: 'Ibu Ratna Sari, M.Pd.',
    guruBk: 'Bpk. Hendra Gunawan, S.Pd.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-x-2',
    nis: '240102',
    nisn: '0081001002',
    name: 'Nadia Kusuma Putri',
    grade: 'X',
    className: 'X-A',
    absentNo: '02',
    tempatLahir: 'Yogyakarta',
    tanggalLahir: '2010-07-21',
    email: 'nadia.kusuma@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Kaliurang Km 5, Sleman',
    noHp: '081234560102',
    jenisKelamin: 'P',
    status: 'Aktif',
    waliKelas: 'Ibu Ratna Sari, M.Pd.',
    guruBk: 'Bpk. Hendra Gunawan, S.Pd.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-x-3',
    nis: '240103',
    nisn: '0081001003',
    name: 'Dimas Arya Saputra',
    grade: 'X',
    className: 'X-B',
    absentNo: '03',
    tempatLahir: 'Surakarta',
    tanggalLahir: '2010-11-05',
    email: 'dimas.arya@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Slamet Riyadi No. 118, Surakarta',
    noHp: '081234560103',
    jenisKelamin: 'L',
    status: 'Aktif',
    waliKelas: 'Bpk. Wahyu Hidayat, S.Si.',
    guruBk: 'Bpk. Hendra Gunawan, S.Pd.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-xi-1',
    nis: '230201',
    nisn: '0072002001',
    name: 'Siti Aulia Rahmawati',
    grade: 'XI',
    className: 'XI-IPA-1',
    absentNo: '04',
    tempatLahir: 'Bandung',
    tanggalLahir: '2009-02-19',
    email: 'siti.aulia@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Dago Asri No. 19, Bandung',
    noHp: '081234560201',
    jenisKelamin: 'P',
    status: 'Aktif',
    waliKelas: 'Ibu Dewi Lestari, M.Si.',
    guruBk: 'Ibu Maya Puspita, S.Psi.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-xi-2',
    nis: '230202',
    nisn: '0072002002',
    name: 'Bagas Mahendra Putra',
    grade: 'XI',
    className: 'XI-IPA-1',
    absentNo: '05',
    tempatLahir: 'Surabaya',
    tanggalLahir: '2009-06-09',
    email: 'bagas.mahendra@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Darmo Permai Selatan No. 8, Surabaya',
    noHp: '081234560202',
    jenisKelamin: 'L',
    status: 'Aktif',
    waliKelas: 'Ibu Dewi Lestari, M.Si.',
    guruBk: 'Ibu Maya Puspita, S.Psi.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-xi-3',
    nis: '230203',
    nisn: '0072002003',
    name: 'Kirana Dewi Lestari',
    grade: 'XI',
    className: 'XI-IPS-1',
    absentNo: '06',
    tempatLahir: 'Malang',
    tanggalLahir: '2009-09-27',
    email: 'kirana.dewi@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Ijen Boulevard No. 31, Malang',
    noHp: '081234560203',
    jenisKelamin: 'P',
    status: 'Aktif',
    waliKelas: 'Bpk. Agus Santoso, M.Pd.',
    guruBk: 'Ibu Maya Puspita, S.Psi.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-xii-1',
    nis: '220301',
    nisn: '0063003001',
    name: 'Fajar Nugroho Santoso',
    grade: 'XII',
    className: 'XII-IPA-1',
    absentNo: '07',
    tempatLahir: 'Jakarta',
    tanggalLahir: '2008-01-12',
    email: 'fajar.nugroho@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Tebet Raya No. 74, Jakarta Selatan',
    noHp: '081234560301',
    jenisKelamin: 'L',
    status: 'Aktif',
    waliKelas: 'Bpk. Dr. Budi Hartono',
    guruBk: 'Ibu Maya Puspita, S.Psi.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-xii-2',
    nis: '220302',
    nisn: '0063003002',
    name: 'Alya Maharani Hakim',
    grade: 'XII',
    className: 'XII-IPA-2',
    absentNo: '08',
    tempatLahir: 'Bogor',
    tanggalLahir: '2008-05-30',
    email: 'alya.maharani@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Pajajaran No. 51, Bogor',
    noHp: '081234560302',
    jenisKelamin: 'P',
    status: 'Aktif',
    waliKelas: 'Ibu Sri Wahyuni, M.Pd.',
    guruBk: 'Ibu Maya Puspita, S.Psi.',
    tahunAjaran: '2026/2027',
  },
  {
    id: 'stu-xii-3',
    nis: '220303',
    nisn: '0063003003',
    name: 'Kevin Haryanto',
    grade: 'XII',
    className: 'XII-IPS-1',
    absentNo: '09',
    tempatLahir: 'Medan',
    tanggalLahir: '2008-10-18',
    email: 'kevin.haryanto@siswa.nusaquest.sch.id',
    foto: '',
    alamat: 'Jl. Diponegoro No. 14, Medan',
    noHp: '081234560303',
    jenisKelamin: 'L',
    status: 'Aktif',
    waliKelas: 'Bpk. Teguh Prasetyo, S.E.',
    guruBk: 'Bpk. Hendra Gunawan, S.Pd.',
    tahunAjaran: '2026/2027',
  },
];

export const SEED_MATERIALS: MaterialItem[] = [
  {
    id: 'mat-x-1',
    title: 'Modul IPS Sosiologi Kelas X (10A): Kajian Ilmu Sosiologi & Penelitian Sosial',
    subject: 'IPS – Sosiologi (Kelas X)',
    targetGrade: 'X',
    summary:
      'Membedah hakikat sosiologi (tokoh, karakteristik empiris-teoretis-kumulatif-nonetis, objek kajian, 10 cabang ilmu, dan fungsi sosiologi) serta rancangan, metode (kuantitatif, kualitatif, mixed methods), sumber data, dan etika penelitian sosial.',
    kisiKisi: [
      'C4: Menganalisis latar belakang lahirnya sosiologi (Revolusi Industri & Revolusi Prancis) serta gagasan Auguste Comte, Émile Durkheim (fakta sosial), Karl Marx, Max Weber (tindakan sosial), Herbert Spencer, dan Selo Soemardjan.',
      'C4: Mengklasifikasikan empat karakteristik ilmu sosiologi (empiris, teoretis, kumulatif, nonetis), membedakan objek material dengan objek formal, serta menentukan cabang sosiologi yang relevan pada gejala sosial.',
      'C5: Mengevaluasi fungsi sosiologi dalam perencanaan sosial, pembangunan sosial, pemecahan masalah sosial (kemiskinan, pengangguran, perundungan), dan penelitian sosial.',
      'C5: Membandingkan tujuan penelitian (eksploratif, deskriptif, eksplanatif, evaluatif) serta memilih pendekatan tepat antara kuantitatif, kualitatif, dan mixed methods (Sequential Explanatory, Sequential Exploratory, Concurrent).',
      'C6: Menyusun rancangan penelitian sosial (data primer vs sekunder, observasi, wawancara, kuesioner, FGD) sekaligus mendeteksi pelanggaran etika (pemalsuan data, plagiarisme, bias peneliti, informed consent peserta belum dewasa).',
    ],
    sections: [
      {
        title: 'BAB I.A — Pengantar, Tokoh, Karakteristik & Cabang Ilmu Sosiologi',
        content:
          'Sosiologi (socius = kawan/masyarakat, logos = ilmu) lahir pada abad ke-19 didorong Revolusi Industri, Revolusi Prancis 1789, dan kemajuan ilmu pengetahuan. Tokoh utama: Auguste Comte (Bapak Sosiologi, hukum tiga tahap: teologis-metafisik-positif), Émile Durkheim (fakta sosial), Karl Marx (konflik kelas), Max Weber (tindakan sosial & makna subjektif), Herbert Spencer (evolusi sosial), serta tokoh Indonesia Selo Soemardjan & Soerjono Soekanto. Empat karakteristik utamanya: Empiris (berbasis fakta/observasi), Teoretis (penjelasan logis hubungan antargejala), Kumulatif (menyempurnakan teori lama), dan Nonetis (objektif tanpa menghakimi baik-buruk). Objek material adalah masyarakat dan gejalanya, sedangkan objek formal adalah hubungan dan proses interaksi antarmanusia, dikaji lewat 10 cabang: keluarga, pendidikan, ekonomi, politik, hukum, agama, perkotaan, pedesaan, industri, dan lingkungan.',
      },
      {
        title: 'BAB I.B — Fungsi Sosiologi dalam Mengkaji & Memecahkan Masalah Masyarakat',
        content:
          '1) Perencanaan Sosial: mengidentifikasi kebutuhan, memetakan kondisi sosial-ekonomi, menentukan sasaran, dan memperkirakan dampak kebijakan. 2) Pembangunan Sosial: meningkatkan kualitas hidup dan SDM melalui tahap perencanaan, pelaksanaan, pengawasan, dan evaluasi (misalnya pelatihan kewirausahaan warga). 3) Pemecahan Masalah Sosial: menganalisis akar penyebab, dampak, dan solusi atas kemiskinan, pengangguran, kriminalitas, kenakalan remaja, konflik, dan kesenjangan sosial (misalnya penanganan perundungan di sekolah yang mencakup perlindungan korban, pembinaan, dan pencegahan). 4) Penelitian Sosial: menyelidiki fenomena secara ilmiah dan sistematis.',
      },
      {
        title: 'BAB II.A–B — Rancangan & Tiga Pendekatan Metode Penelitian Sosial',
        content:
          'Tujuan penelitian sosial terbagi empat: Eksploratif (menggali fenomena baru), Deskriptif (menggambarkan keadaan), Eksplanatif (menguji hubungan/pengaruh antarvariabel), dan Evaluatif (menilai keberhasilan program). Rancangan penelitian memuat 12 unsur dari judul, latar belakang, identifikasi & rumusan masalah (berbentuk pertanyaan), tujuan, manfaat, kajian pustaka, metode, populasi/sampel/informan, pengumpulan data, analisis, hingga jadwal. Tiga pendekatan utama: (1) Kuantitatif: data angka, instrumen terstruktur (kuesioner/survei), analisis statistik; (2) Kualitatif: pemahaman mendalam di lingkungan alami melalui wawancara (terstruktur/semiterstruktur/tak terstruktur), observasi, dokumentasi, dan FGD; (3) Mixed Methods: menggabungkan keduanya lewat desain Sequential Explanatory (kuantitatif dulu lalu kualitatif), Sequential Exploratory (kualitatif dulu lalu kuantitatif), atau Concurrent/Convergent (bersamaan).',
      },
      {
        title: 'BAB II.C — Sumber Data, Etika Penelitian & Studi Kasus HOTS',
        content:
          'Data primer dikumpulkan langsung peneliti dari sumber pertama (jawaban kuesioner, wawancara, observasi), sedangkan data sekunder berasal dari sumber tersedia (buku, jurnal, laporan BPS, arsip sekolah). Etika penelitian menuntut kejujuran, objektivitas, informed consent (persetujuan setelah penjelasan), kerahasiaan/privasi (memakai kode/nama samaran), tidak merugikan peserta, menghormati hak penolakan sukarela, anti-plagiarisme, dan izin orang tua/wali bila melibatkan peserta di bawah umur. Pelanggaran etika mencakup pemalsuan data, plagiarisme, manipulasi hasil, pemaksaan, dan bias peneliti. Penerapan studi kasus modul: penggunaan media sosial siswa (kuantitatif durasi), melemahnya gotong royong perumahan (fungsi perencanaan & partisipasi), serta pengalaman korban perundungan (kualitatif dengan perlindungan identitas).',
      },
    ],
    uploadedDataUrl: '/assets/aistudio/Modul_IPS_Sosiologi_Kelas_X_10A_13d0fd6e.pdf',
    uploadedFileName: 'Modul_IPS_Sosiologi_Kelas_X_10A.pdf',
    uploadedMimeType: 'application/pdf',
    htmlContent:
      '<h3>Ringkasan Matriks Modul Sosiologi Kelas X (10A)</h3><p><strong>4 Karakteristik Sosiologi:</strong></p><ul><li><strong>Empiris:</strong> Berdasar fakta &amp; observasi nyata, bukan dugaan.</li><li><strong>Teoretis:</strong> Menyusun abstraksi logis antarhubungan gejala sosial.</li><li><strong>Kumulatif:</strong> Memperluas &amp; menyempurnakan teori sebelumnya.</li><li><strong>Nonetis:</strong> Menjelaskan fakta secara objektif tanpa menghakimi moral.</li></ul><p><strong>Perbandingan Metode Penelitian:</strong></p><ul><li><strong>Kuantitatif:</strong> Data numerik, survei/kuesioner, statistik.</li><li><strong>Kualitatif:</strong> Data deskriptif/makna, wawancara mendalam/observasi/FGD.</li><li><strong>Mixed Methods:</strong> Sequential Explanatory (Kuanti → Kuali), Sequential Exploratory (Kuali → Kuanti), Concurrent (Serempak).</li></ul><p><strong>Kunci Etika Penelitian Siswa:</strong> Wajib <em>informed consent</em>, menjaga kerahasiaan identitas (kode samaran), sukarela tanpa paksaan, dan bebas manipulasi data.</p>',
    updatedAt: '2026-12-01',
  },
  {
    id: 'mat-xi-1',
    title: 'Modul Sosiologi Kelas XI (Persiapan PAS): Permasalahan Sosial, Konflik & Kekerasan',
    subject: 'Sosiologi (Kelas XI)',
    targetGrade: 'XI',
    summary:
      'Materi penunjang PAS Sosiologi Kelas XI yang membedah konsep permasalahan sosial (manifest vs latent, 4 faktor penyebab, 5 upaya penanganan) serta konflik sosial, kekerasan (fisik, psikologis, struktural, budaya), dampak, dan 9 bentuk akomodasi.',
    kisiKisi: [
      'C4: Membedakan masalah individu dengan permasalahan sosial serta menganalisis faktor penyebabnya (ekonomi, biologis, psikologis, dan sosial budaya).',
      'C4: Mengidentifikasi kasus sebagai Manifest Social Problem (sudah disadari dan diakui) atau Latent Social Problem (sudah terjadi tetapi belum disadari/dianggap biasa).',
      'C5: Mengevaluasi serta memilih upaya penanganan masalah sosial yang tepat: Preventif (sebelum terjadi), Represif (menindak setelah terjadi), Persuasif (ajakan/nasihat), Koersif (paksaan tegas), atau Rehabilitasi (pemulihan fungsi sosial).',
      'C4: Membedakan konflik sosial dengan persaingan dan kekerasan (fisik, psikologis, struktural, dan budaya) serta menguraikan 8 faktor pemicu konflik.',
      'C5: Menganalisis jenis konflik berdasarkan pihak (pribadi, antarkelompok, individu-kelompok), kedudukan (horizontal, vertikal, diagonal), sifat (konstruktif vs destruktif), bentuk pertentangan (realistis vs nonrealistis), serta dampak positif dan negatifnya.',
      'C6: Menentukan strategi penyelesaian konflik melalui 9 bentuk akomodasi (Koersi, Kompromi, Arbitrase, Mediasi, Konsiliasi, Toleransi, Stalemate, Ajudikasi, Segregasi) serta membedakan peran mediator vs arbiter.',
    ],
    sections: [
      {
        title: 'BAB I — Permasalahan Sosial, Manifest vs Latent & 5 Upaya Penanganan',
        content:
          'Permasalahan sosial adalah kesenjangan antara harapan nilai/norma masyarakat dengan kenyataan yang merugikan banyak orang dan memerlukan penyelesaian bersama (berbeda dari masalah pribadi). Empat faktor penyebab: Ekonomi (kemiskinan, pengangguran, putus sekolah), Biologis (wabah penyakit, gizi buruk), Psikologis (stres berat, gangguan mental, narkoba), dan Sosial Budaya (diskriminasi, kenakalan remaja, lunturnya gotong royong). Pembedaan penting: Manifest Social Problem = masalah sudah disadari dan diakui masyarakat (mis. pengangguran atau protes pencemaran sungai); Latent Social Problem = masalah sudah ada tetapi belum disadari/dianggap wajar (mis. perundungan verbal dianggap bercanda). Lima upaya penanganan: Preventif (mencegah sebelum terjadi, mis. penyuluhan), Represif (menindak setelah terjadi, mis. sanksi/denda), Persuasif (ajakan & dialog tanpa paksaan), Koersif (paksaan atau penertiban hukum tegas), dan Rehabilitasi (memulihkan kondisi & fungsi sosial korban/pelaku).',
      },
      {
        title: 'BAB II.A–E — Konflik Sosial, Kekerasan, Faktor Penyebab & Dampaknya',
        content:
          'Konflik sosial adalah pertentangan dua pihak atau lebih akibat perbedaan kepentingan, nilai, atau tujuan; berbeda dengan persaingan yang bersifat sportif tanpa niat menjatuhkan, serta berbeda dari kekerasan (tindakan yang menimbulkan derita fisik, psikologis, struktural akibat ketidakadilan sistem, atau budaya yang membenarkan diskriminasi atas nama tradisi). Delapan pemicu konflik: perbedaan individu, perbedaan kebudayaan, perbedaan kepentingan, perubahan sosial terlalu cepat, perbedaan status/kedudukan, diskriminasi & prasangka, kurangnya komunikasi/hoaks, dan perebutan sumber daya. Klasifikasi konflik: Horizontal (kedudukan setara, mis. antarkelompok warga), Vertikal (kedudukan berbeda, mis. buruh vs pengusaha), Diagonal (ketidakadilan distribusi sumber daya), Konstruktif (melahirkan perbaikan/kebijakan baru), Destruktif (kerusakan & disintegrasi), Realistis (memperjuangkan tuntutan nyata), Nonrealistis (pelampiasan amarah). Dampak positifnya mempererat solidaritas internal dan mendorong perubahan/aturan baru; dampak negatifnya memicu disintegrasi, trauma, kerugian ekonomi, hingga korban jiwa.',
      },
      {
        title: 'BAB II.F — Sembilan Bentuk Akomodasi Penyelesaian Konflik Sosial',
        content:
          'Akomodasi adalah upaya meredakan pertentangan untuk mencapai kesepakatan dan integrasi sosial: (1) Koersi: paksaan pihak lebih kuat; (2) Kompromi: kedua pihak saling mengurangi tuntutan/mengalah; (3) Arbitrase: pihak ketiga (arbiter) berwenang memberi keputusan MENGIKAT; (4) Mediasi: pihak ketiga (mediator) menjadi penengah NETRAL tanpa memaksakan putusan; (5) Konsiliasi: mempertemukan pihak bertikai lewat lembaga/badan tertentu; (6) Toleransi: saling menghargai perbedaan tanpa kesepakatan formal; (7) Stalemate: kekuatan berimbang sehingga pertikaian berhenti sendiri; (8) Ajudikasi: penyelesaian lewat pengadilan dan putusan hakim; (9) Segregasi: pemisahan sementara pihak bertikai untuk mencegah bentrokan.',
      },
      {
        title: 'BAB V — Strategi Menjawab Soal Cerita & Kata Kunci PAS',
        content:
          'Pindai kata kunci pada stimulus soal: Belum disadari = Latent; Sudah diakui = Manifest; Sosialisasi sebelum pelanggaran = Preventif; Sanksi sesudah pelanggaran = Represif; Ajakan/nasihat = Persuasif; Paksaan aturan = Koersif; Pemulihan = Rehabilitasi. Pada konflik: Buruh vs pengusaha = Vertikal; Kelompok setara = Horizontal; Saling mengurangi tuntutan = Kompromi; Penengah tak memutus = Mediasi; Pihak ketiga memutus mengikat = Arbitrase; Dibawa ke pengadilan = Ajudikasi; Sama kuat berhenti = Stalemate; Dipisahkan = Segregasi.',
      },
    ],
    uploadedDataUrl: '/assets/aistudio/Modul_Persiapan_PAS_Sosiologi_Kelas_XI_606b5b01.pdf',
    uploadedFileName: 'Modul_Persiapan_PAS_Sosiologi_Kelas_XI.pdf',
    uploadedMimeType: 'application/pdf',
    htmlContent:
      '<h3>Strategi Kata Kunci Soal Cerita Sosiologi Kelas XI (PAS)</h3><ul><li><strong>Belum disadari masyarakat / dianggap bercanda</strong> → <em>Latent social problem</em></li><li><strong>Sudah diketahui &amp; dituntut penanganannya</strong> → <em>Manifest social problem</em></li><li><strong>Sosialisasi sebelum kejadian</strong> → <em>Preventif</em> · <strong>Sanksi setelah pelanggaran</strong> → <em>Represif</em></li><li><strong>Ajakan/dialog</strong> → <em>Persuasif</em> · <strong>Paksaan tegas</strong> → <em>Koersif</em> · <strong>Pemulihan fungsi sosial</strong> → <em>Rehabilitasi</em></li><li><strong>Pihak ketiga penengah (keputusan dari pihak bertikai)</strong> → <em>Mediasi</em></li><li><strong>Pihak ketiga memberi keputusan mengikat</strong> → <em>Arbitrase</em> · <strong>Lewat pengadilan</strong> → <em>Ajudikasi</em></li><li><strong>Saling mengurangi tuntutan</strong> → <em>Kompromi</em> · <strong>Kekuatan seimbang berhenti</strong> → <em>Stalemate</em> · <strong>Pemisahan fisik</strong> → <em>Segregasi</em></li></ul>',
    updatedAt: '2026-12-01',
  },
  {
    id: 'mat-xii-1',
    title: 'Sintesis Wacana Kritis, Logika Deduktif & Evaluasi Kebijakan',
    subject: 'Literasi Kritis & Penalaran Lanjut (Kelas XII)',
    targetGrade: 'XII',
    summary:
      'Menganalisis argumen kompleks lintas teks, mendeteksi sesat pikir (logical fallacy), dan mengevaluasi dampak kebijakan sosial-ekonomi berbasis data.',
    kisiKisi: [
      'C4: Mengidentifikasi asumsi tersembunyi dan kontradiksi antar-paragraf dua sumber berbeda.',
      'C5: Menilai kekuatan bukti yang melemahkan atau memperkuat argumen kebijakan energi.',
      'C6: Mensintesis rekomendasi kebijakan berimbang yang meminimalkan dampak eksternalitas negatif.',
    ],
    sections: [
      {
        title: '1. Membongkar Asumsi Tersembunyi dalam Argumen',
        content:
          'Setiap kesimpulan kebijakan bertumpu pada premis tak tertulis. Cari lompatan logika antara fakta (data) dan rekomendasi (harus/sebaiknya)—itulah letak asumsi tersembunyi yang kerap diuji pada soal C4.',
      },
      {
        title: '2. Prinsip Menguatkan & Melemahkan Argumen (C5)',
        content:
          'Bukti yang melemahkan argumen adalah fakta baru yang menunjukkan penyebab alternatif atau membuktikan mekanisme yang diklaim tidak berjalan, bukan sekadar opini yang berlawanan.',
      },
      {
        title: '3. Evaluasi Dampak Lintas Sektor',
        content:
          'Untuk soal sintesis C6, pilih solusi yang menjawab akar masalah tanpa mengorbankan kelompok rentan atau melampaui batas kapasitas anggaran yang disebutkan dalam stimulus.',
      },
    ],
    htmlContent:
      '<h3>Matriks Logika Kritis Kelas XII</h3><p>Perhatikan penanda hubungan logis: <em>"jika... maka..."</em>, <em>"hanya jika..."</em>, dan <em>"kecuali..."</em>. Kontraposisi dari <strong>P → Q</strong> selalu ekuivalen dengan <strong>~Q → ~P</strong>, bukan <strong>~P → ~Q</strong>.</p>',
    updatedAt: '2026-11-20',
  },
  {
    id: 'mat-all-1',
    title: 'Pedoman Umum Format Soal TKA HOTS (PG, PGK, Benar/Salah)',
    subject: 'Panduan Ujian (Semua Kelas)',
    targetGrade: 'Semua',
    summary:
      'Strategi mengerjakan tiga tipe soal TKA modern: Pilihan Ganda tunggal, Pilihan Ganda Kompleks multi-jawaban, dan Evaluasi Pernyataan Benar/Salah.',
    kisiKisi: [
      'Memahami perbedaan cara penskoran dan penguncian jawaban PG, PGK, dan Benar/Salah.',
      'Manajemen waktu pengerjaan rata-rata 2–3 menit per butir soal analitis.',
    ],
    sections: [
      {
        title: '1. Pilihan Ganda (PG) & Pilihan Ganda Kompleks (PGK)',
        content:
          'Pada PGK, Anda dapat memilih lebih dari satu jawaban yang benar menggunakan kotak centang. Pastikan semua opsi yang benar tercentang karena kunci jawaban menuntut ketepatan seluruh himpunan pilihan.',
      },
      {
        title: '2. Soal Benar / Salah Berbasis Stimulus',
        content:
          'Tentukan apakah simpulan atau klaim pada soal sepenuhnya selaras dengan stimulus (Benar) atau bertentangan / tidak memiliki dasar data dalam stimulus (Salah).',
      },
    ],
    htmlContent:
      '<h3>Tata Tertib Ekspedisi Ujian</h3><p>Pastikan sisa waktu selalu dipantau melalui bilah HUD atas. Nilai KKM kelulusan adalah <strong>75</strong>. Gunakan tombol perbesar teks (A+ / 🔍+) jika stimulus berbentuk tabel padat.</p>',
    updatedAt: '2026-11-22',
  },
];

export const SEED_GLOSSARY: GlossaryCard[] = [
  {
    id: 'glo-x-1',
    term: 'Empiris, Teoretis, Kumulatif & Nonetis',
    targetGrade: 'X',
    category: 'Karakteristik Sosiologi (Bab I)',
    definition:
      'Empiris berarti berbasis observasi fakta; Teoretis menyusun penjelasan logis antargejala; Kumulatif menyempurnakan teori terdahulu; Nonetis menjelaskan fakta secara objektif tanpa menghakimi moral.',
    applicationTip: 'Jika soal menyebut peneliti tidak menyalahkan pelaku dan mengkaji faktor objektif, pilih Nonetis.',
  },
  {
    id: 'glo-x-2',
    term: 'Fakta Sosial & Tindakan Sosial',
    targetGrade: 'X',
    category: 'Tokoh Sosiologi (Bab I)',
    definition:
      'Fakta sosial (Émile Durkheim) adalah cara bertindak, berpikir, dan merasa di luar individu yang memengaruhi perilaku (norma, hukum), sedangkan tindakan sosial (Max Weber) berfokus pada makna subjektif pelaku.',
    applicationTip: 'Kaitkan norma/hukum yang memaksa dengan Durkheim, dan makna tujuan pelaku dengan Weber.',
  },
  {
    id: 'glo-x-3',
    term: 'Sequential Explanatory vs Exploratory',
    targetGrade: 'X',
    category: 'Metode Penelitian Mixed Methods (Bab II)',
    definition:
      'Sequential Explanatory menjalankan penelitian kuantitatif terlebih dahulu lalu kualitatif untuk menjelaskan hasilnya; Sequential Exploratory memulai dari kualitatif lalu kuantitatif untuk menguji temuan awal.',
    applicationTip: 'Ingat: Explanatory = Angka dulu baru cerita; Exploratory = Wawancara dulu baru kuesioner.',
  },
  {
    id: 'glo-x-4',
    term: 'Informed Consent & Kerahasiaan Riset',
    targetGrade: 'X',
    category: 'Etika Penelitian Sosial (Bab II)',
    definition:
      'Persetujuan sukarela peserta setelah memahami tujuan, prosedur, manfaat, dan risiko penelitian, disertai perlindungan identitas memakai kode atau nama samaran terutama bagi peserta di bawah umur.',
    applicationTip: 'Wajib ada izin orang tua/wali bila responden berstatus siswa atau anak di bawah umur.',
  },
  {
    id: 'glo-xi-1',
    term: 'Manifest vs Latent Social Problem',
    targetGrade: 'XI',
    category: 'Permasalahan Sosial (Bab I)',
    definition:
      'Manifest social problem adalah masalah sosial yang sudah disadari dan diakui masyarakat; Latent social problem sudah ada secara nyata tetapi belum disadari atau dianggap wajar.',
    applicationTip: 'Perundungan verbal yang dianggap "cuma bercanda" termasuk Latent Social Problem.',
  },
  {
    id: 'glo-xi-2',
    term: 'Preventif, Represif, Persuasif, Koersif & Rehabilitasi',
    targetGrade: 'XI',
    category: 'Penanganan Masalah Sosial (Bab I)',
    definition:
      'Preventif = mencegah sebelum terjadi; Represif = menindak pelanggaran setelah terjadi; Persuasif = mengajak lewat dialog tanpa paksaan; Koersif = tindakan paksa tegas sesuai aturan; Rehabilitasi = memulihkan fungsi sosial.',
    applicationTip: 'Bedakan waktu dan caranya: penyuluhan (Preventif), sanksi (Represif), konseling korban (Rehabilitasi).',
  },
  {
    id: 'glo-xi-3',
    term: 'Kekerasan Struktural & Kekerasan Budaya',
    targetGrade: 'XI',
    category: 'Konflik & Kekerasan (Bab II)',
    definition:
      'Kekerasan struktural lahir dari sistem atau kebijakan yang menciptakan ketimpangan akses; kekerasan budaya berupa nilai/tradisi yang membenarkan tindakan diskriminatif atau perundungan.',
    applicationTip: 'Jika sumber ketidakadilan berasal dari sistem/aturan yang timpang, jawab Kekerasan Struktural.',
  },
  {
    id: 'glo-xi-4',
    term: 'Mediasi vs Arbitrase vs Ajudikasi',
    targetGrade: 'XI',
    category: 'Akomodasi Konflik (Bab II)',
    definition:
      'Mediasi menghadirkan penengah netral tanpa putusan memaksa; Arbitrase memakai pihak ketiga (arbiter) yang memberi putusan mengikat; Ajudikasi menyelesaikan perkara di pengadilan melalui hakim.',
    applicationTip: 'Cek apakah pihak ketiga memaksa keputusan (Arbitrase), hanya memfasilitasi damai (Mediasi), atau hakim pengadilan (Ajudikasi).',
  },
  {
    id: 'glo-4',
    term: 'Kontraposisi Logis',
    targetGrade: 'XII',
    category: 'Penalaran Deduktif',
    definition: 'Pernyataan ekuivalen dari implikasi "Jika P maka Q", yaitu "Jika bukan Q maka bukan P".',
    applicationTip: 'Gunakan kontraposisi untuk memeriksa kebenaran simpulan yang dibalik.',
  },
  {
    id: 'glo-5',
    term: 'Level Kognitif C4–C6',
    targetGrade: 'Semua',
    category: 'Taksonomi HOTS',
    definition: 'Tingkatan berpikir tingkat tinggi meliputi Analisis (C4), Evaluasi (C5), dan Kreasi/Sintesis (C6).',
    applicationTip: 'Jawaban jarang tersurat eksplisit; gabungkan minimal 2 fakta stimulus untuk menarik simpulan.',
  },
];

export const SEED_PACKAGES: QuestionPackage[] = [
  {
    id: 'pkg-a',
    code: 'PKT-A',
    title: 'Ekspedisi Nusantara: Literasi Sains & Penalaran Data (Set A)',
    targetGrade: 'X',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 6,
    questions: [
      {
        id: 'q-a1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Ekologi Mangrove & Analisis Data',
        stimulus:
          'Sebuah penelitian di Pesisir Demak membandingkan tiga zona rehabilitasi mangrove selama 24 bulan:\n• Zona A (Jarak tanam 1x1 m, pemecah ombak bambu): Tingkat bertahan hidup 78%, sedimen bertambah +18 cm.\n• Zona B (Jarak tanam 1x1 m, tanpa pemecah ombak): Tingkat bertahan hidup 34%, sedimen bertambah +3 cm.\n• Zona C (Jarak tanam 2x2 m, pemecah ombak bambu): Tingkat bertahan hidup 65%, sedimen bertambah +11 cm.',
        prompt:
          'Berdasarkan data ketiga zona tersebut, manakah kesimpulan analitis yang paling tepat mengenai faktor penentu keberhasilan rehabilitasi mangrove?',
        options: [
          'Keberadaan pemecah ombak bambu lebih berpengaruh meningkatkan ketahanan hidup bibit dibandingkan kerapatan jarak tanam.',
          'Jarak tanam 2x2 m selalu menghasilkan akumulasi sedimen lebih tinggi dibandingkan jarak tanam 1x1 m.',
          'Tanpa pemecah ombak, kerapatan jarak tanam 1x1 m sudah cukup untuk menahan abrasi gelombang laut.',
          'Pertambahan sedimen berbanding terbalik dengan tingkat kelangsungan hidup bibit mangrove.',
          'Pemasangan pemecah ombak bambu tidak memiliki dampak signifikan jika jarak tanam dirapatkan.',
        ],
        correctIndices: [0],
        explanation:
          'Membandingkan Zona A dan Zona B (jarak tanam sama 1x1 m) menunjukkan pemecah ombak menaikkan ketahanan dari 34% menjadi 78% (+44 poin). Sementara membandingkan Zona A dan C (sama-sama pakai pemecah ombak) menunjukkan selisih jarak tanam hanya berbeda 13 poin (78% vs 65%). Jadi pemecah ombak adalah faktor paling dominan.',
      },
      {
        id: 'q-a2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Validitas Eksperimen Energi Surya',
        stimulus:
          'Tim peneliti siswa menguji efisiensi dua jenis panel surya (Monokristalin dan Polikristalin). Panel Monokristalin diletakkan di atap gedung yang terbuka pada pukul 10.00–13.00 WIB, sedangkan Panel Polikristalin diletakkan di halaman sekolah yang sebagian teduh pada pukul 13.00–16.00 WIB. Hasil menunjukkan daya rata-rata Monokristalin 35% lebih tinggi.',
        prompt:
          'Pilih SEMUA pernyataan evaluasi yang tepat mengenai kelemahan metodologi percobaan tersebut!',
        options: [
          'Waktu pengukuran kedua panel berbeda sehingga intensitas radiasi matahari tidak seragam.',
          'Lokasi penempatan memiliki tingkat naungan (bayangan) yang tidak sama sebagai variabel pengganggu.',
          'Kesimpulan bahwa Monokristalin pasti lebih unggul 35% belum sahih karena melanggar prinsip variabel kontrol.',
          'Percobaan sudah valid karena kedua panel sama-sama diukur selama durasi 3 jam.',
          'Panel Polikristalin seharusnya diuji di malam hari untuk membandingkan kapasitas baterai.',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'Dalam eksperimen perbandingan yang sahih, waktu pengujian dan tingkat pencahayaan lokasi wajib dijadikan variabel kontrol. Perbedaan waktu (10–13 vs 13–16) dan kondisi teduh merusak validitas klaim keunggulan 35%.',
      },
      {
        id: 'q-a3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Interpretasi Grafik Curah Hujan & Debit Sungai',
        stimulus:
          'Data DAS Citarum Hulu mencatat: Ketika tutupan hutan berkurang dari 42% (tahun 2010) menjadi 24% (tahun 2022) dengan curah hujan tahunan relatif tetap (~2.400 mm/tahun), rasio debit maksimum musim hujan terhadap debit minimum musim kemarau meningkat tajam dari 12:1 menjadi 48:1.',
        prompt:
          'Tentukan apakah simpulan berikut BENAR atau SALAH berdasarkan stimulus: "Menurunnya tutupan hutan menurunkan daya serap tanah sehingga memperbesar ketimpangan debit air antara musim hujan dan kemarau meski curah hujan tahunan tidak berubah."',
        options: ['Benar', 'Salah'],
        correctIndices: [0],
        explanation:
          'Pernyataan BENAR. Karena curah hujan tahunan relatif tetap (~2.400 mm), lonjakan rasio debit ekstrem dari 12:1 ke 48:1 sejalan dengan berkurangnya tutupan hutan yang berfungsi menahan limpasan air permukaan.',
      },
      {
        id: 'q-a4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Rancangan Mitigasi Sampah Pesisir',
        stimulus:
          'Audit sampah di Pulau Pari mencatat komposisi: 52% plastik kemasan sekali pakai (mayoritas terbawa arus saat angin barat), 28% limbah organik perikanan lokal, dan 20% residu lainnya. Pemerintah desa memiliki anggaran terbatas hanya untuk 2 program prioritas.',
        prompt:
          'Kombinasi rancangan intervensi manakah yang paling tepat sasaran dan berkelanjutan untuk menekan volume timbunan sampah terbesar sekaligus memberi nilai ekonomi lokal?',
        options: [
          'Memasang jaring apung penghadang sampah laut saat musim angin barat dan membangun fasilitas komposter/biogas untuk limbah organik perikanan.',
          'Melarang seluruh kapal nelayan berlabuh selama 6 bulan penuh sepanjang tahun.',
          'Membakar seluruh sampah plastik kemasan di tepi pantai setiap sore agar tidak menumpuk.',
          'Mengimpor mesin insinerator skala kota besar meskipun melampaui anggaran desa.',
          'Hanya membagikan brosur imbauan tanpa menyediakan fasilitas pengolahan atau penghadang arus.',
        ],
        correctIndices: [0],
        explanation:
          'Program ini menyasar dua komponen terbesar (52% plastik kiriman arus lewat jaring apung musiman, dan 28% limbah organik lokal diolah menjadi kompos/biogas bernilai tambah) sesuai kapasitas anggaran desa.',
      },
      {
        id: 'q-a5',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Analisis Kualitas Air Tambak',
        stimulus:
          'Petambak udang mencatat 4 kolam:\n• Kolam 1: Salinitas 18 ppt, Oksigen Terlarut (DO) 5.8 mg/L, pH 7.8 → Panen 92%\n• Kolam 2: Salinitas 19 ppt, DO 2.9 mg/L, pH 7.7 → Panen 40%\n• Kolam 3: Salinitas 17 ppt, DO 5.5 mg/L, pH 6.1 → Panen 55%\n• Kolam 4: Salinitas 18 ppt, DO 6.0 mg/L, pH 7.9 → Panen 94%',
        prompt:
          'Berdasarkan tabel di atas, pilih SEMUA pernyataan yang didukung oleh bukti data!',
        options: [
          'Penurunan oksigen terlarut (DO) di bawah 3 mg/L berdampak paling fatal terhadap persentase panen.',
          'Keasaman air (pH 6.1) tetap menurunkan hasil panen meskipun kadar oksigen terlarut tergolong baik.',
          'Variasi salinitas antara 17–19 ppt merupakan faktor utama kegagalan panen di Kolam 2.',
          'Menjaga DO >= 5.5 mg/L dan pH di kisaran 7.7–7.9 berasosiasi dengan tingkat panen di atas 90%.',
        ],
        correctIndices: [0, 1, 3],
        explanation:
          'Kolam 2 (DO rendah 2.9) turun ke 40%, Kolam 3 (pH rendah 6.1, DO baik 5.5) turun ke 55%, sedangkan Kolam 1 & 4 (DO >= 5.8, pH 7.8-7.9) mencapai 92-94%. Salinitas hampir seragam (17-19 ppt), jadi bukan penyebab utama kegagalan.',
      },
      {
        id: 'q-a6',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Evaluasi Klaim Suplemen Herbal',
        stimulus:
          'Iklan produk teh herbal menuliskan: "9 dari 10 responden merasa lebih segar setelah meminum teh ini setiap pagi selama 14 hari." Penelitian tersebut tidak menyertakan kelompok plasebo dan seluruh responden adalah karyawan perusahaan produsen teh tersebut.',
        prompt:
          'Tentukan apakah evaluasi berikut BENAR atau SALAH: "Hasil survei tersebut memiliki bias seleksi dan bias plasebo yang tinggi sehingga tidak dapat dijadikan bukti ilmiah efektivitas produk."',
        options: ['Benar', 'Salah'],
        correctIndices: [0],
        explanation:
          'Evaluasi BENAR. Tanpa kelompok kontrol/plasebo serta dengan sampel internal karyawan produsen (konflik kepentingan), klaim efektivitas sangat bias dan tidak memenuhi standar uji ilmiah.',
      },
    ],
  },
  {
    id: 'pkg-b',
    code: 'PKT-B',
    title: 'Ekspedisi Nusantara: Penalaran Kuantitatif & Logika (Set B)',
    targetGrade: 'XI',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 6,
    questions: [
      {
        id: 'q-b1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Optimasi Distribusi Logistik Pulau',
        stimulus:
          'Koperasi mengirim bantuan ke pulau terluar menggunakan dua tipe perahu:\n• Perahu Kayu: Kapasitas 4 ton, biaya Rp1.200.000/trip.\n• Perahu Fiber: Kapasitas 7 ton, biaya Rp1.800.000/trip.\nTotal logistik yang wajib diangkut tepat 26 ton dengan maksimal 5 trip perjalanan gabungan.',
        prompt:
          'Berapa total biaya minimum yang diperlukan untuk mengangkut seluruh 26 ton logistik tersebut?',
        options: [
          'Rp6.600.000',
          'Rp6.900.000',
          'Rp7.200.000',
          'Rp7.800.000',
          'Rp6.000.000',
        ],
        correctIndices: [0],
        explanation:
          'Cek biaya per ton: Fiber = Rp1,8jt/7 ≈ Rp257rb/ton (lebih murah), Kayu = Rp1,2jt/4 = Rp300rb/ton. Agar biaya minimum dan total muatan >= 26 ton dengan <= 5 trip: 3 Fiber + 2 Kayu = 21 + 8 = 29 ton (5 trip, biaya 3×1,8 + 2×1,2 = 7,8 jt). Namun 4 Fiber + 0 Kayu = 28 ton hanya 4 trip (4×1,8 = 7,2 jt). Bisakah pas 26 ton? 2 Fiber (14t) + 3 Kayu (12t) = 26 ton (5 trip) → 2(1,8) + 3(1,2) = 3,6 + 3,6 = Rp7,2 jt. Cek lagi: 3 Fiber (21t) + 1 Kayu (4t) = 25t (kurang). Bagaimana 4 Fiber? 28t ≥ 26t, biaya 7,2 jt. Wait: jika 3 Fiber + 1 Kayu + ... tidak bisa. Cek ulang 2(1,8jt)+3(1,2jt)=7,2jt? Tunggu: 3 Fiber = 21 ton (Rp5,4jt), sisa 5 ton pakai 2 Kayu? Itu 7,8jt. Jadi jika wajib mengangkut TEPAT 26 ton? Tidak ada kombinasi integer 4x + 7y = 26 selain x=3, y=2 (4×3 + 7×2 = 12+14 = 26)! Biaya: 3×1,2jt + 2×1,8jt = 3,6jt + 3,6jt = 7,2jt. Wait—cek opsi! Jika soal memungkinkan sisa ruang atau kombinasi x=1, y=3 (25t), mari cek: 4x + 7y = 26 hanya punya solusi bulat non-negatif x=3, y=2 => Rp7.200.000!',
      },
      {
        id: 'q-b2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Perbandingan Skema Tarif Layanan',
        stimulus:
          'Sebuah aplikasi belajar menawarkan dua paket langganan bulanan:\n• Paket Rintis: Biaya tetap Rp40.000/bulan + Rp5.000 per sesi kuis berbayar.\n• Paket Eksplorasi: Biaya tetap Rp95.000/bulan dengan akses bebas kuis hingga 20 sesi (sesi ke-21 dst dikenakan Rp3.000/sesi).',
        prompt:
          'Pilih SEMUA pernyataan perbandingan biaya yang BENAR!',
        options: [
          'Jika siswa hanya mengikuti 8 sesi per bulan, Paket Rintis lebih hemat Rp15.000 dibandingkan Paket Eksplorasi.',
          'Pada pemakaian tepat 11 sesi per bulan, total biaya kedua paket bernilai sama.',
          'Jika siswa mengikuti 25 sesi per bulan, Paket Eksplorasi tetap lebih murah dibandingkan Paket Rintis.',
          'Paket Rintis selalu lebih murah untuk seluruh jumlah pemakaian sesi.',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          '• 8 sesi: Rintis = 40rb + 40rb = 80rb vs Eksplorasi = 95rb (hemat 15rb → Benar).\n• 11 sesi: Rintis = 40rb + 55rb = 95rb vs Eksplorasi = 95rb (sama → Benar).\n• 25 sesi: Rintis = 40rb + 125rb = 165rb vs Eksplorasi = 95rb + 5×3rb = 110rb (Eksplorasi lebih murah → Benar).',
      },
      {
        id: 'q-b3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Peluang & Tabel Kontingensi',
        stimulus:
          'Dari 200 peserta ekspedisi: 120 siswa memilih jalur Hutan Timur, sisanya jalur Lembah Barat. Diketahui 75% peserta Hutan Timur berhasil menyelesaikan misi tanpa penalti, sedangkan di Lembah Barat hanya 50% yang bebas penalti.',
        prompt:
          'Tentukan BENAR atau SALAH: "Jika dipilih satu peserta secara acak dari keseluruhan peserta yang bebas penalti, peluang ia berasal dari jalur Lembah Barat adalah lebih dari 35%."',
        options: ['Benar', 'Salah'],
        correctIndices: [1],
        explanation:
          'Hutan Timur bebas penalti = 75% × 120 = 90 orang. Lembah Barat bebas penalti = 50% × 80 = 40 orang. Total bebas penalti = 130 orang. Peluang bersyarat dari Lembah Barat = 40 / 130 ≈ 30,77% (< 35%). Jadi pernyataan SALAH.',
      },
      {
        id: 'q-b4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Model Pertumbuhan Populasi & Kapasitas Daya Dukung',
        stimulus:
          'Sebuah taman nasional mencatat populasi rusa awalnya 120 ekor. Tanpa predator, populasi bertambah 25% setiap tahun. Namun kapasitas daya dukung maksimal padang rumput adalah 220 ekor; di atas angka itu tingkat kematian melonjak sehingga pertumbuhan bersih berhenti.',
        prompt:
          'Pada tahun ke berapa setelah pencatatan awal populasi rusa untuk pertama kalinya menyentuh atau melampaui batas daya dukung 220 ekor?',
        options: [
          'Tahun ke-3',
          'Tahun ke-2',
          'Tahun ke-4',
          'Tahun ke-5',
          'Tahun ke-1',
        ],
        correctIndices: [0],
        explanation:
          'Tahun 0 = 120. Tahun 1 = 120 × 1,25 = 150. Tahun 2 = 150 × 1,25 = 187,5 (≈188). Tahun 3 = 187,5 × 1,25 = 234,375 (melampaui batas 220 ekor untuk pertama kalinya pada tahun ke-3).',
      },
      {
        id: 'q-b5',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Analisis Rasio & Campuran Larutan',
        stimulus:
          'Laboratorium memiliki dua wadah larutan nutrisi:\n• Wadah X: 400 mL dengan konsentrasi zat hara 15%.\n• Wadah Y: 600 mL dengan konsentrasi zat hara 25%.',
        prompt:
          'Pilih SEMUA pernyataan yang tepat jika seluruh isi Wadah X dan Wadah Y dicampurkan!',
        options: [
          'Volume total larutan campuran menjadi 1.000 mL.',
          'Total kandungan zat hara murni dalam campuran adalah 210 mL.',
          'Konsentrasi akhir larutan campuran adalah 21%.',
          'Konsentrasi akhir larutan campuran tepat berada di tengah-tengah yaitu 20%.',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'Zat hara X = 15% × 400 = 60 mL. Zat hara Y = 25% × 600 = 150 mL. Total zat hara = 210 mL dalam total 1.000 mL → Konsentrasi akhir = 210/1.000 = 21% (bukan rata-rata sederhana 20% karena volumenya berbeda).',
      },
      {
        id: 'q-b6',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Logika Penjadwalan Proyek',
        stimulus:
          'Tim ekspedisi menyusun 5 pos kerja berurutan dan paralel:\n• Pos A (3 hari) harus selesai sebelum B dan C.\n• Pos B (5 hari) dan Pos C (2 hari) dapat berjalan paralel setelah A selesai.\n• Pos D (4 hari) hanya bisa dimulai setelah B DAN C keduanya selesai.\n• Pos E (2 hari) dimulai setelah C selesai.',
        prompt:
          'Berapa hari waktu tercepat (jalur kritis) agar SELURUH pos kerja selesai dilaksanakan?',
        options: ['12 hari', '10 hari', '14 hari', '16 hari', '11 hari'],
        correctIndices: [0],
        explanation:
          'Jalur menuju D: A (3) + max(B=5, C=2) + D (4) = 3 + 5 + 4 = 12 hari. Jalur menuju E: A (3) + C (2) + E (2) = 7 hari. Karena semua pos harus selesai, durasi minimum ditentukan oleh jalur kritis = 12 hari.',
      },
    ],
  },
  {
    id: 'pkg-c',
    code: 'PKT-C',
    title: 'Ekspedisi Nusantara: Sintesis Kritis & Kebijakan (Set C)',
    targetGrade: 'XII',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 6,
    questions: [
      {
        id: 'q-c1',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Evaluasi Kebijakan Transportasi Publik',
        stimulus:
          'Teks 1: Pemerintah kota mewajibkan perluasan jalur sepeda sepanjang 40 km dengan mengurangi 1 lajur kendaraan bermotor demi menekan emisi karbon.\nTeks 2: Survei menunjukkan 82% komuter bekerja di radius >15 km dari pusat kota tanpa koneksi kereta komuter maupun bus pengumpan yang memadai di pinggiran.',
        prompt:
          'Manakah kritik evaluatif paling tajam yang muncul jika kedua teks tersebut disandingkan?',
        options: [
          'Kebijakan jalur sepeda berisiko menimbulkan kemacetan lebih parah tanpa menurunkan emisi signifikan karena jarak tempuh mayoritas komuter melampaui jangkauan ideal bersepeda dan belum ditopang angkutan umum massal.',
          'Sepeda adalah moda transportasi yang menghasilkan emisi karbon lebih tinggi daripada mobil listrik.',
          'Seluruh komuter yang tinggal di radius >15 km pasti bersedia beralih bersepeda jika jalur diperpanjang.',
          'Pengurangan lajur kendaraan bermotor akan otomatis menghilangkan kebutuhan akan bus pengumpan.',
          'Survei Teks 2 membuktikan bahwa jalur sepeda hanya bermanfaat di kota tanpa penduduk.',
        ],
        correctIndices: [0],
        explanation:
          'Integrasi kedua teks menyingkap kesenjangan kebijakan: jarak komuter (>15 km) terlalu jauh untuk sepeda harian dan tidak tersedia angkutan pengumpan. Mengurangi lajur tanpa alternatif massal yang realistis justru berpotensi memperparah kemacetan.',
      },
      {
        id: 'q-c2',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Deteksi Asumsi & Sesat Pikir',
        stimulus:
          'Kutipan Opini: "Sejak perpustakaan digital kota diluncurkan tahun lalu, nilai rata-rata ujian sekolah di kota ini meningkat 6 poin. Jelas sekali bahwa membaca e-book di perpustakaan digital secara langsung menaikkan kemampuan akademik siswa."',
        prompt:
          'Pilih SEMUA kelemahan logika atau asumsi tersembunyi yang terdapat dalam argumen opini tersebut!',
        options: [
          'Mengabaikan faktor pengganggu lain (seperti perubahan kurikulum, jam belajar tambahan, atau tingkat kesulitan soal yang berbeda).',
          'Mengasumsikan korelasi waktu kejadian ("sejak diluncurkan") otomatis berarti hubungan sebab-akibat langsung (post hoc fallacy).',
          'Tidak menyajikan data apakah siswa yang nilainya naik benar-benar mengakses perpustakaan digital tersebut.',
          'Menunjukkan secara mutlak bahwa buku cetak tidak lagi dibaca oleh siswa di seluruh Indonesia.',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'Argumen tersebut terjebak pada kesesatan "post hoc ergo propter hoc" (setelah A maka disebabkan A) tanpa mengontrol variabel lain dan tanpa membuktikan keterpaparan siswa terhadap perpustakaan digital.',
      },
      {
        id: 'q-c3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Penalaran Deduktif & Kontraposisi',
        stimulus:
          'Aturan Beasiswa Ekspedisi: "Seorang kandidat berhak melaju ke tahap wawancara HANYA JIKA ia lolos verifikasi esai riset DAN memiliki surat rekomendasi pembina."',
        prompt:
          'Tentukan BENAR atau SALAH simpulan berikut: "Jika Rina lolos verifikasi esai riset dan memiliki surat rekomendasi pembina, maka ia pasti melaju ke tahap wawancara."',
        options: ['Benar', 'Salah'],
        correctIndices: [1],
        explanation:
          'Perhatikan kata "HANYA JIKA" (syarat perlu, bukan syarat cukup). "Maju wawancara → (Esai ∧ Rekomendasi)". Jika syarat terpenuhi, belum tentu ia pasti maju wawancara (bisa saja ada seleksi kuota atau nilai minimum lain). Jadi simpulan SALAH.',
      },
      {
        id: 'q-c4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Sintesis Solusi Transisi Energi Desa',
        stimulus:
          'Desa Wae Rebo dan wilayah pegunungan terpencil menghadapi ketergantungan generator diesel berbiaya mahal (Rp4.500/kWh). Wilayah ini memiliki aliran sungai berdebit stabil sepanjang tahun dan tradisi gotong royong adat yang kuat, namun minim teknisi kelistrikan formal.',
        prompt:
          'Model solusi teknologi-sosial manakah yang paling komprehensif untuk kemandirian energi jangka panjang di desa tersebut?',
        options: [
          'Membangun Pembangkit Listrik Tenaga Mikrohidro (PLTMH) yang dikelola koperasi warga disertai pelatihan intensif kader teknisi lokal desa.',
          'Memberikan subsidi bahan bakar solar gratis selamanya tanpa mengubah pembangkit diesel.',
          'Membangun jaringan kabel tegangan tinggi menembus hutan lindung sepanjang 120 km dengan biaya triliunan rupiah.',
          'Memasang turbin angin lepas pantai di puncak gunung berhutan lebat.',
          'Menyerahkan pengelolaan penuh kepada kontraktor luar tanpa melatih warga setempat.',
        ],
        correctIndices: [0],
        explanation:
          'PLTMH memanfaatkan potensi sungai berdebit stabil sepanjang tahun, sementara pengelolaan berbasis koperasi adat + pelatihan kader teknisi lokal menjawab kelemahan ketiadaan teknisi dan menjamin keberlanjutan.',
      },
      {
        id: 'q-c5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Evaluasi Dampak AI & Otomasi Industri',
        stimulus:
          'Laporan Ekonomi: Otomasi gudang meningkatkan kecepatan pemrosesan paket hingga 300%, namun memangkas 40% tenaga kerja sortir manual. Di sisi lain, muncul kebutuhan baru untuk teknisi pemeliharaan sensor dan analis rantai pasok dengan syarat sertifikasi digital.',
        prompt:
          'Pilih SEMUA rekomendasi strategis yang paling tepat untuk meminimalkan kesenjangan ketenagakerjaan akibat transisi tersebut!',
        options: [
          'Menyelenggarakan program alih keterampilan (reskilling) bersubsidi bagi pekerja sortir menuju peran pemeliharaan sensor dan logistik digital.',
          'Membentuk skema kemitraan industri–sekolah kejuruan agar kurikulum sesuai kebutuhan analis rantai pasok.',
          'Memanfaatkan sebagian efisiensi biaya perusahaan untuk dana transisi dan sertifikasi pekerja terdampak.',
          'Melarang seluruh penggunaan teknologi otomatisasi dan perangkat lunak di sektor logistik.',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'Melarang teknologi akan melumpuhkan daya saing; pendekatan C5-C6 yang berimbang adalah mengonversi potensi pengangguran struktural melalui reskilling, sinkronisasi kurikulum vokasi, dan alokasi dana transisi.',
      },
      {
        id: 'q-c6',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Memperkuat Argumen Riset Bahasa Daerah',
        stimulus:
          'Klaim Peneliti: "Penurunan penutur aktif bahasa daerah di kalangan remaja perkotaan bukan disebabkan oleh kurangnya kebanggaan budaya, melainkan minimnya ruang penggunaan bahasa daerah dalam media hiburan dan interaksi digital sehari-hari."',
        prompt:
          'Fakta empiris manakah yang PALING KUAT mendukung klaim peneliti tersebut?',
        options: [
          'Ketika konten komedi, gim, dan siniar berbahasa daerah viral di media sosial, penggunaan kosakata bahasa daerah oleh remaja kota meningkat 4 kali lipat meski di sekolah tidak ada tambahan jam pelajaran.',
          'Remaja kota rata-rata menghabiskan 4 jam per hari mengakses gawai dan internet.',
          'Buku kamus cetak bahasa daerah sudah tersedia di perpustakaan daerah sejak tahun 1998.',
          'Sebagian besar orang tua di pedesaan masih menggunakan bahasa daerah di rumah.',
          'Harga kuota internet di perkotaan lebih terjangkau dibandingkan di daerah pegunungan.',
        ],
        correctIndices: [0],
        explanation:
          'Opsi A membuktikan mekanisme langsung yang diklaim peneliti: begitu ruang media hiburan & digital berbahasa daerah hadir, remaja aktif memakainya tanpa perubahan faktor lain.',
      },
    ],
  },
];

// Fix q-b1 explanation cleanly so it's 100% mathematically airtight:
// Wait: let's double check q-b1 in SEED_PACKAGES above:
// 3 Kayu (3*4=12) + 2 Fiber (2*7=14) = 26 ton, 5 trip, cost = 3*1.2M + 2*1.8M = 7.2M!
// Wait, in options[0] we had 'Rp6.600.000' and correctIndices: [0], while 7.2M was options[2]! Let's fix q-b1 right here so options[0] or correctIndices matches Rp7.200.000 accurately!

SEED_PACKAGES[1].questions[0] = {
  id: 'q-b1',
  type: 'PG',
  cognitiveLevel: 'C4',
  topic: 'Optimasi Distribusi Logistik Pulau',
  stimulus:
    'Koperasi mengirim bantuan ke pulau terluar menggunakan dua tipe perahu:\n• Perahu Kayu: Kapasitas tepat 4 ton, biaya Rp1.200.000/trip.\n• Perahu Fiber: Kapasitas tepat 7 ton, biaya Rp1.800.000/trip.\nTotal logistik yang wajib diangkut tepat 26 ton dalam maksimal 5 trip perjalanan (setiap perahu yang berangkat harus terisi penuh sesuai kapasitas agar stabil di laut).',
  prompt:
    'Berapa total biaya yang diperlukan untuk mengangkut tepat 26 ton logistik tersebut?',
  options: [
    'Rp7.200.000',
    'Rp6.600.000',
    'Rp6.900.000',
    'Rp7.800.000',
    'Rp6.000.000',
  ],
  correctIndices: [0],
  explanation:
    'Misalkan x = jumlah trip Perahu Kayu dan y = jumlah trip Perahu Fiber. Persamaan muatan penuh: 4x + 7y = 26 dengan x, y bilangan cacah dan x + y <= 5. Satu-satunya solusi bilangan bulat non-negatif adalah x = 3 (12 ton) dan y = 2 (14 ton), total 5 trip. Biaya total = 3(Rp1.200.000) + 2(Rp1.800.000) = Rp3.600.000 + Rp3.600.000 = Rp7.200.000.',
};

export const SEED_SETTINGS: ExamSettings = {
  durationMinutes: 45,
  scheduleEnabled: false,
  startTime: '07:00',
  endTime: '17:00',
  hardCutoff: true,
  gamePolicy: 'free',
  webhookUrl: '',
};

export const SEED_ACCOUNTS: TeacherAccount[] = [
  {
    id: 'adm-super',
    username: 'admin',
    passwordHash: simpleHash('@admin2026'),
    fullName: 'Super Admin Utama',
    role: 'superadmin',
  },
  {
    id: 'adm-guru-1',
    username: 'guru.nusa',
    passwordHash: simpleHash('guru2026'),
    fullName: 'Ibu Ratna Sari, M.Pd.',
    role: 'guru',
  },
];

export const SEED_RESULTS: ExamResult[] = [
  {
    id: 'res-seed-1',
    nis: '240102',
    nisn: '0081001002',
    studentName: 'Nadia Kusuma Putri',
    grade: 'X',
    absentNo: '02',
    packageId: 'pkg-a',
    packageCode: 'PKT-A',
    packageTitle: 'Ekspedisi Nusantara: Literasi Sains & Penalaran Data (Set A)',
    gameMode: 'platformer',
    score: 83,
    correctCount: 5,
    wrongCount: 1,
    totalQuestions: 6,
    durationUsedSeconds: 740,
    status: 'TUNTAS',
    completedAt: '2026-11-28T09:25:00.000Z',
    answers: [],
  },
  {
    id: 'res-seed-2',
    nis: '230202',
    nisn: '0072002002',
    studentName: 'Bagas Mahendra Putra',
    grade: 'XI',
    absentNo: '05',
    packageId: 'pkg-b',
    packageCode: 'PKT-B',
    packageTitle: 'Ekspedisi Nusantara: Penalaran Kuantitatif & Logika (Set B)',
    gameMode: 'slingshot',
    score: 67,
    correctCount: 4,
    wrongCount: 2,
    totalQuestions: 6,
    durationUsedSeconds: 912,
    status: 'REMEDIAL',
    completedAt: '2026-11-29T10:42:00.000Z',
    answers: [],
  },
];
