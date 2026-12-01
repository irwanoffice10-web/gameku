import { QuestionPackage } from '../types';

export const SOSIOLOGI_XI_PACKAGES: QuestionPackage[] = [
  // ========================== PAKET 1 ==========================
  {
    id: 'pkg-xi-1',
    code: 'PKT-XI-1',
    title: 'PSAS Sosiologi Kelas XI — Paket 1',
    targetGrade: 'XI',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 40,
    questions: [
      {
        id: 'xi1-pg-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Permasalahan Sosial — Faktor Ekonomi & Struktural',
        stimulus:
          'Fenomena meningkatnya angka pengangguran terdidik di kawasan perkotaan memicu kerentanan sosial yang cukup serius di kalangan generasi muda saat ini. Pemerintah daerah mencatat bahwa ketidaksesuaian antara kompetensi lulusan perguruan tinggi dengan kebutuhan industri menjadi pemicu utama rendahnya serapan tenaga kerja lokal. Akibatnya, sebagian kelompok usia produktif mengalami tekanan psikologis serta penurunan taraf kesejahteraan ekonomi dalam jangka waktu yang relatif panjang.',
        prompt:
          'Berdasarkan deskripsi kondisi sosiologis tersebut, faktor utama yang melatarbelakangi munculnya permasalahan sosial di tengah masyarakat perkotaan adalah?',
        options: [
          'Ketidakseimbangan struktural antara kualitas sumber daya manusia dengan ketersediaan lapangan pekerjaan yang mengakibatkan tingginya angka pengangguran terdidik di wilayah perkotaan.',
          'Kegagalan lembaga pendidikan tinggi dalam menanamkan nilai-nilai moralitas tradisional kepada para mahasiswa sehingga mereka enggan bekerja pada sektor informal di perkotaan.',
          'Rendahnya motivasi kerja generasi muda perkotaan yang lebih memilih bergantung pada bantuan sosial pemerintah dibandingkan mengembangkan keterampilan kewirausahaan secara mandiri.',
          'Ketidakmerataan pembangunan infrastruktur fisik antara wilayah pedesaan dan perkotaan yang mendorong terjadinya arus urbanisasi secara besar-besaran setiap tahunnya.',
          'Perubahan pola konsumsi masyarakat modern yang cenderung mengutamakan gaya hidup mewah meskipun tidak diimbangi dengan peningkatan pendapatan per kapita secara signifikan.',
        ],
        correctIndices: [0],
        explanation:
          'Faktor ekonomi & struktural terjadi akibat ketidaksesuaian kompetensi lulusan dengan kebutuhan pasar kerja.',
      },
      {
        id: 'xi1-pg-2',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Karakteristik Permasalahan Sosial',
        stimulus:
          'Perhatikan data statistik berikut!\nData Laporan Kesejahteraan Masyarakat Kota X (Tahun 2025):\n• Persentase penduduk miskin: 14,2% (meningkat 2,1% dari tahun sebelumnya)\n• Tingkat putus sekolah jenjang SMA: 8,5%\n• Kasus kriminalitas jalanan (pencurian & perampasan): meningkat 18%\n• Akses layanan kesehatan dasar yang belum terjangkau: 11,4%',
        prompt:
          'Berdasarkan keterkaitan antarindikator dalam data laporan kesejahteraan sosial tersebut, kesimpulan sosiologis yang paling tepat mengenai karakteristik permasalahan sosial adalah?',
        options: [
          'Setiap permasalahan sosial memiliki hubungan kausalitas yang kompleks sehingga kemiskinan sering kali memicu munculnya berbagai persoalan sosial turunan lainnya di masyarakat.',
          'Tingkat kriminalitas jalanan di suatu wilayah perkotaan hanya dipengaruhi oleh lemahnya pengawasan aparat penegak hukum tanpa berkaitan dengan kondisi ekonomi warga.',
          'Masalah putus sekolah pada jenjang pendidikan menengah atas merupakan satu-satunya faktor penentu yang menyebabkan meningkatnya persentase penduduk miskin di daerah tersebut.',
          'Keterbatasan akses layanan kesehatan dasar bagi masyarakat berpenghasilan rendah tidak memiliki korelasi langsung terhadap penurunan produktivitas ekonomi suatu wilayah perkotaan.',
          'Permasalahan sosial yang terjadi di masyarakat perkotaan bersifat berdiri sendiri sehingga penyelesaiannya cukup dilakukan melalui satu kebijakan tunggal dari pemerintah daerah.',
        ],
        correctIndices: [0],
        explanation:
          'Permasalahan sosial bersifat saling berkaitan/kausalitas antarindikator kemiskinan, pendidikan, kesehatan, dan kriminalitas.',
      },
      {
        id: 'xi1-pg-3',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Latent Social Problem',
        stimulus:
          'Pembangunan kawasan industri terpadu di pinggiran kota awalnya bertujuan meningkatkan pertumbuhan ekonomi daerah serta membuka lapangan pekerjaan baru bagi warga sekitar. Namun dalam pelaksanaannya, alih fungsi lahan pertanian subur menjadi pabrik mengakibatkan hilangnya mata pencaharian petani tradisional serta munculnya pencemaran limbah cair di sungai. Kondisi ini menimbulkan keresahan mendalam di tengah masyarakat yang sebelumnya hidup rukun dan menggantungkan kebutuhan hidupnya pada sektor agraris.',
        prompt:
          'Menurut teori sosiologi mengenai jenis permasalahan sosial, dampak pencemaran sungai dan hilangnya lahan pertanian akibat pembangunan industri tersebut dikategorikan sebagai?',
        options: [
          'Latent social problem, yakni kondisi merugikan yang muncul di luar tujuan awal perencanaan pembangunan serta belum disadari sepenuhnya oleh para perancang kebijakan.',
          'Manifest social problem, yakni persoalan sosial yang secara nyata telah diperhitungkan sejak awal proses perencanaan dan langsung ditangani oleh pemerintah setempat.',
          'Cultural lag, yakni ketertinggalan unsur kebudayaan nonmaterial masyarakat agraris dalam menyesuaikan diri terhadap kemajuan teknologi industri yang berkembang sangat pesat.',
          'Social disorganization, yakni memudarnya seluruh norma dan nilai sosial tradisional secara total akibat masuknya investasi modal asing ke wilayah pedesaan.',
          'Relative deprivation, yakni perasaan terampasnya hak-hak ekonomi warga lokal ketika membandingkan tingkat kesejahteraan mereka dengan para pekerja pendatang dari luar daerah.',
        ],
        correctIndices: [0],
        explanation:
          'Latent social problem muncul di luar kesadaran atau tujuan awal perencanaan pembangunan.',
      },
      {
        id: 'xi1-pg-4',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Manifest Social Problem',
        stimulus:
          'Maraknya praktik judi daring (online) di kalangan pelajar dan pekerja informal telah menimbulkan kerugian finansial hingga keretakan hubungan rumah tangga di berbagai daerah. Para pelaku sering kali terjebak dalam lingkaran utang pinjaman ilegal yang berujung pada tindakan kriminal demi melunasi kewajiban pembayaran mereka. Fenomena ini menjadi sorotan publik secara luas karena dampaknya yang merusak sendi-sendi ketahanan ekonomi keluarga maupun stabilitas keamanan lingkungan.',
        prompt:
          'Alasan utama fenomena maraknya praktik judi daring tersebut digolongkan sebagai manifest social problem dalam kajian sosiologi adalah karena kondisi tersebut?',
        options: [
          'Bertentangan secara nyata dengan nilai serta norma hukum yang berlaku sehingga menimbulkan keresahan publik dan menuntut tindakan perbaikan secara langsung.',
          'Muncul secara tersembunyi di balik kemajuan teknologi informasi tanpa pernah disadari dampak negatifnya oleh masyarakat luas maupun aparat penegak hukum.',
          'Hanya dialami oleh segelintir individu yang memiliki kecenderungan menyimpang secara psikologis sehingga tidak memengaruhi struktur sosial masyarakat secara keseluruhan.',
          'Merupakan konsekuensi logis dari kebebasan bertransaksi di era digital yang tidak perlu diatur melalui regulasi pemerintah maupun sanksi sosial masyarakat.',
          'Terjadi akibat rendahnya tingkat literasi keuangan masyarakat pedesaan yang belum terbiasa menggunakan layanan perbankan digital secara aman dan bertanggung jawab.',
        ],
        correctIndices: [0],
        explanation:
          'Manifest social problem bertentangan secara nyata dengan norma hukum/sosial dan langsung meresahkan publik.',
      },
      {
        id: 'xi1-pg-5',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Mengatasi Permasalahan Sosial',
        stimulus:
          'Perhatikan tabel berikut!\n| Program Penanganan Sosial | Bentuk Kegiatan Utama | Sasaran Program |\n| --- | --- | --- |\n| Program A | Penyuluhan bahaya narkotika dan literasi digital | Pelajar tingkat SMP dan SMA |\n| Program B | Razia tempat hiburan malam dan penyitaan barang ilegal | Pengedar dan pengguna narkotika |\n| Program C | Pelatihan keterampilan kerja dan pendampingan psikologis | Mantan warga binaan pemasyarakatan |',
        prompt:
          'Berdasarkan klasifikasi upaya mengatasi permasalahan sosial pada tabel di atas, urutan jenis pengendalian sosial yang tepat untuk Program A, B, dan C adalah?',
        options: [
          'Program A merupakan upaya preventif, Program B merupakan upaya represif yang bersifat koersif, dan Program C merupakan upaya rehabilitasi sosial.',
          'Program A merupakan upaya persuasif, Program B merupakan upaya rehabilitasi sosial, dan Program C merupakan upaya preventif bagi generasi muda.',
          'Program A merupakan upaya represif, Program B merupakan upaya preventif terpadu, dan Program C merupakan upaya koersif bagi pelanggar hukum.',
          'Program A merupakan upaya rehabilitasi, Program B merupakan upaya persuasif lunak, dan Program C merupakan upaya preventif di lingkungan sekolah.',
          'Program A merupakan upaya koersif, Program B merupakan upaya rehabilitasi sosial, dan Program C merupakan upaya represif pasca-tindak pidana.',
        ],
        correctIndices: [0],
        explanation:
          'Penyuluhan = preventif; razia/penyitaan = represif-koersif; pelatihan mantan warga binaan = rehabilitasi.',
      },
      {
        id: 'xi1-pg-6',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Persuasif',
        stimulus:
          'Dinas Sosial bersama tokoh masyarakat setempat melakukan pendekatan dialogis kepada para pedagang kaki lima yang berjualan di atas trotoar jalan protokol. Melalui forum musyawarah yang terbuka, pemerintah menjelaskan fungsi fasilitas umum bagi pejalan kaki sekaligus menawarkan lokasi relokasi pasar yang lebih tertata dan strategis. Para pedagang akhirnya bersedia pindah secara sukarela tanpa adanya gesekan fisik maupun tindakan pembongkaran paksa oleh petugas ketertiban umum.',
        prompt:
          'Strategi penyelesaian permasalahan tata ruang kota yang diterapkan oleh pemerintah daerah bersama tokoh masyarakat dalam kasus tersebut mencerminkan bentuk upaya?',
        options: [
          'Persuasif, karena mengedepankan imbauan, dialog terbuka, serta ajakan rasional agar masyarakat mematuhi aturan tanpa menggunakan paksaan atau kekerasan fisik.',
          'Koersif, karena melibatkan aparat penegak peraturan daerah untuk memindahkan para pedagang secara tegas demi mengembalikan fungsi utama trotoar jalan.',
          'Rehabilitatif, karena berupaya memulihkan kembali kondisi ekonomi para pedagang kaki lima yang mengalami kerugian akibat penertiban kawasan jalan protokol.',
          'Represif, karena menjatuhkan sanksi administratif secara langsung kepada para pedagang yang terbukti melanggar ketentuan ketertiban umum di ruang publik.',
          'Preventif, karena dilakukan jauh sebelum para pedagang mulai memanfaatkan area trotoar jalan protokol sebagai lokasi berjualan sehari-hari.',
        ],
        correctIndices: [0],
        explanation:
          'Dialog terbuka dan ajakan sukarela tanpa paksaan merupakan ciri upaya persuasif.',
      },
      {
        id: 'xi1-pg-7',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Koersif',
        stimulus:
          'Setelah berulang kali diberikan surat peringatan dan teguran lisan, sekelompok pengelola pabrik tekstil tetap membuang limbah bahan berbahaya dan beracun langsung ke aliran sungai. Akibatnya, ekosistem perairan rusak parah dan ribuan warga mengalami gangguan kesehatan kulit serta kesulitan mendapatkan pasokan air bersih. Pemerintah akhirnya menyegel area pabrik, mencabut izin operasional perusahaan, serta memproses pemilik pabrik ke jalur hukum pidana lingkungan hidup.',
        prompt:
          'Tindakan tegas pemerintah dalam menyegel pabrik dan mencabut izin operasional perusahaan tersebut merupakan penerapan upaya mengatasi permasalahan sosial yang bersifat?',
        options: [
          'Koersif, karena menggunakan kewenangan hukum dan paksaan resmi untuk menghentikan pelanggaran berat setelah imbauan persuasif tidak lagi diindahkan pelaku.',
          'Preventif, karena bertujuan memberikan edukasi kepada para pengusaha tekstil lain agar mengelola instalasi pengolahan air limbah sesuai standar baku mutu.',
          'Persuasif, karena pemerintah berupaya meyakinkan pemilik perusahaan melalui sanksi administratif agar bersedia memperbaiki kerusakan ekosistem sungai secara sukarela.',
          'Rehabilitatif, karena fokus utama tindakan pemerintah adalah memulihkan kondisi kesehatan warga masyarakat yang terdampak pencemaran limbah industri tekstil.',
          'Kompromis, karena pemerintah memberikan kesempatan terakhir bagi perusahaan untuk tetap beroperasi sambil menyelesaikan proses hukum di pengadilan lingkungan.',
        ],
        correctIndices: [0],
        explanation:
          'Penyegelan paksa dan pencabutan izin merupakan tindakan koersif/paksaan hukum.',
      },
      {
        id: 'xi1-pg-8',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Rehabilitasi',
        stimulus:
          'Seorang remaja yang sempat terjerumus dalam pergaulan bebas dan penyalahgunaan zat adiktif ditempatkan di sebuah panti sosial milik pemerintah selama enam bulan. Di tempat tersebut, ia mendapatkan terapi pemulihan fisik, bimbingan konseling keagamaan, serta pelatihan keterampilan otomotif untuk bekal masa depannya. Setelah dinyatakan pulih secara medis dan mental, remaja tersebut dikembalikan kepada keluarganya agar dapat kembali berperan positif di tengah masyarakat.',
        prompt:
          'Tujuan sosiologis utama dari rangkaian program pembinaan yang dijalani oleh remaja di dalam panti sosial tersebut adalah melakukan upaya?',
        options: [
          'Rehabilitasi, yakni memulihkan kondisi fisik, psikologis, dan sosial individu agar mampu kembali menjalankan fungsi sosialnya secara normal di masyarakat.',
          'Preventif, yakni mencegah penyebaran pengaruh pergaulan bebas di kalangan teman sebaya melalui pengisolasian pelaku penyimpangan sosial di panti khusus.',
          'Represif, yakni memberikan efek jera yang maksimal kepada pelaku penyimpangan melalui pembatasan kebebasan bergerak selama kurun waktu tertentu.',
          'Koersif, yakni memaksa individu untuk meninggalkan kebiasaan buruknya melalui penerapan disiplin ketat dan hukuman fisik di dalam lembaga pembinaan.',
          'Persuasif, yakni mengajak individu untuk menyadari kesalahan masa lalunya melalui diskusi kelompok tanpa disertai intervensi medis maupun pelatihan kerja.',
        ],
        correctIndices: [0],
        explanation:
          'Pemulihan fisik, mental, dan sosial di panti sosial agar kembali berfungsi normal adalah rehabilitasi.',
      },
      {
        id: 'xi1-pg-9',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Permasalahan Sosial — Ekonomi',
        stimulus:
          'Ketimpangan distribusi pendapatan antara kelompok pemilik modal besar dengan buruh pabrik di sebuah kawasan industri memicu ketegangan hubungan industrial yang berkepanjangan. Para buruh merasa bahwa kenaikan upah minimum tahunan tidak sebanding dengan lonjakan keuntungan perusahaan serta tingginya biaya kebutuhan hidup pokok. Ketidakpuasan yang terpendam ini perlahan menciptakan polarisasi sosial antara kelas pekerja dengan pihak manajemen perusahaan.',
        prompt:
          'Faktor penyebab munculnya permasalahan sosial berupa ketimpangan kesejahteraan dalam hubungan industrial pada ilustrasi tersebut bersumber dari aspek?',
        options: [
          'Ekonomi, yakni ketidakmerataan akses terhadap sumber daya finansial dan distribusi hasil produksi yang menimbulkan kesenjangan standar hidup antarkelompok.',
          'Biologis, yakni perbedaan kapasitas fisik dan tingkat kesehatan antara kelompok buruh pabrik dengan jajaran manajemen dalam menjalankan aktivitas kerja.',
          'Psikologis, yakni tekanan mental yang dialami para pekerja akibat tuntutan target produksi perusahaan yang semakin meningkat setiap tahunnya.',
          'Kebudayaan, yakni benturan nilai-nilai etos kerja tradisional yang dianut buruh lokal dengan sistem manajemen modern yang diterapkan oleh perusahaan.',
          'Geografis, yakni keterbatasan sumber daya alam di sekitar kawasan industri yang menghambat upaya peningkatan kesejahteraan masyarakat pekerja secara merata.',
        ],
        correctIndices: [0],
        explanation:
          'Ketimpangan upah dan distribusi hasil produksi bersumber dari faktor ekonomi.',
      },
      {
        id: 'xi1-pg-10',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Biologis dan Kebudayaan',
        stimulus:
          'Penyebaran wabah penyakit menular di sebuah permukiman padat penduduk diperparah oleh buruknya sistem sanitasi lingkungan serta rendahnya kesadaran warga terhadap pola hidup bersih. Banyak warga yang masih membuang sampah rumah tangga ke saluran drainase sehingga menyumbat aliran air dan menciptakan genangan kotor. Kondisi ini menyebabkan tingginya angka kesakitan warga yang berdampak langsung pada menurunnya produktivitas kerja kepala keluarga.',
        prompt:
          'Keterkaitan antara faktor biologis dan faktor kebudayaan yang memicu munculnya permasalahan sosial di permukiman padat penduduk tersebut adalah?',
        options: [
          'Munculnya agen penyakit menular yang diperburuk oleh kebiasaan masyarakat dalam mengabaikan kebersihan sanitasi lingkungan tempat tinggal mereka sehari-hari.',
          'Keterbatasan anggaran pemerintah daerah dalam membangun fasilitas kesehatan modern yang diimbangi dengan tingginya tingkat kelahiran penduduk di kawasan padat.',
          'Rendahnya tingkat pendidikan formal warga permukiman kumuh yang menyebabkan mereka tidak mampu memahami informasi medis mengenai pencegahan penyakit menular.',
          'Ketidakmampuan lembaga ekonomi lokal dalam menyediakan lapangan kerja layak sehingga warga terpaksa tinggal di kawasan permukiman dengan sanitasi buruk.',
          'Perubahan iklim ekstrem yang memicu banjir musiman serta merusak infrastruktur saluran drainase yang telah dibangun oleh pemerintah bersama warga setempat.',
        ],
        correctIndices: [0],
        explanation:
          'Faktor biologis berupa agen penyakit menular diperparah faktor kebudayaan berupa kebiasaan sanitasi buruk.',
      },
      {
        id: 'xi1-pg-11',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konsep Dasar Konflik Sosial',
        stimulus:
          'Dalam sebuah rapat organisasi kemahasiswaan, terjadi perdebatan sengit antara dua kubu mengenai arah kebijakan anggaran kegiatan tahunan. Kubu pertama menginginkan dana difokuskan pada kegiatan pengabdian masyarakat di desa tertinggal, sedangkan kubu kedua menuntut alokasi besar untuk kompetisi olahraga antarkampus. Masing-masing pihak bersikukuh mempertahankan argumennya dan berupaya mematahkan usulan lawan demi memenangkan pemungutan suara.',
        prompt:
          'Berdasarkan konsep dasar sosiologi, interaksi sosial yang terjadi antara kedua kubu mahasiswa dalam rapat organisasi tersebut dikategorikan sebagai konflik karena?',
        options: [
          'Adanya perbedaan kepentingan dan tujuan yang mendorong masing-masing pihak berusaha menyingkirkan atau mengalahkan usulan pihak lawan dalam mencapai keputusan.',
          'Terjadinya tindakan kekerasan fisik serta perusakan fasilitas kampus yang dilakukan oleh kedua kubu demi memaksakan kehendak dalam forum musyawarah.',
          'Munculnya rasa benci yang mendalam antaranggota organisasi sehingga merusak hubungan pertemanan mereka di luar kegiatan formal kemahasiswaan.',
          'Ketidakmampuan pimpinan rapat dalam memfasilitasi proses pemungutan suara secara demokratis sesuai dengan anggaran dasar dan anggaran rumah tangga organisasi.',
          'Adanya intervensi dari pihak eksternal kampus yang sengaja memecah belah persatuan mahasiswa melalui perbedaan alokasi anggaran kegiatan tahunan.',
        ],
        correctIndices: [0],
        explanation:
          'Konflik terjadi ketika pihak-pihak berusaha mencapai tujuan dengan menyingkirkan atau mematahkan argumen lawan.',
      },
      {
        id: 'xi1-pg-12',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Perbedaan Konflik dan Kekerasan',
        stimulus:
          'Perselisihan batas tanah warisan antara dua keluarga bertetangga awalnya hanya berupa adu mulut dan saling klaim kepemilikan secara lisan. Namun, situasi memanas ketika salah satu pihak secara sepihak merusak pagar pembatas dan mengancam keselamatan anggota keluarga lainnya menggunakan senjata tajam. Tindakan agresif tersebut mengakibatkan luka fisik serta menimbulkan trauma psikologis mendalam bagi seluruh penghuni rumah di sekitar lokasi kejadian.',
        prompt:
          'Perbedaan mendasar antara konflik sosial dan tindak kekerasan sebagaimana tergambarkan dalam perubahan eskalasi kasus perselisihan tanah tersebut adalah?',
        options: [
          'Konflik merupakan pertentangan kepentingan yang tidak selalu disertai serangan fisik, sedangkan kekerasan melibatkan tindakan agresif yang melukai fisik maupun psikis.',
          'Konflik selalu berakhir dengan kesepakatan damai melalui jalur hukum, sedangkan kekerasan merupakan bentuk penyelesaian masalah yang sah menurut adat istiadat.',
          'Konflik hanya terjadi pada kelompok masyarakat berpendidikan rendah, sedangkan kekerasan dapat muncul pada seluruh lapisan kelas sosial tanpa terkecuali.',
          'Konflik bersifat destruktif bagi keutuhan struktur sosial masyarakat, sedangkan kekerasan memiliki fungsi positif dalam mempercepat proses perubahan sosial.',
          'Konflik disebabkan oleh faktor perbedaan kebudayaan lokal, sedangkan kekerasan semata-mata dipicu oleh gangguan kepribadian individu yang bersifat bawaan.',
        ],
        correctIndices: [0],
        explanation:
          'Konflik adalah pertentangan kepentingan, sedangkan kekerasan melibatkan agresi yang melukai fisik/psikis.',
      },
      {
        id: 'xi1-pg-13',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Konflik — Perubahan Sosial Cepat',
        stimulus:
          'Proses modernisasi dan masuknya investasi pariwisata berskala internasional di sebuah pulau eksotis membawa perubahan gaya hidup yang sangat cepat bagi generasi muda setempat. Sementara itu, kelompok tetua adat berupaya keras mempertahankan aturan larangan pembangunan penginapan di kawasan situs sakral yang dianggap sebagai warisan leluhur. Perbedaan cara pandang ini memicu ketegangan terbuka antara kelompok pemuda yang pro-investasi dengan kelompok tetua adat yang menjaga tradisi.',
        prompt:
          'Faktor utama yang menyebabkan terjadinya konflik sosial antara generasi muda dengan kelompok tetua adat dalam ilustrasi tersebut adalah?',
        options: [
          'Perubahan sosial yang berlangsung terlalu cepat sehingga menimbulkan benturan nilai antara orientasi kemajuan ekonomi modern dengan pelestarian tradisi leluhur.',
          'Perbedaan latar belakang ras dan ciri-ciri fisik antara penduduk asli pulau dengan para investor asing yang datang membangun kawasan pariwisata.',
          'Ketimpangan distribusi keuntungan ekonomi dari sektor pariwisata yang hanya dinikmati oleh kelompok tetua adat tanpa melibatkan generasi muda setempat.',
          'Rendahnya tingkat pendidikan generasi muda sehingga mereka mudah terpengaruh oleh budaya konsumerisme yang dibawa oleh wisatawan mancanegara.',
          'Lemahnya peran pemerintah daerah dalam menetapkan batas wilayah administratif antara kawasan pengembangan pariwisata dengan zona cagar budaya adat.',
        ],
        correctIndices: [0],
        explanation:
          'Perubahan sosial yang cepat memicu benturan nilai antara modernitas pariwisata dengan tradisi adat.',
      },
      {
        id: 'xi1-pg-14',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Konflik — Perbedaan Kebudayaan & Sentimen Primordial',
        stimulus:
          'Menjelang pelaksanaan pemilihan kepala daerah, beredar berbagai unggahan di media sosial yang menyudutkan kelompok etnis dan agama tertentu demi meraih dukungan politik. Narasi provokatif tersebut memicu kecurigaan antarwarga yang sebelumnya hidup berdampingan secara harmonis dalam lingkungan permukiman yang majemuk. Akibatnya, interaksi sosial antarwarga menjadi kaku dan kegiatan gotong royong lingkungan terhenti sementara waktu karena menguatnya sentimen primordial.',
        prompt:
          'Faktor penyebab konflik sosial yang paling dominan memicu kerenggangan hubungan antarwarga pada fenomena menjelang pemilihan kepala daerah tersebut adalah?',
        options: [
          'Perbedaan latar belakang kebudayaan dan identitas kelompok yang dieksploitasi untuk kepentingan politik sehingga memicu menguatnya sentimen etnosentrisme di masyarakat.',
          'Kesenjangan tingkat kesejahteraan ekonomi antara pendatang dengan penduduk asli yang bersaing memperebutkan akses bantuan sosial dari pemerintah daerah.',
          'Perbedaan kepribadian individu dalam menyikapi kebebasan berpendapat di ruang digital selama masa kampanye pemilihan kepala daerah berlangsung.',
          'Kegagalan penyelenggara pemilihan umum dalam melakukan sosialisasi tata cara pemungutan suara kepada masyarakat di wilayah permukiman majemuk.',
          'Perubahan struktur demografi penduduk perkotaan akibat tingginya angka migrasi masuk yang tidak diimbangi dengan perluasan ruang interaksi publik.',
        ],
        correctIndices: [0],
        explanation:
          'Perbedaan kebudayaan/identitas primordial yang dipolitisasi memicu etnosentrisme dan kerenggangan sosial.',
      },
      {
        id: 'xi1-pg-15',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Klasifikasi Konflik Vertikal & Horizontal',
        stimulus:
          'Perhatikan tabel berikut!\n| Kasus Konflik | Pihak yang Terlibat | Isu Utama Pertentangan |\n| --- | --- | --- |\n| Kasus I | Serikat Pekerja vs Direksi Perusahaan | Tuntutan kenaikan upah dan jaminan kesehatan |\n| Kasus II | Warga Kelurahan A vs Warga Kelurahan B | Perebutan lahan parkir di area pasar tradisional |\n| Kasus III | Aliansi Mahasiswa vs Pemerintah Pusat | Penolakan rancangan undang-undang ketenagakerjaan |',
        prompt:
          'Berdasarkan kedudukan pihak-pihak yang bertikai dalam struktur sosial pada tabel di atas, klasifikasi bentuk konflik yang tepat adalah?',
        options: [
          'Kasus I dan Kasus III merupakan konflik vertikal karena melibatkan perbedaan hierarki kekuasaan, sedangkan Kasus II merupakan konflik horizontal.',
          'Kasus I dan Kasus II merupakan konflik horizontal karena terjadi di wilayah lokal, sedangkan Kasus III merupakan konflik vertikal berskala nasional.',
          'Kasus II dan Kasus III merupakan konflik vertikal karena berkaitan dengan kebijakan publik, sedangkan Kasus I merupakan konflik horizontal di sektor industri.',
          'Ketiga kasus tersebut merupakan bentuk konflik horizontal karena seluruh pihak memiliki kedudukan hukum yang setara di hadapan undang-undang.',
          'Ketiga kasus tersebut merupakan bentuk konflik vertikal karena dipicu oleh ketidakadilan distribusi sumber daya ekonomi di tengah masyarakat.',
        ],
        correctIndices: [0],
        explanation:
          'Kasus I & III melibatkan hierarki kekuasaan berbeda = vertikal; Kasus II antarwarga setara = horizontal.',
      },
      {
        id: 'xi1-pg-16',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Fungsional dan Konflik Ekonomi',
        stimulus:
          'Dalam sebuah perusahaan multinasional, divisi pemasaran menuntut penambahan anggaran promosi digital secara besar-besaran guna mendongkrak angka penjualan produk baru. Di sisi lain, divisi keuangan menolak usulan tersebut dan memilih mempertahankan kebijakan efisiensi anggaran demi menjaga stabilitas arus kas perusahaan. Kedua divisi tersebut saling berargumen dalam rapat koordinasi manajemen untuk membuktikan bahwa strategi mereka paling tepat bagi kemajuan perusahaan.',
        prompt:
          'Berdasarkan sifat dan bidang kehidupan yang menjadi sumber pertentangan, konflik antara divisi pemasaran dan divisi keuangan tersebut termasuk jenis?',
        options: [
          'Konflik fungsional dan konflik ekonomi, karena terjadi akibat perbedaan peran antarbagian dalam organisasi terkait pengelolaan sumber daya finansial.',
          'Konflik destruktif dan konflik politik, karena bertujuan menyingkirkan pimpinan divisi lawan demi memperebutkan jabatan strategis di dalam perusahaan.',
          'Konflik realistis dan konflik ideologis, karena didasari oleh perbedaan pandangan hidup yang tidak mungkin dipertemukan melalui musyawarah manajemen.',
          'Konflik nonrealistis dan konflik antarkelas, karena mencerminkan pertentangan antara kelompok pekerja lapangan dengan jajaran pemilik modal perusahaan.',
          'Konflik terbuka dan konflik rasial, karena melibatkan perbedaan latar belakang budaya kerja antara karyawan lokal dengan tenaga ahli asing.',
        ],
        correctIndices: [0],
        explanation:
          'Konflik fungsional dalam organisasi terkait pengelolaan anggaran/ekonomi perusahaan.',
      },
      {
        id: 'xi1-pg-17',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Nonrealistis & Kekerasan Psikologis-Fisik',
        stimulus:
          'Seorang karyawan swasta mengalami tekanan berat akibat perlakuan tidak adil dari atasannya di kantor, namun ia tidak berani melawan karena takut kehilangan pekerjaan. Setibanya di rumah, karyawan tersebut justru melampiaskan kemarahannya dengan membentak anggota keluarga serta merusak perabotan rumah tangga tanpa alasan yang jelas. Perilaku agresif tersebut menciptakan ketakutan dan tekanan mental bagi istri serta anak-anaknya di dalam lingkungan keluarga.',
        prompt:
          'Menurut teori sosiologi mengenai bentuk konflik dan kekerasan, tindakan pelampiasan kemarahan karyawan tersebut kepada keluarganya dikategorikan sebagai?',
        options: [
          'Konflik nonrealistis dan kekerasan psikologis serta fisik, karena kemarahan tidak diarahkan pada sumber masalah utama melainkan dialihkan kepada pihak yang lemah.',
          'Konflik realistis dan kekerasan struktural, karena dipicu oleh sistem pengupahan perusahaan yang tidak adil sehingga merugikan kesejahteraan keluarga karyawan.',
          'Konflik vertikal dan kekerasan kolektif, karena melibatkan perbedaan otoritas antara kepala keluarga dengan anggota keluarga lainnya di dalam rumah tangga.',
          'Konflik fungsional dan kekerasan simbolik, karena bertujuan menegakkan kedisiplinan serta kepatuhan anggota keluarga terhadap aturan yang berlaku di rumah.',
          'Konflik terbuka dan kekerasan kultural, karena merupakan bentuk pelampiasan emosi yang dianggap wajar dalam budaya patriarki di masyarakat tradisional.',
        ],
        correctIndices: [0],
        explanation:
          'Konflik nonrealistis mengalihkan kemarahan kepada sasaran pengganti yang lebih lemah.',
      },
      {
        id: 'xi1-pg-18',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Struktural',
        stimulus:
          'Di sebuah wilayah terpencil, masyarakat adat mengalami kesulitan mengakses layanan pendidikan berkualitas serta fasilitas kesehatan yang memadai selama puluhan tahun. Ketiadaan infrastruktur jalan dan minimnya alokasi anggaran pembangunan membuat angka kematian ibu melahirkan serta tingkat buta huruf di wilayah tersebut tetap tinggi. Kondisi ini berlangsung secara sistematis tanpa adanya pelaku kekerasan fisik secara langsung, namun merampas hak dasar warga untuk hidup sejahtera.',
        prompt:
          'Konsep kekerasan yang paling tepat untuk menjelaskan ketertinggalan akses pendidikan dan kesehatan yang dialami masyarakat adat tersebut adalah?',
        options: [
          'Kekerasan struktural, yakni bentuk ketidakadilan yang tertanam dalam sistem sosial, politik, dan ekonomi sehingga menghambat pemenuhan kebutuhan dasar manusia.',
          'Kekerasan langsung, yakni tindakan agresif yang dilakukan oleh aparat pemerintah secara sengaja untuk membatasi mobilitas warga di wilayah terpencil.',
          'Kekerasan kultural, yakni pembenaran terhadap tindakan diskriminasi sosial berdasarkan tradisi dan kepercayaan lokal yang dianut oleh masyarakat adat.',
          'Kekerasan horizontal, yakni pertentangan antarwarga masyarakat adat dalam memperebutkan bantuan pembangunan infrastruktur yang jumlahnya sangat terbatas.',
          'Kekerasan psikologis, yakni tekanan mental yang dirasakan masyarakat akibat merasa diabaikan oleh pemerintah pusat dalam perencanaan pembangunan nasional.',
        ],
        correctIndices: [0],
        explanation:
          'Kekerasan struktural terjadi secara sistematis melalui ketimpangan sistemik yang merampas hak dasar warga.',
      },
      {
        id: 'xi1-pg-19',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dampak Positif Konflik Sosial',
        stimulus:
          'Perselisihan antaranggota dalam sebuah koperasi desa terkait transparansi laporan keuangan awalnya memicu ketegangan dan saling curiga selama beberapa bulan. Namun, setelah dilakukan audit terbuka dan musyawarah anggota, seluruh pengurus sepakat memperbaiki sistem pencatatan keuangan serta memperketat pengawasan bersama. Pasca-penyelesaian masalah tersebut, kepercayaan antaranggota justru semakin menguat dan kinerja koperasi berkembang jauh lebih profesional dibandingkan sebelumnya.',
        prompt:
          'Berdasarkan ilustrasi dinamika koperasi desa tersebut, dampak positif atau fungsi konstruktif dari terjadinya konflik sosial di dalam kelompok adalah?',
        options: [
          'Mendorong terciptanya sistem tata kelola organisasi yang lebih transparan sekaligus memperkuat solidaritas internal setelah masalah berhasil diselesaikan bersama.',
          'Menghilangkan seluruh perbedaan pendapat di antara anggota koperasi sehingga keputusan pengurus tidak akan pernah lagi dikritik pada masa mendatang.',
          'Mempertegas dominasi kelompok pengurus lama dalam menentukan arah kebijakan keuangan koperasi tanpa perlu melibatkan partisipasi anggota biasa.',
          'Mengurangi ketergantungan koperasi terhadap bantuan modal dari pemerintah daerah melalui pembatasan jumlah anggota baru yang ingin bergabung.',
          'Menciptakan jarak sosial yang jelas antara pengurus dengan anggota biasa agar proses pengawasan keuangan dapat berjalan secara lebih objektif.',
        ],
        correctIndices: [0],
        explanation:
          'Dampak positif/konstruktif konflik adalah memperbaiki tata kelola organisasi dan memperkuat solidaritas.',
      },
      {
        id: 'xi1-pg-20',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dampak Negatif Konflik Sosial',
        stimulus:
          'Bentrokan antarpendukung dua kelompok pemuda yang berlangsung selama beberapa hari di sebuah kawasan permukiman menyebabkan sejumlah rumah warga dan fasilitas umum rusak parah. Selain kerugian material, warga sekitar mengalami trauma berkepanjangan, aktivitas perdagangan lumpuh total, serta hubungan kekerabatan antarkeluarga yang berbeda kubu menjadi terputus. Bahkan setelah bentrokan mereda, rasa saling curiga masih menyelimuti interaksi sehari-hari masyarakat di wilayah tersebut.',
        prompt:
          'Dampak negatif konflik sosial yang paling menonjol dalam memengaruhi struktur hubungan kemasyarakatan berdasarkan ilustrasi peristiwa tersebut adalah?',
        options: [
          'Keretakan hubungan sosial, hilangnya rasa aman, serta lumpuhnya aktivitas ekonomi masyarakat akibat rusaknya solidaritas dan fasilitas publik.',
          'Meningkatnya solidaritas internal pada masing-masing kelompok pemuda sehingga memudahkan aparat keamanan dalam melakukan proses penangkapan pelaku.',
          'Terjadinya perubahan kepribadian individu yang mendorong warga masyarakat untuk segera pindah mencari tempat tinggal baru di luar wilayah konflik.',
          'Munculnya kesadaran kolektif warga untuk membentuk lembaga peradilan adat guna menggantikan peran aparat kepolisian dalam menjaga keamanan lingkungan.',
          'Berkurangnya jumlah penduduk usia produktif secara drastis akibat tingginya angka korban jiwa yang ditimbulkan selama bentrokan berlangsung.',
        ],
        correctIndices: [0],
        explanation:
          'Dampak negatif konflik meliputi keretakan hubungan sosial, hilangnya rasa aman, dan lumpuhnya ekonomi.',
      },
      {
        id: 'xi1-pg-21',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Mediasi',
        stimulus:
          'Sengketa batas wilayah penangkapan ikan antara nelayan tradisional dari dua desa pesisir sempat memicu ketegangan di laut. Untuk mencegah bentrokan, kepala desa dari kedua wilayah mengundang seorang tokoh maritim yang dihormati dan netral untuk memimpin pertemuan. Dalam pertemuan tersebut, sang tokoh hanya berperan mengatur jalannya diskusi, meredakan emosi kedua pihak, serta memberikan saran tanpa memiliki wewenang mengambil keputusan mengikat.',
        prompt:
          'Bentuk akomodasi penyelesaian konflik sosial yang diterapkan oleh kedua desa pesisir dengan menghadirkan tokoh maritim netral tersebut dinamakan?',
        options: [
          'Mediasi, karena melibatkan pihak ketiga yang bersikap netral sebagai penasihat dan fasilitator diskusi tanpa memiliki kewenangan memaksakan keputusan.',
          'Arbitrase, karena pihak ketiga yang ditunjuk memiliki otoritas penuh untuk menjatuhkan putusan hukum yang wajib dipatuhi oleh kedua desa pesisir.',
          'Konsiliasi, karena mempertemukan perwakilan nelayan dari kedua desa dalam sebuah lembaga khusus untuk merumuskan kesepakatan kerja sama ekonomi.',
          'Ajudikasi, karena sengketa wilayah penangkapan ikan diselesaikan melalui mekanisme persidangan resmi di pengadilan negeri setempat.',
          'Kompromi, karena kedua kelompok nelayan secara langsung saling mengurangi tuntutan mereka tanpa melibatkan bantuan pihak ketiga mana pun.',
        ],
        correctIndices: [0],
        explanation:
          'Mediasi menghadirkan pihak ketiga netral sebagai fasilitator tanpa kewenangan memutus perkara.',
      },
      {
        id: 'xi1-pg-22',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Arbitrase',
        stimulus:
          'Perselisihan antara manajemen perusahaan konstruksi dengan serikat pekerja mengenai besaran pesangon pemutusan hubungan kerja menemui jalan buntu setelah beberapa kali perundingan internal gagal. Kedua pihak akhirnya sepakat membawa persoalan tersebut ke Badan Arbitrase Nasional dan menandatangani pernyataan bahwa mereka akan tunduk pada apa pun hasil keputusannya. Setelah memeriksa bukti-bukti, majelis arbiter menetapkan besaran pesangon yang bersifat final dan mengikat kedua belah pihak.',
        prompt:
          'Karakteristik utama yang membedakan bentuk akomodasi arbitrase pada kasus perselisihan ketenagakerjaan tersebut dengan bentuk mediasi adalah?',
        options: [
          'Pihak ketiga memiliki kewenangan penuh untuk menjatuhkan putusan penyelesaian konflik yang bersifat mengikat dan wajib dipatuhi oleh pihak-pihak yang bertikai.',
          'Pihak-pihak yang berselisih menunjuk hakim pengadilan negeri secara sepihak untuk memenangkan tuntutan salah satu pihak berdasarkan bukti tertulis.',
          'Penyelesaian konflik dilakukan melalui negosiasi langsung antara perwakilan serikat pekerja dan direksi perusahaan tanpa melibatkan lembaga luar.',
          'Pihak ketiga hanya bertugas memberikan rekomendasi alternatif solusi yang boleh diterima maupun ditolak secara bebas oleh kedua belah pihak.',
          'Kesepakatan damai dicapai melalui tekanan psikologis dari pihak yang memiliki kedudukan ekonomi lebih kuat terhadap pihak yang lebih lemah.',
        ],
        correctIndices: [0],
        explanation:
          'Arbitrase memberikan kewenangan penuh kepada pihak ketiga untuk menjatuhkan putusan yang mengikat.',
      },
      {
        id: 'xi1-pg-23',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Kompromi',
        stimulus:
          'Dua perusahaan teknologi yang saling bersaing mematenkan fitur perangkat lunak yang serupa terlibat dalam sengketa hak kekayaan intelektual selama lebih dari satu tahun. Proses gugatan yang panjang dinilai menguras biaya operasional dan menghambat peluncuran produk terbaru mereka ke pasar global. Akhirnya, pimpinan kedua perusahaan bertemu secara langsung untuk bernegosiasi dan sepakat saling mengurangi tuntutan ganti rugi demi mencapai kesepakatan lisensi bersama.',
        prompt:
          'Bentuk akomodasi yang dipilih oleh pimpinan kedua perusahaan teknologi untuk mengakhiri sengketa hak kekayaan intelektual tersebut adalah?',
        options: [
          'Kompromi, yakni upaya penyelesaian konflik di mana pihak-pihak yang terlibat saling mengurangi tuntutannya agar tercapai kesepakatan yang dapat diterima bersama.',
          'Stalemate, yakni kondisi berhentinya pertentangan dengan sendirinya karena kedua perusahaan memiliki kekuatan modal dan argumen hukum yang sama kuat.',
          'Koersi, yakni pemaksaan kehendak oleh perusahaan yang memiliki pangsa pasar lebih besar agar perusahaan pesaing mencabut gugatan hukumnya.',
          'Toleransi, yakni sikap saling menghargai perbedaan hak paten tanpa perlu membuat kesepakatan tertulis mengenai pembagian lisensi produk teknologi.',
          'Subjugation, yakni penyerahan diri salah satu perusahaan secara total kepada tuntutan perusahaan lawan akibat mengalami kerugian finansial yang besar.',
        ],
        correctIndices: [0],
        explanation:
          'Kompromi terjadi saat pihak-pihak yang bertikai saling mengurangi tuntutannya secara langsung.',
      },
      {
        id: 'xi1-pg-24',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Stalemate',
        stimulus:
          'Konflik berkepanjangan antara dua fraksi politik di parlemen mengenai pengesahan rancangan undang-undang strategis sempat membuat proses legislasi terhenti total selama beberapa bulan. Kedua fraksi memiliki jumlah kursi dan kekuatan dukungan publik yang berimbang sehingga tidak ada satu pun pihak yang mampu memaksakan kehendaknya. Ketegangan perlahan mereda dengan sendirinya karena kedua pihak menyadari bahwa melanjutkan perdebatan hanya akan membuang waktu tanpa menghasilkan keputusan.',
        prompt:
          'Menurut sosiologi konflik, situasi berhentinya pertentangan antara kedua fraksi politik akibat kekuatan yang seimbang tersebut dikenal dengan istilah?',
        options: [
          'Stalemate, yaitu keadaan ketika pihak-pihak yang bertikai berhenti saling menyerang karena memiliki kekuatan yang seimbang sehingga konflik terhenti dengan sendirinya.',
          'Majority rule, yaitu mekanisme pengambilan keputusan melalui pemungutan suara terbanyak untuk mengakhiri perdebatan panjang di dalam lembaga parlemen.',
          'Cease-fire, yaitu penangguhan permusuhan untuk sementara waktu guna memberikan kesempatan bagi kedua fraksi politik menyusun strategi lobi berikutnya.',
          'Conversion, yaitu kesediaan salah satu fraksi politik untuk mengalah sepenuhnya dan menerima seluruh draf rancangan undang-undang yang diajukan lawan.',
          'Elimination, yaitu pengunduran diri salah satu pihak yang bertikai dari arena perdebatan politik karena merasa tidak lagi mendapat dukungan publik.',
        ],
        correctIndices: [0],
        explanation:
          'Stalemate adalah berhentinya konflik dengan sendirinya karena kekuatan kedua pihak seimbang.',
      },
      {
        id: 'xi1-pg-25',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Ajudikasi',
        stimulus:
          'Sengketa kepemilikan hak atas tanah ulayat antara masyarakat adat dengan sebuah perusahaan perkebunan swasta tidak kunjung menemukan titik temu meskipun telah dimediasi oleh pemerintah daerah. Masyarakat adat akhirnya mengajukan gugatan perdata secara resmi ke pengadilan negeri dengan melampirkan bukti sejarah dan dokumen pengakuan wilayah adat. Majelis hakim kemudian memeriksa seluruh alat bukti serta keterangan saksi sebelum menjatuhkan vonis hukum yang berkekuatan tetap.',
        prompt:
          'Penyelesaian sengketa lahan melalui jalur persidangan resmi di pengadilan negeri sebagaimana digambarkan dalam kasus tersebut merupakan bentuk akomodasi?',
        options: [
          'Ajudikasi, karena penyelesaian perkara konflik dilakukan melalui lembaga peradilan formal negara berdasarkan ketentuan hukum positif yang berlaku.',
          'Konsiliasi, karena mempertemukan keinginan masyarakat adat dan perusahaan perkebunan dalam sebuah forum musyawarah yang difasilitasi pemerintah daerah.',
          'Arbitrase, karena kedua belah pihak menunjuk majelis hakim sebagai pihak ketiga nonformal untuk merumuskan kesepakatan damai di luar pengadilan.',
          'Segregasi, karena pengadilan berupaya memisahkan wilayah aktivitas masyarakat adat dengan area operasional perusahaan perkebunan guna mencegah bentrokan.',
          'Dispensation, karena pemerintah memberikan pengecualian hukum khusus bagi masyarakat adat dalam mengelola lahan perkebunan tanpa izin resmi.',
        ],
        correctIndices: [0],
        explanation:
          'Ajudikasi adalah penyelesaian konflik melalui lembaga peradilan formal negara.',
      },
      {
        id: 'xi1-pg-26',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Toleransi',
        stimulus:
          'Di sebuah kawasan permukiman multikultural, warga yang berasal dari beragam latar belakang suku dan agama hidup berdampingan sebagai tetangga. Meskipun memiliki perbedaan tradisi perayaan hari besar serta kebiasaan sehari-hari yang cukup mencolok, setiap warga tetap saling menghormati dan tidak saling mengganggu pelaksanaan ibadah masing-masing. Sikap saling memahami tersebut berhasil mencegah munculnya gesekan sosial meskipun tidak pernah dibuat perjanjian tertulis di antara mereka.',
        prompt:
          'Bentuk akomodasi sosial yang tumbuh secara alami dalam kehidupan bertetangga di kawasan permukiman multikultural tersebut adalah?',
        options: [
          'Toleransi, yakni bentuk akomodasi tanpa persetujuan formal yang lahir dari kesadaran individu untuk saling menghargai perbedaan demi menjaga keharmonisan sosial.',
          'Koersi, yakni kepatuhan warga terhadap aturan ketertiban lingkungan karena adanya ancaman sanksi sosial yang berat dari pengurus rukun tetangga setempat.',
          'Asimilasi, yakni peleburan seluruh tradisi dan kebudayaan kelompok minoritas ke dalam kebudayaan kelompok mayoritas sehingga menghilangkan perbedaan asal.',
          'Konsiliasi, yakni pembentukan dewan kerukunan warga secara formal untuk menyelesaikan setiap potensi perselisihan yang muncul di lingkungan permukiman.',
          'Kompromi, yakni kesepakatan warga untuk membatasi pelaksanaan tradisi keagamaan masing-masing agar tidak menimbulkan kecemburuan sosial di lingkungan sekitar.',
        ],
        correctIndices: [0],
        explanation:
          'Toleransi merupakan akomodasi tanpa persetujuan formal yang tumbuh dari kesadaran saling menghargai.',
      },
      {
        id: 'xi1-pg-27',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Konsiliasi (Bagan)',
        stimulus:
          'Perhatikan bagan berikut!\n[Konflik Kepentingan: Serikat Buruh vs Asosiasi Pengusaha]\n▼\n[Dewan Tripartit Ketenagakerjaan (Pemerintah)]\n(Mempertemukan keinginan kedua pihak untuk berunding)\n▼\n[Kesepakatan Bersama: Penyesuaian Upah & Jam Kerja]',
        prompt:
          'Berdasarkan bagan alur penyelesaian perselisihan hubungan industrial di atas, peran Dewan Tripartit Ketenagakerjaan mencerminkan bentuk akomodasi berupa?',
        options: [
          'Konsiliasi, karena lembaga tersebut berupaya mempertemukan keinginan pihak-pihak yang berselisih demi tercapainya kesepakatan bersama secara damai.',
          'Ajudikasi, karena Dewan Tripartit bertindak sebagai pengadilan khusus yang menjatuhkan vonis pidana bagi pengusaha yang melanggar aturan upah.',
          'Koersi, karena pemerintah menggunakan kekuasaan negara untuk memaksa serikat buruh menerima standar upah yang telah ditetapkan oleh pengusaha.',
          'Subjugation, karena asosiasi pengusaha terpaksa tunduk sepenuhnya terhadap seluruh tuntutan kenaikan upah yang diajukan oleh serikat buruh.',
          'Segregasi, karena pemerintah memisahkan lokasi kerja anggota serikat buruh dengan pekerja non-serikat guna mencegah meluasnya aksi mogok kerja.',
        ],
        correctIndices: [0],
        explanation:
          'Konsiliasi mempertemukan keinginan pihak-pihak yang bertikai melalui lembaga khusus untuk mencapai kesepakatan.',
      },
      // --- PGK 5 Soal ---
      {
        id: 'xi1-pgk-1',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Manifest Social Problem & Upaya Preventif',
        stimulus:
          'Fenomena meningkatnya kasus perundungan siber (cyberbullying) di kalangan remaja sekolah menengah menimbulkan dampak psikologis yang serius, mulai dari kecemasan berat hingga penurunan prestasi akademik. Banyak pelaku menganggap komentar negatif di media sosial sekadar candaan biasa tanpa menyadari kerugian mental yang dialami korban. Pihak sekolah bersama orang tua kini mulai merancang program literasi digital serta aturan sanksi tegas guna menekan perilaku menyimpang tersebut.',
        prompt:
          'Berdasarkan analisis sosiologis terhadap fenomena perundungan siber di kalangan remaja tersebut, dua pernyataan yang paling tepat adalah?',
        options: [
          'Perundungan siber termasuk manifest social problem karena dampak negatifnya bertentangan dengan norma sosial serta menimbulkan keresahan nyata bagi masyarakat luas.',
          'Penyusunan program literasi digital oleh pihak sekolah merupakan contoh upaya preventif untuk mencegah terjadinya perilaku perundungan siber sejak dini.',
          'Perundungan siber dikategorikan sebagai latent social problem karena seluruh korban selalu menyembunyikan pengalaman buruknya tanpa pernah diketahui pihak sekolah.',
          'Penerapan sanksi skorsing bagi pelaku perundungan siber merupakan bentuk upaya rehabilitasi untuk memulihkan kondisi kesehatan mental korban di sekolah.',
          'Faktor utama penyebab terjadinya perundungan siber semata-mata berasal dari kelainan biologis yang diwariskan secara genetik di dalam lingkungan keluarga.',
        ],
        correctIndices: [0, 1],
        explanation:
          'Cyberbullying adalah manifest social problem karena nyata melanggar norma; literasi digital adalah upaya preventif.',
      },
      {
        id: 'xi1-pgk-2',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Klasifikasi Konflik Vertikal & Horizontal',
        stimulus:
          'Perhatikan data statistik berikut:\nSurvei Konflik Agraria Nasional (Tahun 2025):\n• Konflik antara masyarakat lokal dengan perusahaan perkebunan sawit: 45%\n• Konflik antara warga dengan proyek pembangunan infrastruktur negara: 30%\n• Konflik sengketa batas lahan warisan antarwarga desa: 25%',
        prompt:
          'Berdasarkan data hasil survei konflik agraria nasional tersebut, dua kesimpulan sosiologis yang sesuai dengan klasifikasi bentuk konflik adalah?',
        options: [
          'Sebesar 75% kasus konflik agraria yang tercatat merupakan bentuk konflik vertikal karena melibatkan pihak-pihak dengan kedudukan hierarki kekuasaan berbeda.',
          'Sengketa batas lahan warisan antarwarga desa sebesar 25% dikategorikan sebagai konflik horizontal karena terjadi antarpihak yang memiliki kedudukan sosial setara.',
          'Seluruh kasus konflik agraria pada data survei tersebut merupakan konflik nonrealistis yang dipicu oleh sentimen identitas suku dan agama masyarakat.',
          'Konflik antara masyarakat lokal dengan perusahaan perkebunan sawit termasuk konflik fungsional karena selalu berakhir dengan peningkatan kesejahteraan petani.',
          'Tingginya persentase konflik agraria membuktikan bahwa masyarakat pedesaan tidak memiliki mekanisme akomodasi tradisional untuk menyelesaikan sengketa tanah.',
        ],
        correctIndices: [0, 1],
        explanation:
          '45% + 30% = 75% konflik vertikal; 25% sengketa antarwarga desa = konflik horizontal.',
      },
      {
        id: 'xi1-pgk-3',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Integrasi Upaya Preventif & Rehabilitasi',
        stimulus:
          'Pemerintah kota meluncurkan gerakan "Kampung Tangguh Bebas Narkoba" dengan melibatkan tokoh agama, karang taruna, serta petugas kepolisian setempat. Program ini meliputi kegiatan sosialisasi bahaya zat adiktif di balai warga, pembentukan satuan tugas pengawas lingkungan, hingga penyediaan layanan konseling gratis bagi warga yang ingin pulih dari ketergantungan. Melalui kolaborasi lintas elemen ini, angka penyalahgunaan narkotika di wilayah tersebut turun drastis dalam kurun waktu satu tahun.',
        prompt:
          'Dua bentuk upaya penanganan permasalahan sosial yang terintegrasi dalam gerakan "Kampung Tangguh Bebas Narkoba" berdasarkan narasi tersebut adalah?',
        options: [
          'Upaya preventif yang diwujudkan melalui kegiatan sosialisasi bahaya zat adiktif kepada warga masyarakat sebelum mereka terjerumus dalam penyalahgunaan narkoba.',
          'Upaya rehabilitasi yang diwujudkan melalui penyediaan layanan konseling gratis untuk membantu pemulihan warga yang mengalami ketergantungan narkotika.',
          'Upaya koersif yang diwujudkan melalui keterlibatan tokoh agama dalam menjatuhkan hukuman pengucilan sosial bagi keluarga pengguna narkotika di kampung.',
          'Upaya represif yang diwujudkan melalui pembentukan karang taruna sebagai lembaga peradilan khusus untuk mengadili para pengedar narkoba di tingkat kelurahan.',
          'Upaya kompromis yang diwujudkan melalui kesepakatan antara petugas kepolisian dengan pengguna narkoba untuk membatasi konsumsi zat adiktif di ruang publik.',
        ],
        correctIndices: [0, 1],
        explanation:
          'Sosialisasi = preventif; layanan konseling pemulihan ketergantungan = rehabilitasi.',
      },
      {
        id: 'xi1-pgk-4',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Karakteristik Konflik dan Kekerasan Kolektif',
        stimulus:
          'Bentrokan antarsuporter sepak bola usai pertandingan bergengsi mengakibatkan kerusakan sejumlah kendaraan umum serta luka-luka pada beberapa penonton. Penyelidikan pihak berwajib mengungkapkan bahwa kericuhan dipicu oleh provokasi di media sosial serta fanatisme kelompok yang berlebihan. Meskipun pengurus klub telah mengimbau suporter untuk menjaga sportivitas, sebagian oknum tetap melakukan aksi pelemparan batu ke arah kelompok suporter lawan.',
        prompt:
          'Dua karakteristik konflik dan kekerasan yang tercermin secara jelas dalam peristiwa bentrokan antarsuporter sepak bola tersebut adalah?',
        options: [
          'Terjadi transformasi dari konflik sosial menjadi tindak kekerasan kolektif karena pertentangan emosional diwujudkan melalui aksi perusakan fisik dan penganiayaan.',
          'Fanatisme kelompok yang berlebihan memicu munculnya sentimen in-group dan out-group yang memperuncing permusuhan antarpendukung kesebelasan sepak bola.',
          'Bentrokan tersebut merupakan bentuk kekerasan struktural karena dipicu oleh ketidakadilan sistem penjualan tiket pertandingan oleh panitia pelaksana.',
          'Imbauan sportivitas dari pengurus klub sebelum pertandingan berlangsung merupakan bentuk penyelesaian konflik melalui mekanisme ajudikasi di luar stadion.',
          'Dampak utama bentrokan antarsuporter tersebut bersifat konstruktif karena mampu meningkatkan solidaritas sosial antara kedua kelompok pendukung kesebelasan.',
        ],
        correctIndices: [0, 1],
        explanation:
          'Konflik berubah menjadi kekerasan kolektif; fanatisme memicu sentimen in-group dan out-group.',
      },
      {
        id: 'xi1-pgk-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Perbandingan Bentuk Akomodasi',
        stimulus:
          'Perhatikan tabel berikut:\n| Karakteristik Penyelesaian | Bentuk Akomodasi X | Bentuk Akomodasi Y |\n| --- | --- | --- |\n| Kehadiran pihak ketiga | Ada (bersifat netral) | Tidak ada (negosiasi langsung) |\n| Sifat keputusan | Tidak mengikat / saran | Kesepakatan bersama |\n| Sikap pihak bertikai | Mendengarkan fasilitator | Saling mengurangi tuntutan |',
        prompt:
          'Berdasarkan perbandingan karakteristik pada tabel di atas, dua pernyataan yang tepat mengenai Bentuk Akomodasi X dan Bentuk Akomodasi Y adalah?',
        options: [
          'Bentuk Akomodasi X adalah mediasi karena pihak ketiga hanya berperan sebagai fasilitator netral yang memberikan saran tanpa memaksakan keputusan.',
          'Bentuk Akomodasi Y adalah kompromi karena kedua pihak yang berselisih bernegosiasi secara langsung dan bersedia saling mengurangi tuntutan awal mereka.',
          'Bentuk Akomodasi X adalah arbitrase karena pihak ketiga yang hadir memiliki kewenangan hukum untuk menjatuhkan putusan yang wajib ditaati kedua pihak.',
          'Bentuk Akomodasi Y adalah koersi karena salah satu pihak menggunakan ancaman kekuasaan untuk memaksa pihak lawan menerima kesepakatan bersama.',
          'Bentuk Akomodasi X adalah ajudikasi karena proses penyelesaian perselisihan dipimpin oleh hakim pengadilan yang berstatus netral terhadap kedua pihak.',
        ],
        correctIndices: [0, 1],
        explanation:
          'Akomodasi X adalah mediasi dengan fasilitator netral; Akomodasi Y adalah kompromi melalui negosiasi langsung.',
      },
      // --- Benar/Salah 5 Soal (3 pernyataan per soal) ---
      {
        id: 'xi1-bs-1',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Manifest vs Latent Social Problem',
        stimulus:
          'Program modernisasi pertanian melalui penggunaan traktor mesin dan pupuk kimia bersubsidi berhasil meningkatkan hasil panen padi secara signifikan di Desa Makmur. Namun tanpa diduga, penggunaan pupuk kimia secara terus-menerus dalam jangka panjang menyebabkan tingkat kesuburan tanah menurun drastis serta mematikan ekosistem mikroorganisme alami sawah. Para petani kini menghadapi ancaman gagal panen akibat kerusakan struktur tanah yang sebelumnya tidak pernah diperhitungkan oleh penyuluh pertanian.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Kerusakan struktur tanah akibat penggunaan pupuk kimia secara berlebihan pada narasi tersebut merupakan contoh nyata dari manifest social problem karena dampaknya langsung dirasakan oleh para petani.',
          'Penggunaan pupuk kimia secara berlebihan menimbulkan latent social problem karena dampak merusak tanah tidak diperhitungkan sejak awal oleh penyuluh pertanian.',
          'Narasi tersebut menunjukkan bahwa modernisasi pertanian hanya membawa dampak positif dan tidak menimbulkan permasalahan sosial.',
        ],
        correctIndices: [0, 1, 0],
        explanation:
          '1) Salah, kerusakan struktur tanah akibat pupuk kimia yang tidak diperhitungkan sejak awal merupakan latent social problem, bukan manifest. 2) Benar, dampak tersebut muncul di luar perencanaan. 3) Salah, narasi justru menunjukkan dampak negatif ancaman gagal panen.',
      },
      {
        id: 'xi1-bs-2',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Upaya Represif & Koersif',
        stimulus:
          'Kepolisian Resor Kota menggelar razia gabungan skala besar pada malam akhir pekan untuk menindak tegas aksi balap liar remaja yang meresahkan pengguna jalan raya. Dalam operasi tersebut, petugas menyita puluhan sepeda motor berknalpot bising, menilang para pengendara di bawah umur, serta memanggil orang tua mereka untuk menandatangani surat pernyataan pembinaan.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Tindakan petugas kepolisian dalam menyita sepeda motor dan menilang pelaku balap liar merupakan penerapan upaya mengatasi permasalahan sosial yang bersifat represif sekaligus koersif.',
          'Razia dilakukan setelah pelanggaran terjadi sehingga tergolong upaya represif, bukan preventif.',
          'Penyitaan sepeda motor dan penilangan merupakan upaya persuasif karena hanya mengandalkan imbauan tanpa paksaan.',
        ],
        correctIndices: [1, 1, 0],
        explanation:
          '1) Benar, razia, penyitaan, dan tilang dilakukan setelah pelanggaran terjadi secara tegas/paksa = represif dan koersif. 2) Benar, tindakan diambil terhadap pelanggaran yang sudah berlangsung. 3) Salah, penyitaan dan tilang menggunakan kewenangan hukum yang memaksa (koersif), bukan persuasif.',
      },
      {
        id: 'xi1-bs-3',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Konflik Fungsional vs Destruktif',
        stimulus:
          'Sebuah perusahaan rintisan mengalami perdebatan internal yang cukup tajam antara tim pengembang aplikasi dengan tim desain antarmuka mengenai tampilan fitur utama produk terbaru mereka. Setelah melalui diskusi panjang yang diwarnai kritik saling membangun, kedua tim berhasil menggabungkan ide terbaik masing-masing sehingga aplikasi tersebut meraih penghargaan inovasi terbaik tahun ini.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Perdebatan internal antara tim pengembang aplikasi dan tim desain antarmuka tersebut membuktikan bahwa konflik sosial selalu bersifat destruktif dan menghambat pencapaian tujuan organisasi.',
          'Perdebatan antara tim pengembang dan tim desain menunjukkan konflik yang bersifat fungsional karena menghasilkan inovasi.',
          'Perdebatan internal tersebut termasuk tindak kekerasan karena melibatkan pertentangan pendapat yang tajam.',
        ],
        correctIndices: [0, 1, 0],
        explanation:
          '1) Salah, narasi justru menunjukkan dampak positif/konstruktif konflik dalam melahirkan inovasi terbaik. 2) Benar, konflik dikelola dengan baik menghasilkan inovasi. 3) Salah, perbedaan pendapat bukanlah kekerasan fisik atau psikis.',
      },
      {
        id: 'xi1-bs-4',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Akomodasi — Ajudikasi',
        stimulus:
          'Perselisihan sengketa merek dagang antara dua pengusaha kuliner lokal akhirnya dibawa ke meja hijau setelah upaya mediasi kekeluargaan mengalami jalan buntu. Di hadapan majelis hakim pengadilan niaga, kedua pihak menyerahkan bukti pendaftaran merek masing-masing hingga akhirnya hakim membacakan putusan hukum yang memenangkan salah satu pengusaha secara sah.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Mekanisme penyelesaian sengketa merek dagang melalui persidangan resmi di pengadilan niaga sebagaimana digambarkan dalam narasi tersebut dinamakan arbitrase.',
          'Penyelesaian sengketa merek melalui pengadilan niaga merupakan bentuk ajudikasi karena putusan dijatuhkan oleh lembaga peradilan formal negara.',
          'Putusan pengadilan niaga dalam sengketa tersebut bersifat saran yang boleh diterima atau ditolak oleh kedua pihak.',
        ],
        correctIndices: [0, 1, 0],
        explanation:
          '1) Salah, penyelesaian sengketa melalui pengadilan resmi negara dinamakan ajudikasi, bukan arbitrase. 2) Benar. 3) Salah, putusan pengadilan bersifat mengikat dan wajib dipatuhi.',
      },
      {
        id: 'xi1-bs-5',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Struktural vs Langsung',
        stimulus:
          'Di sebuah perusahaan pertambangan, kebijakan keselamatan kerja yang sangat longgar serta minimnya penyediaan alat pelindung diri menyebabkan tingginya angka kecelakaan kerja fatal di kalangan buruh tambang. Meskipun tidak terjadi pemukulan atau penganiayaan antarkaryawan, sistem operasional perusahaan yang mengabaikan standar keselamatan tersebut secara sistematis merenggut nyawa dan kesehatan para pekerja.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Tingginya angka kecelakaan kerja fatal akibat pengabaian standar keselamatan oleh sistem manajemen perusahaan tambang tersebut merupakan bentuk nyata dari kekerasan struktural.',
          'Kekerasan struktural dapat terjadi tanpa tindakan agresif langsung dari individu tertentu karena bersumber dari sistem.',
          'Kecelakaan kerja tersebut merupakan kekerasan langsung karena ada pelaku yang sengaja melukai para pekerja.',
        ],
        correctIndices: [1, 1, 0],
        explanation:
          '1) Benar, pengabaian keselamatan kerja secara sistematis oleh kebijakan perusahaan merupakan kekerasan struktural. 2) Benar. 3) Salah, tidak ada serangan langsung yang disengaja oleh individu.',
      },
      // --- Uraian 1-3 dikonversi ke PG Analitis 5 Opsi (1+ paragraf per opsi) ---
      {
        id: 'xi1-pg-38',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Manifest vs Latent Social Problem & Penanganan Pinjaman Daring Ilegal',
        stimulus:
          'Pesatnya pertumbuhan layanan pinjaman daring (fintech lending) ilegal telah menjerat ribuan masyarakat berpenghasilan rendah ke dalam krisis finansial yang berkepanjangan. Banyak korban tergiur oleh proses pencairan dana yang cepat tanpa memahami bunga pinjaman yang sangat tinggi serta ancaman penyebaran data pribadi saat terjadi keterlambatan pembayaran. Kondisi ini tidak hanya memicu keretakan rumah tangga, tetapi juga meningkatkan angka kriminalitas dan gangguan kesehatan mental di berbagai kota besar.',
        prompt:
          'Analisislah fenomena maraknya pinjaman daring ilegal tersebut berdasarkan konsep manifest social problem dan latent social problem, serta rumuskan kombinasi upaya preventif, represif, dan rehabilitatif yang paling tepat untuk mengatasinya!',
        options: [
          'Dalam kasus pinjaman daring ilegal tersebut, manifest social problem merujuk pada keinginan warga untuk cepat kaya melalui kemudahan teknologi keuangan digital yang belum disadari risikonya oleh pemerintah, sedangkan latent social problem berupa tindakan penagihan kasar, pencurian data pribadi, dan keretakan keluarga yang sudah sangat meresahkan publik. Untuk menanganinya secara menyeluruh, kombinasi kebijakan yang perlu diambil cukup memfokuskan penindakan pidana kepada para peminjam yang terlambat membayar sebagai upaya preventif sekaligus menghentikan sementara seluruh layanan perbankan resmi agar masyarakat tidak lagi tergiur utang daring.',
          'Secara sosiologis, manifest social problem pada fenomena ini terlihat dari dampak nyata yang melanggar norma hukum dan langsung meresahkan masyarakat—seperti jeratan utang mencekik, teror penyebaran data pribadi, keretakan rumah tangga, dan naiknya tindak kriminalitas—sementara latent social problem terletak pada dampak tersembunyi di balik citra inklusi teknologi finansial yang awalnya tampak memudahkan warga, namun diam-diam mengikis daya beli jangka panjang serta memicu krisis kesehatan mental. Penanganannya menuntut sinergi terpadu berupa upaya preventif melalui edukasi literasi keuangan digital secara masif, upaya represif melalui pemblokiran aplikasi ilegal dan penangkapan pelaku oleh aparat penegak hukum bersama otoritas keuangan, serta upaya rehabilitatif berupa konseling psikologis, restrukturisasi utang, dan pendampingan hukum bagi para korban.',
          'Fenomena pinjaman daring ilegal sepenuhnya merupakan latent social problem karena seluruh korban mengalami krisis finansial secara diam-diam tanpa pernah berdampak terhadap keretakan rumah tangga atau tingkat kriminalitas di perkotaan. Oleh karena itu, pendekatan yang paling realistis adalah menjalankan upaya persuasif terhadap pengelola aplikasi ilegal agar bersedia menurunkan bunga pinjaman secara sukarela, tanpa perlu melakukan penindakan represif maupun menyediakan rehabilitasi psikologis bagi masyarakat berpenghasilan rendah.',
          'Pertumbuhan layanan fintech ilegal membuktikan bahwa kemajuan teknologi finansial hanya menciptakan manifest social problem berupa rendahnya minat menabung masyarakat desa tanpa menimbulkan kerugian sosial maupun tekanan mental. Strategi penanganan yang tepat cukup mengandalkan upaya koersif berupa penyitaan ponsel warga yang mengakses internet malam hari dan pembubaran paksa kelompok usaha kecil, sedangkan program literasi keuangan digital dan layanan pendampingan korban tidak diperlukan karena dianggap memboroskan anggaran.',
          'Jeratan utang pinjaman daring ilegal harus diklasifikasikan sebagai masalah psikologis individual sehingga tidak memenuhi syarat sebagai manifest social problem maupun latent social problem di tingkat masyarakat. Penanganan terbaik bersifat kuratif semata, yakni meminta keluarga korban melunasi seluruh tagihan ilegal melalui pinjaman baru di sektor formal tanpa melakukan pemblokiran platform ilegal maupun penegakan hukum pidana terhadap sindikat penyebar data pribadi.',
        ],
        correctIndices: [1],
        explanation:
          'Manifest social problem tampak pada jeratan utang, teror data pribadi, keretakan rumah tangga, dan kriminalitas yang nyata meresahkan; latent social problem terletak pada efek tersembunyi terhadap kesehatan mental dan daya beli jangka panjang. Penanganan komprehensif mengombinasikan preventif (literasi keuangan), represif (pemblokiran & penangkapan pelaku), dan rehabilitatif (konseling & pendampingan hukum korban).',
      },
      {
        id: 'xi1-pg-39',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Ketimpangan Struktural, Konflik Horizontal & Kohesi Sosial',
        stimulus:
          'Perhatikan tabel data berikut!\n| Indikator Sosial | Wilayah Pesisir Utara | Kawasan Industri Selatan |\n| --- | --- | --- |\n| Tingkat Pengangguran Terbuka | 16,8% | 4,2% |\n| Akses Air Bersih & Sanitasi | 52,0% | 94,5% |\n| Tingkat Pendidikan Rata-Rata | Lulusan SMP | Lulusan SMA/Diploma |\n| Frekuensi Konflik Horizontal | Tinggi (perebutan lahan & bantuan) | Rendah |',
        prompt:
          'Berdasarkan perbandingan indikator sosial pada tabel di atas, manakah analisis yang paling tepat mengenai keterkaitan antara ketimpangan struktural dengan tingginya frekuensi konflik horizontal di Wilayah Pesisir Utara, beserta dampak destruktif yang ditimbulkan bagi kohesi sosial masyarakat setempat?',
        options: [
          'Perbandingan tabel tersebut menunjukkan bahwa tingginya konflik horizontal di Wilayah Pesisir Utara disebabkan oleh perbedaan tingkat kecerdasan biologis antarwarga yang hanya tamat SMP dibandingkan pekerja di Kawasan Industri Selatan yang bergelar SMA atau Diploma. Keterbatasan akses air bersih sebesar 52,0% sama sekali tidak berhubungan dengan perebutan lahan maupun bantuan sosial, dan konflik tersebut justru membawa dampak konstruktif berupa penguatan solidaritas lintas kelompok karena warga menjadi terbiasa bersaing secara keras setiap hari.',
          'Konflik horizontal yang tinggi di Wilayah Pesisir Utara semata-mata dipicu oleh letak geografis kawasan industri di selatan yang terlalu dekat dengan pusat perdagangan, bukan karena adanya kesenjangan pengangguran terbuka (16,8% berbanding 4,2%) maupun ketimpangan akses sanitasi. Akibatnya, dampak destruktif yang muncul hanyalah perlambatan sementara dalam penerbitan izin usaha perkebunan di Kawasan Industri Selatan tanpa memengaruhi tradisi gotong royong atau rasa saling percaya di antara warga pesisir.',
          'Ketimpangan struktural di Wilayah Pesisir Utara—yang ditandai oleh tingginya pengangguran terbuka (16,8% berbanding 4,2%), minimnya akses air bersih dan sanitasi (52,0% berbanding 94,5%), serta rendahnya rata-rata pendidikan (SMP)—menciptakan kelangkaan sumber daya dan perasaan terampas secara relatif (relative deprivation) di tengah masyarakat. Kondisi tersebut mendorong warga yang berkedudukan sosial setara saling bersaing keras memperebutkan sumber daya terbatas seperti lahan dan bantuan sosial sehingga memicu konflik horizontal berulang, yang secara destruktif mengikis solidaritas gotong royong, menumbuhkan kecurigaan antarkelompok, serta menghambat pembangunan partisipatif di wilayah pesisir.',
          'Data pada tabel membuktikan bahwa tingginya angka pengangguran (16,8%) justru membuat masyarakat Wilayah Pesisir Utara memiliki lebih banyak waktu luang untuk membangun lembaga mediasi lokal yang kuat, sementara konflik horizontal di pesisir hanya terjadi antara pemerintah pusat dengan perusahaan industri selatan. Dampak utamanya bersifat netral karena masyarakat pesisir telah meninggalkan seluruh bentuk interaksi sosial dan memilih bermigrasi total ke Kawasan Industri Selatan dalam satu tahun.',
          'Meskipun terdapat perbedaan akses air bersih dan tingkat pendidikan antara kedua wilayah, ketimpangan struktural hanya mampu melahirkan konflik vertikal antara buruh dengan pemilik pabrik di Kawasan Industri Selatan dan tidak mungkin menimbulkan gesekan antarwarga di Wilayah Pesisir Utara. Oleh sebab itu, frekuensi konflik horizontal yang tinggi pada tabel semestinya ditafsirkan sebagai konflik nonrealistis akibat perbedaan agama semata tanpa perlu memperhatikan akses ekonomi dan sanitasi warga.',
        ],
        correctIndices: [2],
        explanation:
          'Tingginya pengangguran (16,8%), rendahnya akses air bersih (52,0%), dan rendahnya rata-rata pendidikan di Pesisir Utara memicu kelangkaan sumber daya (relative deprivation) yang mendorong persaingan perebutan lahan & bantuan antarwarga setara (konflik horizontal), sehingga melemahkan gotong royong, memicu saling curiga, dan menghambat pembangunan.',
      },
      {
        id: 'xi1-pg-40',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Evaluasi Kegagalan Mediasi & Sinergi Konsiliasi–Kompromi',
        stimulus:
          'Konflik pemanfaatan sumber mata air pegunungan antara warga desa hulu yang mengembangkan agrowisata dengan warga desa hilir yang membutuhkan pasokan irigasi pertanian sempat memuncak menjadi aksi blokade jalan. Upaya mediasi awal oleh kepala desa gagal karena kedua pihak saling bertahan pada tuntutan masing-masing dan menolak kehadiran perangkat desa yang dianggap tidak netral. Ketegangan baru mereda setelah pemerintah kabupaten membentuk komite khusus lintas tokoh adat dan pakar hidrologi yang memfasilitasi perumusan jadwal pembagian debit air secara proporsional.',
        prompt:
          'Berdasarkan kasus tersebut, evaluasi manakah yang paling tepat menjelaskan alasan kegagalan bentuk akomodasi mediasi pada tahap awal sekaligus keberhasilan kombinasi akomodasi konsiliasi dan kompromi dalam mewujudkan penyelesaian yang berkelanjutan?',
        options: [
          'Mediasi awal gagal karena kepala desa seharusnya bertindak sebagai arbiter yang langsung menjatuhkan hukuman denda berat kepada warga desa hilir yang memblokade jalan, sementara warga desa hulu diberikan hak eksklusif atas seluruh mata air pegunungan. Keberhasilan komite khusus pada tahap berikutnya semata-mata terjadi karena kehadiran aparat keamanan yang memaksa kedua desa menerima jadwal air lewat pendekatan koersi sepihak tanpa persetujuan warga.',
          'Kegagalan mediasi di tahap awal disebabkan oleh ketiadaan dokumen putusan pengadilan negeri sebelumnya, bukan karena persepsi keberpihakan perangkat desa di mata masyarakat. Selanjutnya, komite bentukan pemerintah kabupaten berhasil menyelesaikan konflik melalui bentuk akomodasi ajudikasi dan stalemate, di mana kedua desa berhenti bertikai karena kehabisan biaya operasional agrowisata dan irigasi selama musim kemarau panjang.',
          'Pada tahap awal, mediasi mengalami kegagalan karena syarat utama efektivitas mediator—yakni netralitas yang diakui dan kepercayaan penuh dari kedua pihak bertikai—tidak terpenuhi setelah perangkat desa dianggap berpihak, sehingga kehilangan legitimasi sebagai penengah. Penyelesaian berkelanjutan akhirnya tercapai melalui kombinasi konsiliasi dan kompromi: konsiliasi dijalankan oleh komite khusus lintas tokoh adat serta pakar hidrologi yang menyediakan forum kelembagaan objektif berbasis data teknis untuk mempertemukan kepentingan hulu-hilir, sementara kompromi terwujud ketika warga agrowisata dan petani sama-sama bersedia menurunkan ego tuntutan demi menyepakati jadwal pembagian debit air secara proporsional.',
          'Mediasi awal gagal karena jumlah tokoh adat dari desa hulu lebih banyak dibandingkan perangkat desa hilir sehingga proses pemungutan suara tidak dapat dilakukan secara adil. Pembentukan komite lintas pakar hidrologi sebenarnya mencerminkan bentuk akomodasi segregasi karena memisahkan sumber air secara permanen agar warga desa hulu dan hilir tidak lagi saling berhubungan di masa depan.',
          'Alasan utama gagalnya mediasi adalah penolakan warga desa hulu terhadap keberadaan sektor pertanian irigasi di desa hilir yang dianggap merusak keindahan lanskap agrowisata modern. Oleh karena itu, komite khusus pemerintah kabupaten tidak memfasilitasi perundingan kompromi antardesa, melainkan langsung mengambil alih pengelolaan mata air melalui mekanisme toleransi pasif tanpa menetapkan jadwal pembagian debit air tertulis.',
        ],
        correctIndices: [2],
        explanation:
          'Mediasi menuntut netralitas dan legitimasi mediator di mata semua pihak; ketika perangkat desa dianggap berpihak, mediasi gagal. Komite khusus tokoh adat & pakar hidrologi menghadirkan konsiliasi (lembaga objektif mempertemukan kedua pihak), lalu kompromi terwujud saat kedua desa menurunkan tuntutan demi pembagian debit air proporsional.',
      },
    ],
  },

  // ========================== PAKET 2 ==========================
  {
    id: 'pkg-xi-2',
    code: 'PKT-XI-2',
    title: 'PSAS Sosiologi Kelas XI — Paket 2',
    targetGrade: 'XI',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 40,
    questions: [
      {
        id: 'xi2-pg-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Struktural Urbanisasi & Permukiman Kumuh',
        stimulus:
          'Arus urbanisasi ke kota-kota besar terus meningkat setiap tahun, terutama setelah hari raya. Sebagian besar pendatang berasal dari desa yang minim lapangan kerja dan fasilitas pendidikan. Karena keterampilan yang terbatas, banyak di antara mereka akhirnya bekerja di sektor informal dan menempati permukiman padat di bantaran sungai yang tidak layak huni.',
        prompt:
          'Berdasarkan uraian tersebut, faktor yang paling mendasari munculnya permasalahan permukiman kumuh di perkotaan adalah?',
        options: [
          'Kegagalan pemerintah kota dalam menanamkan nilai kedisiplinan kepada pendatang sehingga mereka sengaja menempati lahan yang bukan miliknya.',
          'Meningkatnya angka kelahiran penduduk kota secara biologis yang melampaui kapasitas hunian yang disediakan oleh para pengembang perumahan.',
          'Ketimpangan pembangunan dan kesempatan ekonomi antara desa dan kota yang mendorong penduduk berpindah, tetapi tidak diimbangi kesiapan daya dukung kota.',
          'Rendahnya rasa malu masyarakat desa terhadap kemiskinan sehingga mereka lebih memilih tinggal di kota meskipun tanpa pekerjaan tetap.',
          'Pengaruh gaya hidup mewah warga kota yang mendorong pendatang membeli barang konsumtif sehingga tidak mampu menyewa hunian layak.',
        ],
        correctIndices: [2],
        explanation:
          'Ketimpangan ekonomi dan pembangunan desa-kota (faktor ekonomi/struktural) mendorong urbanisasi yang melampaui daya dukung kota.',
      },
      {
        id: 'xi2-pg-2',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Manifest vs Latent Social Problem',
        stimulus:
          'Perhatikan data berikut!\nHasil Pemantauan Sosial Kecamatan Sukamaju (Tahun 2025):\n• Kasus tawuran antarpelajar yang dilaporkan ke kepolisian: 27 kasus (naik 40%)\n• Orang tua yang tidak menyadari anaknya kecanduan gawai lebih dari 8 jam per hari: 62%\n• Pelajar yang sulit berkonsentrasi dan sering terlambat karena begadang bermain gim: 48%\n• Warga yang mendukung penertiban tawuran oleh aparat: 91%',
        prompt:
          'Berdasarkan data tersebut, pernyataan sosiologis yang paling tepat mengenai jenis permasalahan sosial di Kecamatan Sukamaju adalah?',
        options: [
          'Tawuran antarpelajar tergolong manifest social problem karena nyata meresahkan dan ditolak masyarakat, sedangkan kecanduan gawai cenderung latent social problem karena belum disadari banyak orang tua.',
          'Kecanduan gawai tergolong manifest social problem karena sudah disadari mayoritas orang tua, sedangkan tawuran pelajar merupakan latent social problem karena tidak pernah dilaporkan.',
          'Keduanya merupakan latent social problem karena sama-sama hanya dialami oleh kelompok pelajar sehingga tidak berdampak pada struktur sosial masyarakat.',
          'Keduanya merupakan manifest social problem karena persentase warga yang menolak keduanya sama-sama melebihi sembilan puluh persen dari seluruh penduduk.',
          'Tawuran antarpelajar bukan permasalahan sosial karena hanya melibatkan kelompok usia remaja yang secara psikologis memang cenderung labil.',
        ],
        correctIndices: [0],
        explanation:
          'Tawuran = manifest (nyata, diketahui, melanggar norma); kecanduan gawai yang belum disadari orang tua = latent.',
      },
      {
        id: 'xi2-pg-3',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Kriteria Permasalahan Sosial',
        stimulus:
          'Sebuah desa wisata dibanjiri pengunjung pada akhir pekan. Pengunjung membuang sampah sembarangan di area persawahan, memarkir kendaraan di jalan desa sehingga menghambat petani, dan sebagian bersikap tidak sopan terhadap tradisi setempat. Warga merasa terganggu dan sepakat bahwa kondisi tersebut harus segera diatasi bersama-sama.',
        prompt:
          'Kondisi di desa wisata tersebut dapat dikategorikan sebagai permasalahan sosial karena?',
        options: [
          'Jumlah pengunjung yang datang melebihi jumlah penduduk desa sehingga secara statistik warga menjadi kelompok minoritas di desanya sendiri.',
          'Pendapatan desa dari sektor pariwisata menurun drastis sehingga pemerintah desa tidak mampu membiayai pembangunan fasilitas umum.',
          'Seluruh pengunjung berasal dari luar daerah sehingga setiap perilaku mereka otomatis dianggap sebagai pelanggaran hukum pidana.',
          'Pengelola desa wisata belum memiliki izin usaha resmi dari pemerintah daerah sehingga seluruh kegiatan pariwisata dianggap ilegal.',
          'Perilaku tersebut menyimpang dari nilai dan norma yang dianut warga, mengganggu kehidupan kelompok, dan dirasakan perlu diatasi secara bersama-sama.',
        ],
        correctIndices: [4],
        explanation:
          'Masalah sosial tidak sesuai nilai/norma, membahayakan kehidupan kelompok, dan dirasa perlu diatasi bersama.',
      },
      {
        id: 'xi2-pg-4',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Latent Social Problem (Relokasi Proyek)',
        stimulus:
          'Pemerintah membangun waduk besar untuk irigasi dan pembangkit listrik. Proyek ini berhasil meningkatkan pasokan listrik dan air sawah. Namun sepuluh tahun kemudian, warga yang direlokasi kehilangan ikatan kekerabatan dan tradisi gotong royong, sementara generasi mudanya kesulitan beradaptasi dengan pekerjaan baru. Dampak ini tidak pernah dibahas dalam dokumen perencanaan proyek.',
        prompt:
          'Dampak hilangnya ikatan kekerabatan dan tradisi gotong royong warga relokasi tersebut dikategorikan sebagai?',
        options: [
          'Latent social problem, karena dampak merugikan muncul di luar tujuan perencanaan dan baru disadari setelah berlangsung cukup lama.',
          'Manifest social problem, karena sejak awal pembangunan waduk pemerintah telah menetapkan pemutusan hubungan kekerabatan sebagai target kebijakan.',
          'Konflik vertikal, karena pemerintah selaku pemilik kekuasaan memaksa warga untuk meninggalkan kampung halaman secara terbuka.',
          'Disorganisasi keluarga, karena seluruh keluarga warga relokasi mengalami perceraian setelah menempati permukiman yang baru.',
          'Penyimpangan sosial, karena warga relokasi sengaja menolak mengikuti norma kehidupan di permukiman baru yang telah disediakan.',
        ],
        correctIndices: [0],
        explanation:
          'Dampak di luar perencanaan dan baru disadari kemudian = latent social problem.',
      },
      {
        id: 'xi2-pg-5',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Persuasif, Koersif & Preventif',
        stimulus:
          'Perhatikan tabel berikut!\n| Tindakan | Uraian Kegiatan | Ciri Pelaksanaan |\n| --- | --- | --- |\n| Tindakan 1 | Tokoh agama dan perangkat desa mengajak warga mengikuti imunisasi melalui khotbah dan pertemuan warga | Menggunakan nasihat dan ajakan, warga dibiarkan memutuskan sendiri |\n| Tindakan 2 | Petugas mengenakan denda administratif kepada pelaku usaha yang tetap menjual produk kedaluwarsa | Menggunakan sanksi resmi dan kewenangan hukum yang bersifat memaksa |\n| Tindakan 3 | Pemda menyediakan pos pengaduan gratis dan pelatihan UMKM bagi warga yang rentan terjerat rentenir | Dilakukan sebelum warga terjerat sehingga mencegah masalah muncul |',
        prompt:
          'Berdasarkan ciri pelaksanaannya, jenis upaya mengatasi permasalahan sosial pada Tindakan 1, 2, dan 3 secara berturut-turut adalah?',
        options: [
          'Tindakan 1 preventif karena dilakukan sebelum masalah, Tindakan 2 persuasif karena berupa teguran, dan Tindakan 3 koersif karena melibatkan kewenangan pemerintah.',
          'Tindakan 1 persuasif karena mengandalkan ajakan, Tindakan 2 koersif karena menggunakan sanksi memaksa, dan Tindakan 3 preventif karena mencegah warga terjerat masalah.',
          'Tindakan 1 koersif karena melibatkan tokoh berpengaruh, Tindakan 2 persuasif karena bersifat imbauan, dan Tindakan 3 rehabilitatif karena memulihkan korban rentenir.',
          'Tindakan 1 persuasif karena mengandalkan ajakan, Tindakan 2 rehabilitatif karena memulihkan pelaku usaha, dan Tindakan 3 represif karena menindak rentenir.',
          'Tindakan 1 rehabilitatif karena memulihkan kesehatan warga, Tindakan 2 koersif karena menggunakan sanksi, dan Tindakan 3 persuasif karena berbentuk pelatihan.',
        ],
        correctIndices: [1],
        explanation:
          'Ajakan tanpa paksaan = persuasif; sanksi denda resmi = koersif; pengaduan dan pelatihan sebelum warga terjerat = preventif.',
      },
      {
        id: 'xi2-pg-6',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Kebudayaan Perkawinan Anak',
        stimulus:
          'Di sebuah dusun, perkawinan anak perempuan yang baru lulus SMP dianggap lumrah. Warga meyakini bahwa anak perempuan yang belum menikah hingga usia 17 tahun akan dicap "perawan tua" dan membawa aib bagi keluarga. Akibatnya, banyak remaja putus sekolah, hamil pada usia sangat muda, dan melahirkan bayi dengan berat badan rendah.',
        prompt:
          'Faktor penyebab permasalahan perkawinan anak di dusun tersebut bersumber dari aspek?',
        options: [
          'Ekonomi, yaitu kemiskinan struktural yang membuat seluruh keluarga di dusun tersebut sama sekali tidak mampu membiayai pendidikan anak.',
          'Kebudayaan, yaitu nilai dan norma tradisional yang menekan keluarga untuk menikahkan anak perempuan pada usia yang sangat muda.',
          'Biologis, yaitu kematangan fisik anak perempuan yang lebih cepat sehingga secara alami mereka harus segera dinikahkan oleh keluarga.',
          'Psikologis, yaitu gangguan kejiwaan para orang tua yang menyebabkan mereka tidak mampu menilai kepentingan terbaik bagi anaknya.',
          'Geografis, yaitu letak dusun yang terpencil sehingga tidak satu pun anak dapat mengakses sekolah menengah atas di sekitar wilayahnya.',
        ],
        correctIndices: [1],
        explanation:
          'Stigma "perawan tua" dan tekanan norma tradisional = faktor kebudayaan.',
      },
      {
        id: 'xi2-pg-7',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Psikologis Kecanduan',
        stimulus:
          'Seorang pegawai bank yang awalnya hanya mencoba permainan judi daring untuk menghilangkan stres akhirnya kehilangan kendali. Meski telah kehilangan tabungan dan menjual kendaraannya, ia merasa tidak bisa berhenti karena dorongan untuk "membalas kekalahan". Ia menjadi mudah marah, sulit tidur, dan menghindari pergaulan dengan keluarganya.',
        prompt:
          'Faktor yang paling dominan memicu perilaku bermasalah pegawai tersebut dalam kajian faktor penyebab permasalahan sosial adalah?',
        options: [
          'Biologis, yaitu pewarisan sifat penjudi secara genetik dari orang tua sehingga perilaku tersebut tidak dapat dikendalikan sama sekali.',
          'Ekonomi, yaitu gaji pegawai yang sangat rendah sehingga judi daring menjadi satu-satunya sumber penghasilan bagi keluarganya.',
          'Psikologis, yaitu tekanan mental dan dorongan kecanduan yang melemahkan kemampuan individu dalam mengendalikan perilakunya.',
          'Kebudayaan, yaitu nilai tradisional masyarakat yang secara terang-terangan mewajibkan setiap warga bermain judi sebagai hiburan.',
          'Geografis, yaitu keterbatasan akses terhadap tempat hiburan di sekitar tempat tinggalnya sehingga ia beralih ke dunia maya.',
        ],
        correctIndices: [2],
        explanation:
          'Stres, dorongan kecanduan, dan hilangnya kendali diri = faktor psikologis.',
      },
      {
        id: 'xi2-pg-8',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Preventif di Sekolah',
        stimulus:
          'Menjelang tahun ajaran baru, sebuah SMA membentuk tim agen antiperundungan yang terdiri atas siswa terpilih, mengadakan pelatihan empati bagi seluruh siswa baru, dan memasang kotak pengaduan anonim. Semua kegiatan tersebut dilakukan sebelum ada satu pun laporan kasus perundungan di sekolah itu.',
        prompt:
          'Rangkaian kegiatan sekolah tersebut mencerminkan upaya mengatasi permasalahan sosial yang bersifat?',
        options: [
          'Represif, karena sekolah memberikan sanksi tegas kepada siswa yang terbukti melakukan perundungan terhadap teman sebayanya.',
          'Rehabilitatif, karena sekolah memulihkan kondisi psikologis para korban perundungan yang telah melapor melalui kotak pengaduan.',
          'Koersif, karena sekolah memaksa seluruh siswa baru mengikuti pelatihan dengan ancaman dikeluarkan dari sekolah.',
          'Preventif, karena bertujuan mencegah munculnya perilaku perundungan sebelum benar-benar terjadi di lingkungan sekolah.',
          'Kuratif, karena kegiatan dilakukan untuk menyembuhkan penyakit sosial yang telah menjangkiti hubungan antarsiswa selama ini.',
        ],
        correctIndices: [3],
        explanation:
          'Kegiatan dilakukan sebelum masalah muncul untuk mencegahnya = preventif.',
      },
      {
        id: 'xi2-pg-9',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Represif & Koersif Tambang Ilegal',
        stimulus:
          'Setelah warga berulang kali mengeluhkan kebisingan dan kerusakan lingkungan, petugas gabungan menutup paksa tambang pasir ilegal di bantaran sungai, menyita alat berat, serta menetapkan pemilik tambang sebagai tersangka. Sebelumnya, pengelola tambang telah beberapa kali diberi imbauan, tetapi tidak diindahkan.',
        prompt:
          'Tindakan petugas gabungan tersebut merupakan upaya mengatasi permasalahan sosial yang bersifat?',
        options: [
          'Persuasif, karena petugas telah berulang kali memberikan imbauan dan pendekatan dialogis kepada pengelola tambang pasir ilegal.',
          'Preventif, karena penutupan tambang dimaksudkan mencegah munculnya tambang-tambang baru di seluruh wilayah aliran sungai tersebut.',
          'Rehabilitatif, karena penyitaan alat berat bertujuan memulihkan fungsi sosial pemilik tambang agar kembali ke tengah masyarakat.',
          'Kompromis, karena petugas dan pemilik tambang sepakat menghentikan operasional sambil menunggu keputusan pengadilan.',
          'Represif dan koersif, karena dilakukan setelah pelanggaran terjadi dengan menggunakan kewenangan hukum yang bersifat memaksa.',
        ],
        correctIndices: [4],
        explanation:
          'Penutupan paksa, penyitaan, dan penetapan tersangka setelah imbauan gagal = represif-koersif.',
      },
      {
        id: 'xi2-pg-10',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Peralihan Persaingan Menjadi Konflik',
        stimulus:
          'Dua tim paduan suara dari sekolah berbeda mengikuti lomba tingkat provinsi. Awalnya keduanya berlatih keras untuk meraih juara. Menjelang lomba, pelatih salah satu tim menyebarkan rumor negatif tentang tim lawan dan beberapa anggotanya merusak partitur milik tim lawan agar tim tersebut gagal tampil.',
        prompt:
          'Persaingan antara kedua tim paduan suara tersebut berubah menjadi konflik karena?',
        options: [
          'Kedua tim berasal dari sekolah yang berbeda sehingga perbedaan asal secara otomatis menimbulkan permusuhan di antara mereka.',
          'Hadiah juara yang diperebutkan bernilai besar sehingga semua peserta lomba pasti terlibat pertentangan dengan peserta lainnya.',
          'Pelatih kedua tim memiliki metode latihan yang berbeda sehingga terjadi perubahan sosial secara cepat di dalam tim.',
          'Masing-masing pihak tidak lagi sekadar berusaha mengungguli, tetapi berupaya menghancurkan atau menyingkirkan pihak lawan.',
          'Panitia menetapkan penilaian yang ketat sehingga persaingan secara otomatis berubah menjadi pertentangan terbuka.',
        ],
        correctIndices: [3],
        explanation:
          'Persaingan menjadi konflik bila pihak-pihak berusaha menyingkirkan/menghancurkan lawan, bukan sekadar mengungguli.',
      },
      {
        id: 'xi2-pg-11',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Konflik — Perbedaan Antarindividu',
        stimulus:
          'Dua tetangga di sebuah perumahan sering bersitegang. Pak Arman berwatak keras dan suka bicara lantang, sedangkan Pak Budi sangat sensitif dan mudah tersinggung. Hal-hal sepele seperti suara motor di pagi hari kerap memicu adu mulut yang berujung pada saling tidak bertegur sapa selama berminggu-minggu.',
        prompt:
          'Faktor utama penyebab konflik antara kedua tetangga tersebut adalah?',
        options: [
          'Perbedaan kebudayaan, yaitu benturan nilai suku dan agama yang dianut oleh masing-masing keluarga di lingkungan tersebut.',
          'Perbedaan kepentingan, yaitu perebutan sumber daya ekonomi yang bernilai tinggi antara kedua keluarga di perumahan itu.',
          'Perubahan sosial yang berlangsung cepat sehingga kedua tetangga sulit menyesuaikan diri dengan teknologi komunikasi modern.',
          'Ketimpangan distribusi pendapatan yang menciptakan kecemburuan sosial terpendam antara kedua kepala keluarga tersebut.',
          'Perbedaan antarindividu, yaitu perbedaan watak, perasaan, dan pendirian yang memicu salah paham dalam interaksi sehari-hari.',
        ],
        correctIndices: [4],
        explanation:
          'Perbedaan watak, perasaan, dan pendirian = faktor perbedaan antarindividu.',
      },
      {
        id: 'xi2-pg-12',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Konflik — Perbedaan Kepentingan',
        stimulus:
          'Para petani di hilir sungai mengeluhkan air irigasi yang keruh dan berkurang sejak beroperasinya tambang pasir di hulu. Pengusaha tambang berdalih bahwa kegiatan mereka menyerap ratusan tenaga kerja dan menyumbang pendapatan daerah. Kedua pihak sama-sama merasa berhak atas pemanfaatan sungai tersebut.',
        prompt:
          'Faktor penyebab konflik antara petani dan pengusaha tambang tersebut adalah?',
        options: [
          'Perbedaan kebudayaan, karena petani menganut nilai agraris sedangkan pengusaha tambang menganut nilai kebudayaan asing.',
          'Perbedaan kepentingan dalam memanfaatkan sumber daya alam yang sama, yaitu sungai, untuk tujuan ekonomi yang saling bertentangan.',
          'Perbedaan antarindividu, karena para petani memiliki watak lebih tertutup dibandingkan para pengusaha tambang di daerah tersebut.',
          'Perubahan sosial cepat, karena petani tidak mampu mengikuti perkembangan teknologi pertambangan pasir modern yang digunakan.',
          'Perbedaan ras, karena pengusaha tambang berasal dari kelompok etnis berbeda dari petani yang menetap di hilir sungai.',
        ],
        correctIndices: [1],
        explanation:
          'Pemanfaatan sungai untuk tujuan bertentangan (pertanian vs pertambangan) = perbedaan kepentingan.',
      },
      {
        id: 'xi2-pg-13',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Konflik — Perubahan Sosial Cepat',
        stimulus:
          'Kehadiran layanan transportasi daring dalam waktu singkat mengubah pola mobilitas masyarakat kota. Pengemudi ojek pangkalan yang telah puluhan tahun mencari nafkah merasa kehilangan penumpang dan menganggap pengemudi daring melanggar "wilayah" mereka. Beberapa kali terjadi pengadangan dan perusakan kendaraan di sekitar stasiun.',
        prompt:
          'Faktor yang melatarbelakangi konflik antara pengemudi ojek pangkalan dan pengemudi daring tersebut adalah?',
        options: [
          'Perbedaan ras dan agama antara pengemudi pangkalan dan pengemudi daring yang telah saling bermusuhan secara turun-temurun.',
          'Perbedaan kepribadian yang melekat pada setiap pengemudi sehingga mereka tidak mampu bekerja berdampingan di lokasi yang sama.',
          'Perubahan sosial yang berlangsung cepat sehingga sebagian kelompok belum siap menyesuaikan diri dengan nilai dan pola kerja yang baru.',
          'Kegagalan pemerintah menetapkan tarif tunggal bagi seluruh jenis transportasi umum yang beroperasi di sekitar stasiun kereta.',
          'Lemahnya pendidikan formal pengemudi ojek pangkalan sehingga mereka menolak seluruh bentuk teknologi digital dalam pekerjaannya.',
        ],
        correctIndices: [2],
        explanation:
          'Perubahan cepat (teknologi transportasi daring) yang menimbulkan ketidaksiapan penyesuaian = faktor perubahan sosial.',
      },
      {
        id: 'xi2-pg-14',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Horizontal vs Konflik Vertikal (Tabel)',
        stimulus:
          'Perhatikan tabel berikut!\n| Kasus | Pihak yang Berkonflik | Pokok Persoalan |\n| --- | --- | --- |\n| Kasus I | Dua kelompok remaja dari kampung yang berbeda | Saling serang karena merasa kampungnya dihina |\n| Kasus II | Petani plasma dan perusahaan inti | Tuntutan pembagian hasil panen yang lebih adil |\n| Kasus III | Guru honorer dan pemerintah daerah | Tuntutan pengangkatan status kepegawaian |',
        prompt:
          'Berdasarkan kedudukan pihak-pihak yang berkonflik, pernyataan yang tepat mengenai bentuk konflik pada tabel tersebut adalah?',
        options: [
          'Kasus I dan Kasus II merupakan konflik horizontal, sedangkan Kasus III merupakan konflik vertikal.',
          'Kasus II dan Kasus III merupakan konflik horizontal, sedangkan Kasus I merupakan konflik vertikal.',
          'Kasus I merupakan konflik horizontal, sedangkan Kasus II dan Kasus III merupakan konflik vertikal.',
          'Ketiga kasus tersebut merupakan konflik horizontal karena seluruhnya terjadi di wilayah yang sama.',
          'Ketiga kasus tersebut merupakan konflik vertikal karena seluruhnya melibatkan tuntutan atas hak tertentu.',
        ],
        correctIndices: [2],
        explanation:
          'Kasus I: pihak setara = horizontal; Kasus II & III: pihak dengan kedudukan/kekuasaan tidak setara = vertikal.',
      },
      {
        id: 'xi2-pg-15',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Fungsional',
        stimulus:
          'Dalam rapat evaluasi sebuah koperasi sekolah, pengurus dan anggota berdebat keras mengenai pengelolaan keuntungan. Perdebatan tersebut membuka praktik pencatatan yang kurang transparan. Setelah rapat, disusun prosedur pelaporan keuangan baru yang disepakati bersama, dan kepercayaan anggota terhadap pengurus meningkat.',
        prompt:
          'Konflik dalam rapat tersebut dikategorikan sebagai konflik fungsional karena?',
        options: [
          'Perdebatan berlangsung secara lisan tanpa kekerasan fisik sehingga seluruh konflik pasti bersifat fungsional.',
          'Pengurus koperasi memenangkan seluruh argumen sehingga posisi kepemimpinan mereka semakin kuat dalam organisasi.',
          'Konflik terjadi di lingkungan sekolah yang secara kelembagaan tidak mungkin menimbulkan dampak negatif apa pun.',
          'Pertentangan yang terjadi justru menghasilkan perbaikan sistem dan memperkuat kepercayaan di dalam kelompok.',
          'Seluruh anggota menyetujui usulan pengurus tanpa perubahan sehingga perbedaan pendapat hilang sepenuhnya.',
        ],
        correctIndices: [3],
        explanation:
          'Konflik fungsional membawa dampak positif (perbaikan sistem, peningkatan kepercayaan) bagi kelompok.',
      },
      {
        id: 'xi2-pg-16',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Realistis',
        stimulus:
          'Ratusan pekerja pabrik sepatu melakukan mogok kerja untuk menuntut kenaikan upah sesuai kebutuhan hidup layak, pembayaran uang lembur tepat waktu, dan jaminan kesehatan. Manajemen kemudian bersedia berunding. Tuntutan para pekerja jelas, terukur, dan dapat dinegosiasikan.',
        prompt:
          'Konflik antara pekerja dan manajemen tersebut dikategorikan sebagai konflik realistis karena?',
        options: [
          'Konflik didasari tuntutan yang jelas dan dapat dinegosiasikan, serta bertujuan memperoleh hasil tertentu yang diinginkan pihak yang berkonflik.',
          'Konflik muncul dari rasa permusuhan yang mendalam terhadap manajemen tanpa tujuan tertentu yang hendak dicapai oleh para pekerja.',
          'Konflik terjadi secara spontan sebagai pelampiasan emosi para pekerja akibat kelelahan fisik selama bekerja di pabrik sepatu.',
          'Konflik melibatkan kelompok dengan kedudukan sosial setara sehingga tidak ada pihak yang memiliki kekuasaan lebih besar.',
          'Konflik berlangsung dengan kekerasan fisik yang menimbulkan kerugian material besar bagi pabrik dan seluruh pekerjanya.',
        ],
        correctIndices: [0],
        explanation:
          'Konflik realistis berangkat dari tuntutan/tujuan yang jelas dan dapat dirundingkan.',
      },
      {
        id: 'xi2-pg-17',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Nonrealistis',
        stimulus:
          'Setelah kekalahan timnya, kelompok suporter A menyerang kendaraan berpelat luar kota yang melintas, padahal pemiliknya tidak ada hubungan dengan pertandingan. Mereka mengaku hanya ingin "melampiaskan kekesalan" dan "membalas dendam lama" terhadap suporter kelompok B. Tidak ada tuntutan apa pun yang diajukan.',
        prompt:
          'Konflik tersebut digolongkan sebagai konflik nonrealistis karena?',
        options: [
          'Para pelaku bertindak secara berkelompok sehingga setiap tindakan mereka dianggap sebagai ekspresi kekuasaan yang sah.',
          'Kelompok suporter memperjuangkan hak ekonomi tertentu dari pihak penyelenggara pertandingan yang berlaku tidak adil.',
          'Tindakan dilakukan untuk melampiaskan ketegangan dan permusuhan, bukan untuk mencapai tujuan tertentu yang dapat dirundingkan.',
          'Konflik berakhir dengan kesepakatan damai antara kedua kelompok suporter melalui perantaraan aparat keamanan setempat.',
          'Pihak yang berkonflik menempati posisi tidak setara sehingga salah satu pihak berwenang memaksakan keputusan.',
        ],
        correctIndices: [2],
        explanation:
          'Konflik nonrealistis merupakan pelampiasan ketegangan/permusuhan tanpa tujuan yang jelas dan dapat dirundingkan.',
      },
      {
        id: 'xi2-pg-18',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Kultural',
        stimulus:
          'Di sebuah komunitas, ungkapan "perempuan cukup di dapur, tidak perlu sekolah tinggi" terus diwariskan melalui nasihat orang tua, pidato adat, dan cerita rakyat. Akibatnya, pengabaian hak pendidikan perempuan dianggap wajar dan tidak pernah dipersoalkan oleh warga.',
        prompt:
          'Konsep kekerasan yang paling tepat menggambarkan peran nilai, simbol, dan tradisi dalam membenarkan perlakuan tidak adil tersebut adalah?',
        options: [
          'Kekerasan langsung, yaitu tindakan fisik yang secara terbuka melukai korban oleh pelaku yang dapat diidentifikasi dengan jelas.',
          'Kekerasan struktural, yaitu ketidakadilan yang tertanam dalam sistem dan lembaga sehingga membatasi kesempatan hidup kelompok tertentu.',
          'Kekerasan fisik berkelompok, yaitu pengeroyokan yang dilakukan sekelompok orang terhadap anggota komunitas lain di tempat umum.',
          'Kekerasan kultural, yaitu aspek budaya yang digunakan untuk membenarkan atau menormalkan kekerasan langsung maupun struktural.',
          'Kekerasan psikologis individual, yaitu teror mental yang dilakukan seseorang terhadap orang lain dalam hubungan pribadi.',
        ],
        correctIndices: [3],
        explanation:
          'Nilai, simbol, dan tradisi yang melegitimasi ketidakadilan = kekerasan kultural.',
      },
      {
        id: 'xi2-pg-19',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dampak Positif Konflik Sosial',
        stimulus:
          'Setelah terjadi pertentangan antara warga dan pengelola perumahan mengenai tarif keamanan, warga membentuk paguyuban yang solid dan menyusun aturan iuran yang transparan. Pengelola kemudian bersedia berdialog secara rutin. Warga yang semula tidak saling mengenal kini aktif bekerja sama dalam berbagai kegiatan lingkungan.',
        prompt:
          'Dampak positif konflik yang tampak pada ilustrasi tersebut adalah?',
        options: [
          'Menurunnya rasa percaya diri warga karena merasa berhadapan dengan pihak pengelola yang memiliki kekuasaan lebih besar.',
          'Hilangnya seluruh perbedaan kepentingan antara warga dan pengelola sehingga dialog tidak diperlukan lagi di masa mendatang.',
          'Meningkatnya jarak sosial antarwarga karena terbentuknya paguyuban yang bersifat eksklusif dan tertutup bagi pendatang.',
          'Berubahnya kepribadian seluruh warga menjadi lebih agresif dalam memperjuangkan kepentingan pribadi masing-masing.',
          'Meningkatnya solidaritas dan kerja sama internal warga serta terbentuknya aturan atau mekanisme baru yang lebih adil.',
        ],
        correctIndices: [4],
        explanation:
          'Konflik dapat memperkuat solidaritas internal dan melahirkan aturan/mekanisme baru.',
      },
      {
        id: 'xi2-pg-20',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dampak Negatif Konflik Sosial',
        stimulus:
          'Dua kelompok etnis di sebuah kota pernah terlibat bentrokan besar sepuluh tahun lalu. Meski kini tidak ada kekerasan, warga masih memilih permukiman dan sekolah yang hanya dihuni kelompoknya sendiri. Pernikahan lintas kelompok jarang terjadi dan setiap isu kecil mudah memicu saling curiga.',
        prompt:
          'Dampak negatif konflik yang paling tepat menggambarkan kondisi masyarakat tersebut adalah?',
        options: [
          'Menguatnya prasangka dan jarak sosial yang merusak integrasi dan kepercayaan antarkelompok dalam jangka panjang.',
          'Meningkatnya solidaritas antarkelompok yang berhasil mempersatukan seluruh warga kota dalam satu identitas bersama.',
          'Berkurangnya jumlah penduduk kota secara drastis akibat perpindahan warga ke luar daerah dalam jumlah besar.',
          'Berubahnya struktur pemerintahan kota yang membuat pemerintah daerah kehilangan kewenangan atas wilayah permukiman.',
          'Munculnya kesadaran kolektif baru bahwa perbedaan etnis merupakan kekayaan budaya yang harus dirayakan bersama.',
        ],
        correctIndices: [0],
        explanation:
          'Prasangka, segregasi, dan menurunnya kepercayaan antarkelompok = dampak negatif konflik.',
      },
      {
        id: 'xi2-pg-21',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Mediasi',
        stimulus:
          'Warga sebuah kampung berselisih dengan pengembang perumahan terkait saluran air yang tertutup bangunan. Kedua pihak sepakat meminta seorang akademisi teknik sipil yang netral untuk membantu mencari solusi. Akademisi tersebut menyampaikan beberapa alternatif penyelesaian, tetapi keputusan akhir sepenuhnya berada di tangan warga dan pengembang.',
        prompt:
          'Bentuk akomodasi yang diterapkan dalam penyelesaian perselisihan tersebut adalah?',
        options: [
          'Arbitrase, karena akademisi tersebut menjatuhkan keputusan yang wajib dipatuhi oleh warga maupun pihak pengembang.',
          'Mediasi, karena pihak ketiga yang netral hanya menawarkan alternatif solusi tanpa berwenang memutuskan perkara.',
          'Ajudikasi, karena perselisihan diselesaikan melalui persidangan resmi di pengadilan negeri dengan alat bukti dan saksi.',
          'Koersi, karena akademisi memaksa warga dan pengembang menerima solusi dengan ancaman sanksi hukum yang tegas.',
          'Stalemate, karena kedua pihak berhenti berselisih dengan sendirinya ketika kekuatan masing-masing dianggap seimbang.',
        ],
        correctIndices: [1],
        explanation:
          'Pihak ketiga netral yang hanya memberi saran/alternatif tanpa kewenangan memutus = mediasi.',
      },
      {
        id: 'xi2-pg-22',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Arbitrase',
        stimulus:
          'Dua perusahaan logistik berselisih tentang pembatalan kontrak pengiriman. Dalam perjanjian awal, keduanya sepakat bahwa sengketa akan diselesaikan melalui lembaga arbitrase, bukan pengadilan. Majelis arbiter yang dipilih bersama memeriksa dokumen dan menjatuhkan putusan yang mengikat kedua perusahaan.',
        prompt:
          'Karakteristik utama yang menjadikan penyelesaian sengketa tersebut sebagai arbitrase adalah?',
        options: [
          'Pihak ketiga hanya mempertemukan keinginan pihak-pihak yang bertikai tanpa menjatuhkan keputusan apa pun.',
          'Putusan dijatuhkan oleh hakim negara dalam pengadilan resmi berdasarkan hukum acara yang berlaku secara nasional.',
          'Kedua pihak saling mengurangi tuntutan secara sukarela tanpa melibatkan pihak ketiga dalam proses penyelesaian.',
          'Pihak ketiga dipilih atas kesepakatan bersama dan memiliki kewenangan memberikan putusan yang mengikat para pihak.',
          'Salah satu pihak memaksakan kehendak kepada pihak lainnya dengan memanfaatkan posisi kekuasaan yang lebih kuat.',
        ],
        correctIndices: [3],
        explanation:
          'Arbitrase: pihak ketiga dipilih bersama dan putusannya mengikat.',
      },
      {
        id: 'xi2-pg-23',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Kompromi',
        stimulus:
          'Dua organisasi siswa, OSIS dan klub futsal, sama-sama memerlukan lapangan sekolah pada sore hari. Setelah berunding, OSIS bersedia menggunakan lapangan pada hari Senin dan Rabu, sedangkan klub futsal menggunakannya pada hari Selasa dan Kamis. Keduanya melepaskan sebagian tuntutan awalnya.',
        prompt:
          'Bentuk akomodasi yang digunakan oleh kedua organisasi tersebut adalah?',
        options: [
          'Koersi, karena salah satu organisasi memaksakan jadwal pemakaian lapangan dengan ancaman sanksi dari pihak sekolah.',
          'Kompromi, karena kedua pihak saling mengurangi tuntutan agar tercapai penyelesaian yang dapat diterima bersama.',
          'Arbitrase, karena kepala sekolah menjatuhkan keputusan jadwal pemakaian lapangan yang mengikat kedua organisasi.',
          'Stalemate, karena kedua organisasi menghentikan pertentangan setelah sama-sama kehabisan tenaga untuk melanjutkannya.',
          'Toleransi, karena kedua organisasi membiarkan perbedaan kepentingan tanpa melakukan perundingan apa pun sebelumnya.',
        ],
        correctIndices: [1],
        explanation:
          'Kompromi: masing-masing pihak mengurangi tuntutan agar tercapai penyelesaian bersama.',
      },
      {
        id: 'xi2-pg-24',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Cease-fire',
        stimulus:
          'Dua desa bertetangga yang berselisih soal batas wilayah hutan adat sepakat menghentikan sementara seluruh aktivitas penebangan dan penjagaan bersenjata selama tiga bulan. Penghentian tersebut dilakukan sambil menunggu hasil pengukuran ulang oleh tim pemerintah. Pokok sengketa belum diselesaikan.',
        prompt:
          'Bentuk akomodasi yang dilakukan kedua desa tersebut adalah?',
        options: [
          'Stalemate, yaitu berhentinya konflik karena kekuatan kedua pihak seimbang sehingga tidak ada yang dapat melanjutkan pertentangan.',
          'Konsiliasi, yaitu pertemuan pihak-pihak berselisih melalui lembaga khusus yang merumuskan kesepakatan akhir secara tuntas.',
          'Ajudikasi, yaitu penyelesaian sengketa batas wilayah melalui persidangan di pengadilan yang menghasilkan putusan tetap.',
          'Toleransi, yaitu sikap saling menghargai perbedaan tanpa kesepakatan formal sehingga tidak perlu ada pembatasan aktivitas.',
          'Cease-fire, yaitu penangguhan permusuhan atau kegiatan konflik untuk sementara waktu guna memberi ruang bagi perundingan.',
        ],
        correctIndices: [4],
        explanation:
          'Penghentian sementara kegiatan konflik sambil menunggu perundingan = cease-fire.',
      },
      {
        id: 'xi2-pg-25',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Koersi',
        stimulus:
          'Sebuah perusahaan perkebunan memanfaatkan kekuatannya untuk meminta warga di sekitar kebun menerima ganti rugi sepihak yang nilainya sangat rendah. Warga yang menolak diancam dikeluarkan dari pekerjaan dan dilaporkan kepada aparat. Karena takut, akhirnya warga menandatangani surat penyerahan lahan.',
        prompt:
          'Bentuk akomodasi yang terjadi dalam kasus tersebut adalah?',
        options: [
          'Kompromi, yaitu penyelesaian yang dicapai karena kedua pihak sama-sama mengurangi tuntutan secara sukarela dan seimbang.',
          'Koersi, yaitu akomodasi yang terjadi karena paksaan dan pihak yang lemah terpaksa tunduk pada pihak yang lebih kuat.',
          'Konsiliasi, yaitu penyelesaian melalui lembaga yang mempertemukan keinginan kedua pihak untuk mencapai kesepakatan damai.',
          'Toleransi, yaitu sikap saling menghargai yang tumbuh dari kesadaran warga tanpa tekanan dan tanpa kesepakatan formal.',
          'Arbitrase, yaitu penyelesaian oleh pihak ketiga yang dipilih bersama dan putusannya mengikat kedua pihak yang bersengketa.',
        ],
        correctIndices: [1],
        explanation:
          'Penyerahan karena ancaman dan paksaan pihak kuat = koersi.',
      },
      {
        id: 'xi2-pg-26',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Toleransi',
        stimulus:
          'Di sebuah pabrik, karyawan berasal dari beragam agama dan suku. Setiap karyawan bebas menjalankan ibadah dan mengenakan busana adat pada hari tertentu. Mereka saling menyesuaikan jam istirahat tanpa pernah menyusun perjanjian tertulis. Hubungan kerja tetap harmonis dan tidak pernah terjadi perselisihan.',
        prompt:
          'Bentuk akomodasi yang tercermin dalam hubungan antarkaryawan tersebut adalah?',
        options: [
          'Ajudikasi, yaitu penyelesaian perbedaan melalui lembaga peradilan yang menerapkan hukum positif secara formal dan mengikat.',
          'Arbitrase, yaitu penyelesaian perbedaan oleh pihak ketiga yang ditunjuk bersama dengan putusan yang mengikat para pihak.',
          'Koersi, yaitu kepatuhan karyawan karena adanya ancaman sanksi berat dari manajemen apabila melanggar aturan perusahaan.',
          'Toleransi, yaitu akomodasi tanpa persetujuan formal yang tumbuh dari sikap saling menghargai perbedaan.',
          'Asimilasi, yaitu peleburan seluruh tradisi karyawan minoritas ke dalam budaya karyawan mayoritas hingga perbedaan lenyap.',
        ],
        correctIndices: [3],
        explanation:
          'Akomodasi tanpa persetujuan formal yang lahir dari sikap saling menghargai = toleransi.',
      },
      {
        id: 'xi2-pg-27',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Ajudikasi (Bagan)',
        stimulus:
          'Perhatikan bagan berikut!\n[Konflik Hubungan Industrial: Pekerja vs Perusahaan]\n▼\n[Perundingan Bipartit dan Mediasi Tidak Mencapai Kesepakatan]\n▼\n[Gugatan ke Pengadilan Hubungan Industrial]\n(Hakim memeriksa bukti dan keterangan saksi)\n▼\n[Putusan Pengadilan yang Mengikat Kedua Pihak]',
        prompt:
          'Berdasarkan bagan alur penyelesaian perselisihan tersebut, tahap akhir penyelesaian merupakan bentuk akomodasi berupa?',
        options: [
          'Ajudikasi, karena perselisihan diselesaikan melalui lembaga peradilan formal yang menjatuhkan putusan mengikat.',
          'Konsiliasi, karena lembaga hanya mempertemukan keinginan kedua pihak untuk merumuskan kesepakatan secara sukarela.',
          'Mediasi, karena pihak ketiga yang netral hanya menawarkan solusi tanpa berwenang menjatuhkan putusan.',
          'Kompromi, karena pekerja dan perusahaan saling mengurangi tuntutan melalui perundingan langsung tanpa pihak ketiga.',
          'Stalemate, karena pekerja dan perusahaan berhenti berselisih secara alami setelah kekuatan keduanya dianggap seimbang.',
        ],
        correctIndices: [0],
        explanation:
          'Penyelesaian melalui pengadilan dengan putusan mengikat = ajudikasi.',
      },
      // --- PGK 5 Soal ---
      {
        id: 'xi2-pgk-1',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Upaya Preventif & Koersif',
        stimulus:
          'Maraknya penyebaran hoaks kesehatan di grup percakapan keluarga membuat sebagian warga menolak imunisasi sehingga kasus campak meningkat. Pemerintah daerah menggelar literasi digital bersama tokoh masyarakat, dan memberikan sanksi administratif kepada akun penyebar hoaks yang terbukti sengaja menyesatkan publik.',
        prompt:
          'Berdasarkan analisis sosiologis terhadap fenomena tersebut, dua pernyataan yang paling tepat adalah?',
        options: [
          'Lonjakan kasus campak termasuk latent social problem karena sama sekali tidak diketahui oleh masyarakat maupun pemerintah.',
          'Literasi digital bersama tokoh masyarakat merupakan upaya preventif agar warga tidak terpengaruh hoaks kesehatan sejak dini.',
          'Hoaks kesehatan bersumber dari faktor biologis karena penyebarannya menular dari satu orang ke orang lain seperti virus.',
          'Sanksi administratif bagi akun penyebar hoaks merupakan upaya koersif karena menggunakan kewenangan resmi yang bersifat memaksa.',
          'Sanksi administratif merupakan upaya rehabilitatif karena bertujuan memulihkan kesehatan warga yang terjangkit campak.',
        ],
        correctIndices: [1, 3],
        explanation:
          'Literasi digital = preventif; sanksi resmi yang memaksa = koersif.',
      },
      {
        id: 'xi2-pgk-2',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Analisis Statistik Konflik Horizontal & Realistis',
        stimulus:
          'Perhatikan data berikut:\nSurvei Konflik Sosial Provinsi Z (Tahun 2025):\n• Konflik pemanfaatan lahan dan sumber daya alam: 42%\n• Konflik antarkelompok pemuda/suporter: 28%\n• Konflik antara buruh dan perusahaan terkait upah dan kondisi kerja: 18%\n• Konflik antarwarga bernuansa SARA di lingkungan permukiman: 12%',
        prompt:
          'Berdasarkan data hasil survei konflik sosial tersebut, dua kesimpulan sosiologis yang sesuai dengan klasifikasi bentuk konflik adalah?',
        options: [
          'Konflik antarkelompok pemuda/suporter dan konflik antarwarga bernuansa SARA tergolong konflik horizontal dengan total persentase 40%.',
          'Seluruh konflik pada data tergolong konflik vertikal karena melibatkan kelompok dalam jumlah besar di tingkat provinsi.',
          'Konflik buruh dan perusahaan sebesar 18% umumnya tergolong konflik realistis karena didasari tuntutan yang jelas terkait upah dan kondisi kerja.',
          'Konflik antarwarga bernuansa SARA sebesar 12% tergolong konflik realistis karena selalu bertujuan memperoleh keuntungan ekonomi.',
          'Tingginya konflik lahan sebesar 42% membuktikan bahwa konflik sosial tidak mungkin diselesaikan melalui bentuk akomodasi apa pun.',
        ],
        correctIndices: [0, 2],
        explanation:
          '28% + 12% = 40% konflik horizontal (pihak setara); konflik buruh-perusahaan berdasar tuntutan jelas = realistis.',
      },
      {
        id: 'xi2-pgk-3',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Urutan Akomodasi — Mediasi ke Arbitrase',
        stimulus:
          'Perselisihan antara pengurus RW dan pedagang pasar kaget mengenai jam berjualan sempat berlarut-larut. Mula-mula, kepala kelurahan menghadirkan seorang tokoh masyarakat netral yang memberikan beberapa usulan penyelesaian, tetapi keputusan akhir tetap ada pada kedua pihak. Karena belum ada titik temu, kedua pihak kemudian sepakat menyerahkan perkara kepada majelis yang mereka tunjuk bersama dan berjanji mematuhi putusannya.',
        prompt:
          'Dua bentuk akomodasi yang terjadi secara berurutan dalam penyelesaian perselisihan tersebut adalah?',
        options: [
          'Arbitrase pada tahap awal, karena tokoh netral yang dihadirkan kelurahan berwenang menjatuhkan putusan mengikat.',
          'Ajudikasi pada tahap berikutnya, karena majelis yang ditunjuk bersama merupakan hakim pengadilan negeri.',
          'Mediasi pada tahap awal, karena tokoh netral hanya memberikan usulan tanpa kewenangan memutus perkara.',
          'Koersi pada kedua tahap, karena pihak kelurahan memaksa pengurus RW dan pedagang menerima keputusan.',
          'Arbitrase pada tahap berikutnya, karena majelis ditunjuk bersama dan putusannya wajib dipatuhi kedua pihak.',
        ],
        correctIndices: [2, 4],
        explanation:
          'Tokoh netral yang hanya memberi usulan = mediasi; majelis ditunjuk bersama dengan putusan mengikat = arbitrase.',
      },
      {
        id: 'xi2-pgk-4',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Langsung vs Struktural',
        stimulus:
          'Di sebuah kawasan industri, seorang pekerja outsourcing dipukul oleh mandor karena dianggap lamban. Sementara itu, kebijakan perusahaan hanya memberikan tunjangan kesehatan dan kenaikan upah berkala kepada karyawan tetap, sehingga pekerja outsourcing sulit keluar dari kemiskinan meskipun telah bekerja bertahun-tahun.',
        prompt:
          'Berdasarkan konsep kekerasan dalam sosiologi, dua pernyataan yang paling tepat mengenai kasus tersebut adalah?',
        options: [
          'Pemukulan oleh mandor merupakan kekerasan langsung karena ada pelaku, korban, dan tindakan yang dapat diamati secara jelas.',
          'Pemukulan oleh mandor merupakan kekerasan struktural karena terjadi di dalam lingkungan kerja yang memiliki tingkatan jabatan.',
          'Kebijakan perusahaan merupakan kekerasan langsung karena ada pihak yang jelas bertanggung jawab atas penetapan aturan tersebut.',
          'Kebijakan yang membatasi hak pekerja outsourcing merupakan kekerasan struktural karena ketidakadilan tertanam dalam sistem perusahaan.',
          'Kedua peristiwa merupakan kekerasan kultural karena sama-sama terjadi di lingkungan kerja yang memiliki budaya perusahaan.',
        ],
        correctIndices: [0, 3],
        explanation:
          'Tindakan fisik nyata = kekerasan langsung; ketidakadilan dalam sistem/kebijakan = kekerasan struktural.',
      },
      {
        id: 'xi2-pgk-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Perbandingan Konflik Fungsional-Realistis vs Destruktif-Nonrealistis',
        stimulus:
          'Perhatikan tabel berikut:\n| Aspek | Konflik P | Konflik Q |\n| --- | --- | --- |\n| Pemicu | Tuntutan transparansi dana kegiatan organisasi | Dendam lama antarkelompok yang tidak pernah dibicarakan |\n| Cara berlangsung | Debat dalam rapat resmi yang dipimpin pembina | Bentrokan massa di jalan pada malam hari |\n| Hasil | Aturan pelaporan baru dan meningkatnya kepercayaan anggota | Korban luka, fasilitas umum rusak, dan hubungan antarwarga retak |',
        prompt:
          'Berdasarkan perbandingan karakteristik pada tabel tersebut, dua pernyataan yang paling tepat adalah?',
        options: [
          'Konflik P tergolong konflik nonrealistis karena berlangsung dalam rapat sehingga tidak memiliki tujuan yang dapat dicapai.',
          'Konflik P tergolong konflik fungsional dan realistis karena berangkat dari tuntutan jelas serta menghasilkan perbaikan bagi kelompok.',
          'Konflik Q tergolong konflik fungsional karena melibatkan banyak orang sehingga meningkatkan solidaritas seluruh warga.',
          'Konflik P dan Konflik Q sama-sama tergolong destruktif karena keduanya diawali dengan pertentangan antarpihak.',
          'Konflik Q tergolong konflik destruktif dan nonrealistis karena dipicu dendam serta menimbulkan kerugian dan keretakan sosial.',
        ],
        correctIndices: [1, 4],
        explanation:
          'Tuntutan jelas + hasil positif = fungsional/realistis; dendam + kerugian = destruktif/nonrealistis.',
      },
      // --- Benar/Salah 5 Soal (3 pernyataan per soal) ---
      {
        id: 'xi2-bs-1',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Latent vs Manifest Social Problem',
        stimulus:
          'Bantuan sosial tunai untuk warga miskin di Desa Sari berhasil meringankan beban biaya hidup keluarga. Namun beberapa tahun kemudian, sebagian warga enggan bekerja dan tradisi gotong royong memudar karena merasa cukup mengandalkan bantuan. Dampak ini tidak diperkirakan oleh para perancang program.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Memudarnya gotong royong dan munculnya ketergantungan merupakan latent social problem karena tidak diperhitungkan sejak perencanaan program.',
          'Dampak tersebut merupakan manifest social problem karena telah disadari dan ditargetkan sejak awal program.',
          'Berdasarkan narasi, program bantuan sosial tunai terbukti gagal meringankan beban biaya hidup warga.',
        ],
        correctIndices: [1, 0, 0],
        explanation:
          '1) Benar, dampak muncul di luar tujuan awal dan baru disadari kemudian. 2) Salah, dampak tidak ditargetkan sejak awal. 3) Salah, narasi menyebut program berhasil meringankan beban biaya hidup.',
      },
      {
        id: 'xi2-bs-2',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Upaya Preventif, Represif & Rehabilitatif',
        stimulus:
          'Pemerintah kota memerangi peredaran rokok elektrik pada anak. Kegiatannya meliputi penyuluhan di sekolah, razia penjualan di kios sekitar sekolah disertai penyegelan toko yang melanggar, dan layanan konseling berhenti merokok bagi pelajar yang sudah menjadi pengguna.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Penyuluhan di sekolah merupakan upaya preventif karena bertujuan mencegah anak mulai menggunakan rokok elektrik.',
          'Penyegelan toko yang melanggar merupakan upaya rehabilitatif karena memulihkan kondisi pelajar pengguna.',
          'Layanan konseling berhenti merokok bagi pelajar pengguna merupakan upaya rehabilitatif.',
        ],
        correctIndices: [1, 0, 1],
        explanation:
          '1) Benar, penyuluhan mencegah masalah meluas (preventif). 2) Salah, penyegelan adalah tindakan represif/koersif, bukan pemulihan korban. 3) Benar, konseling memulihkan pengguna termasuk rehabilitatif.',
      },
      {
        id: 'xi2-bs-3',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Akomodasi — Mediasi, Kompromi & Arbitrase',
        stimulus:
          'Pengelola tempat wisata dan warga sekitar berselisih soal pembagian retribusi parkir. Kepala desa mendatangkan tokoh netral dari kecamatan yang hanya memfasilitasi dialog dan memberikan saran. Akhirnya, kedua pihak sepakat membagi hasil retribusi 60:40 setelah masing-masing menurunkan tuntutan awalnya.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Peran tokoh netral dari kecamatan tersebut merupakan arbitrase karena menghasilkan kesepakatan pembagian retribusi.',
          'Pembagian retribusi 60:40 setelah kedua pihak menurunkan tuntutan merupakan bentuk kompromi.',
          'Apabila tokoh netral tersebut ditunjuk bersama dan putusannya wajib ditaati, bentuk akomodasinya menjadi arbitrase.',
        ],
        correctIndices: [0, 1, 1],
        explanation:
          '1) Salah, tokoh netral hanya memfasilitasi dan memberi saran tanpa kewenangan memutus (mediasi). 2) Benar, menurunkan tuntutan = kompromi. 3) Benar, putusan pihak ketiga yang mengikat = arbitrase.',
      },
      {
        id: 'xi2-bs-4',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Struktural & Kekerasan Kultural',
        stimulus:
          'Di sebuah kabupaten, pembangunan jalan dan jaringan internet hanya difokuskan di pusat kabupaten, sedangkan desa-desa pegunungan sulit mengakses sekolah, puskesmas, dan pasar. Warga pegunungan juga sering dicap "terbelakang" dalam candaan dan pidato pejabat sehingga keluhan mereka dianggap tidak penting.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Ketimpangan pembangunan yang membatasi akses warga pegunungan terhadap layanan dasar merupakan kekerasan struktural.',
          'Pelabelan "terbelakang" yang membuat keluhan warga dianggap remeh merupakan kekerasan langsung.',
          'Kondisi tersebut dapat memperkuat ketimpangan hidup warga pegunungan dalam jangka panjang.',
        ],
        correctIndices: [1, 0, 1],
        explanation:
          '1) Benar, ketidakadilan tertanam dalam sistem pembangunan. 2) Salah, pelabelan dan wacana yang menormalkan ketidakadilan termasuk kekerasan kultural, bukan langsung. 3) Benar.',
      },
      {
        id: 'xi2-bs-5',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Pengelolaan Konflik Konstruktif vs Destruktif',
        stimulus:
          'Dua kelompok tani di Desa Tirta berselisih mengenai jadwal giliran air. Perdebatan di balai desa berlangsung sengit tetapi tanpa kekerasan, dan menghasilkan sistem giliran air yang adil serta disepakati bersama. Sementara itu, di desa tetangga, perselisihan serupa berakhir dengan pembakaran gubuk tani dan putusnya hubungan kekerabatan antarwarga.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Perselisihan di Desa Tirta tergolong konflik destruktif karena melibatkan perdebatan yang sengit.',
          'Perselisihan di desa tetangga tergolong konflik fungsional karena akhirnya menghasilkan kesepakatan baru.',
          'Perbedaan hasil kedua desa menunjukkan bahwa dampak konflik sangat bergantung pada cara konflik tersebut dikelola.',
        ],
        correctIndices: [0, 0, 1],
        explanation:
          '1) Salah, hasilnya sistem adil bersama sehingga bersifat fungsional. 2) Salah, pembakaran gubuk dan putusnya kekerabatan adalah konflik destruktif. 3) Benar.',
      },
      // --- Uraian 1-3 dikonversi ke PG Analitis 5 Opsi (1+ paragraf per opsi) ---
      {
        id: 'xi2-pg-38',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Manifest vs Latent Social Problem & Penanganan Kecanduan Gim Daring',
        stimulus:
          'Pelajar kecanduan permainan gim daring yang menyisipkan fitur taruhan virtual dan pembelian dalam aplikasi. Banyak orang tua baru menyadarinya setelah anak mencuri uang keluarga, prestasi sekolah menurun tajam, dan anak menarik diri dari pergaulan. Sebagian besar remaja menganggap hal ini sebagai hiburan biasa karena teman-temannya melakukan hal serupa.',
        prompt:
          'Analisislah fenomena kecanduan gim daring tersebut berdasarkan konsep manifest social problem dan latent social problem, jelaskan faktor penyebabnya, serta rumuskan kombinasi upaya preventif, represif, dan rehabilitatif yang paling tepat untuk mengatasinya!',
        options: [
          'Fenomena kecanduan gim daring berfitur taruhan virtual tersebut menempatkan kebiasaan remaja bermain gim hingga larut malam sebagai manifest social problem karena sejak awal disetujui oleh seluruh orang tua, sementara tindakan mencuri uang keluarga dan kemerosotan prestasi sekolah termasuk latent social problem karena bersifat tersembunyi. Penyebab tunggalnya berasal dari kegagalan ekonomi keluarga dalam memenuhi uang saku anak, sehingga penanganannya cukup dilakukan lewat sanksi skorsing di sekolah tanpa perlu tindakan pencegahan maupun konseling psikologis.',
          'Dalam perspektif sosiologi, manifest social problem tampak jelas pada gejala yang meresahkan dan melanggar norma sosial secara nyata—seperti pencurian uang keluarga, kemerosotan prestasi akademik, keretakan hubungan keluarga, dan penarikan diri dari pergaulan—sedangkan latent social problem bersembunyi di balik citra hiburan digital yang dinormalisasi oleh remaja dan luput dari kewaspadaan orang tua hingga dampaknya terlanjur parah. Fenomena ini dipicu faktor psikologis (dorongan adiksi, pelarian dari tekanan, dan lemahnya kendali diri) serta faktor kebudayaan pergaulan sebaya, sehingga penanganannya wajib memadukan upaya preventif (literasi digital dan pembatasan waktu layar), represif (pemblokiran fitur taruhan ilegal dan sanksi tegas bagi pengembang pelanggar aturan), serta rehabilitatif (konseling psikologis, terapi adiksi, dan pendampingan keluarga).',
          'Kecanduan gim daring tersebut semata-mata merupakan masalah politik dan ketimpangan distribusi pendapatan antarwilayah perkotaan sehingga tidak berkaitan dengan manifest maupun latent social problem. Oleh karena itu, langkah paling strategis adalah melarang total kepemilikan seluruh perangkat teknologi komunikasi bagi warga di bawah umur dan menghentikan pembelajaran berbasis daring di sekolah, tanpa menyediakan layanan terapi pemulihan atau literasi digital.',
          'Pencurian uang keluarga dan penarikan diri anak dari pergaulan tergolong manifest social problem yang tidak pernah membawa dampak jangka panjang terhadap struktur keluarga maupun pencapaian belajar siswa, sementara normalisasi gim bertaruh dianggap selalu diketahui oleh pihak sekolah sejak awal. Karena itu, strategi penanganannya cukup mengandalkan upaya rehabilitatif berupa konseling ringan semata tanpa melakukan upaya preventif kepada remaja maupun penindakan hukum terhadap pengelola fitur taruhan virtual.',
          'Manifest social problem dan latent social problem dalam kasus ini memiliki makna identik karena keduanya sama-sama langsung disadari oleh orang tua begitu anak mengunduh aplikasi gim daring. Faktor penyebabnya pun berdiri sendiri hanya karena lemahnya pengawasan guru di luar jam sekolah, sehingga solusi yang efektif cukup berupa ajakan persuasif di kelas tanpa memerlukan pemblokiran fitur taruhan atau pendampingan psikologis bagi pelajar yang sudah mengalami ketergantungan.',
        ],
        correctIndices: [1],
        explanation:
          'Manifest social problem terlihat dari pencurian uang, merosotnya prestasi, dan keretakan hubungan keluarga yang nyata meresahkan; latent social problem adalah normalisasi kecanduan gim berfitur taruhan yang tersembunyi. Faktor penyebab meliputi psikologis dan kebudayaan, dengan solusi terpadu preventif (literasi digital), represif (pemblokiran fitur taruhan), dan rehabilitatif (konseling & terapi).',
      },
      {
        id: 'xi2-pg-39',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Ketimpangan Penguasaan Lahan, Konflik Vertikal & Akomodasi',
        stimulus:
          'Perhatikan tabel data berikut!\n| Indikator Sosial | Kecamatan Lereng Barat | Kecamatan Dataran Timur |\n| --- | --- | --- |\n| Warga tanpa sertifikat lahan | 61% | 12% |\n| Lahan dikuasai perusahaan atau pemilik modal besar | 70% | 25% |\n| Frekuensi konflik warga dengan perusahaan | Tinggi | Rendah |\n| Akses lembaga penyelesaian sengketa (mediasi/peradilan) | Sangat terbatas | Memadai |',
        prompt:
          'Berdasarkan perbandingan indikator pada tabel di atas, manakah analisis yang paling tepat menjelaskan keterkaitan ketimpangan penguasaan lahan dengan tingginya konflik vertikal di Kecamatan Lereng Barat serta bentuk akomodasi yang paling tepat untuk menyelesaikannya?',
        options: [
          'Konflik antara warga dan perusahaan di Kecamatan Lereng Barat terjadi karena mayoritas warga memiliki kekuasaan ekonomi serta posisi tawar jauh lebih dominan dibandingkan pemilik modal besar, sementara 61% warga sengaja tidak mengurus sertifikat lahan demi menghindari aturan daerah. Untuk mengakhirinya, bentuk akomodasi paling tepat adalah mendorong kompetisi bebas di antara kelompok masyarakat agar masing-masing mempertahankan kepentingannya tanpa campur tangan lembaga penyelesaian sengketa.',
          'Tingginya frekuensi konflik di Kecamatan Lereng Barat pada tabel tersebut bersumber dari perbedaan adat istiadat antara penduduk asli pegunungan dan pendatang di Dataran Timur, bukan akibat ketimpangan penguasaan lahan sebesar 70% oleh perusahaan. Dengan demikian, penyelesaian konflik yang paling efektif adalah menerapkan akomodasi koersi oleh perusahaan yang memiliki posisi lebih kuat agar seluruh sengketa lahan dapat dihentikan secara cepat dan sepihak.',
          'Ketimpangan struktural penguasaan lahan di Kecamatan Lereng Barat—di mana 61% warga tidak memiliki sertifikat hukum sementara 70% lahan dikuasai perusahaan besar—menciptakan ketidaksetaraan posisi tawar dalam perebutan sumber daya agraria yang memicu konflik vertikal berulang, serta diperparah oleh sangat terbatasnya akses terhadap lembaga penyelesaian sengketa. Penyelesaian yang paling tepat adalah menghadirkan mediasi atau konsiliasi pada tahap awal melalui pihak ketiga netral guna menyeimbangkan posisi tawar dan menjaga relasi sosial, kemudian dilanjutkan ke mekanisme arbitrase atau ajudikasi (disertai ruang kompromi batas serta kompensasi lahan) apabila kesepakatan gagal dicapai agar terwujud putusan mengikat dan kepastian hukum.',
          'Perbandingan kedua kecamatan menunjukkan bahwa ketimpangan penguasaan lahan di Lereng Barat justru mencegah konflik sosial karena seluruh warga bergantung sepenuhnya kepada perusahaan tanpa memiliki akses terhadap sumber daya ekonomi mana pun. Oleh sebab itu, bentuk akomodasi terbaik adalah segregasi penuh untuk memisahkan secara fisik permukiman warga dari seluruh kawasan usaha milik perusahaan tanpa memperluas akses ke lembaga mediasi atau peradilan.',
          'Frekuensi konflik yang tinggi di Kecamatan Lereng Barat disebabkan semata-mata oleh rendahnya tingkat pendidikan formal masyarakat sehingga mereka gagal memahami kontrak kerja sama perusahaan yang sudah sah menurut hukum. Maka penyelesaiannya tidak memerlukan lembaga arbitrase maupun pengadilan negeri, melainkan cukup melalui sosialisasi lisan dari pihak perusahaan agar warga bersedia menyerahkan sisa lahan mereka tanpa tuntutan kompensasi.',
        ],
        correctIndices: [2],
        explanation:
          'Tingginya warga tanpa sertifikat (61%) dan penguasaan lahan oleh modal besar (70%) menciptakan ketimpangan posisi tawar dalam konflik vertikal warga vs perusahaan, diperburuk akses penyelesaian sengketa yang terbatas. Mediasi/konsiliasi netral di tahap awal dan arbitrase/ajudikasi jika buntu (plus kompromi kompensasi) memberi kepastian hukum sekaligus menjaga hubungan sosial.',
      },
      {
        id: 'xi2-pg-40',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Konflik Vertikal–Realistis, Kegagalan Koersi & Keberhasilan Ajudikasi',
        stimulus:
          'Pengelola baru Pasar Sentral menaikkan sewa kios hingga 150% tanpa sosialisasi. Ratusan pedagang melakukan mogok berjualan dan memblokade pintu pasar. Pengelola meminta aparat membubarkan massa secara paksa sehingga situasi memanas dan beberapa kios dirusak. Akhirnya para pedagang menggugat ke pengadilan; hakim memeriksa bukti dan saksi, lalu menjatuhkan putusan yang menetapkan kenaikan sewa bertahap 20% per tahun dan wajib ditaati kedua pihak.',
        prompt:
          'Berdasarkan stimulus tersebut, analisis manakah yang paling tepat mengevaluasi jenis konflik menurut kedudukan dan tujuannya, alasan kegagalan pendekatan koersif, serta alasan keberhasilan bentuk akomodasi yang akhirnya ditempuh?',
        options: [
          'Perselisihan antara pedagang dan pengelola pasar merupakan konflik horizontal dan nonrealistis karena kedudukan hukum kedua pihak sejajar di area pasar serta tidak memiliki tuntutan material yang jelas. Pendekatan koersif berupa pembubaran paksa sebenarnya berhasil memulihkan ketertiban pasar dengan cepat, sedangkan penyelesaian akhir menggunakan kompromi informal antarpengurus kios tanpa keterlibatan hakim pengadilan.',
          'Kasus Pasar Sentral tersebut tergolong konflik vertikal karena melibatkan pedagang berposisi tawar lebih lemah melawan pengelola pasar pemegang otoritas, sekaligus konflik realistis karena berakar pada tuntutan ekonomi yang jelas atas penolakan kenaikan sewa 150% tanpa sosialisasi. Pendekatan koersif lewat pembubaran paksa gagal karena hanya menekan gejala di permukaan tanpa menyentuh akar masalah sehingga memicu eskalasi kemarahan dan perusakan kios, sedangkan ajudikasi melalui pengadilan akhirnya berhasil karena hakim netral memeriksa bukti secara objektif dan menjatuhkan putusan hukum yang mengikat serta memberi kepastian bagi kedua pihak.',
          'Konflik di Pasar Sentral termasuk konflik horizontal dan realistis sebab pertentangan utama sebenarnya terjadi di antara sesama pedagang yang berbeda pendapat soal jadwal mogok berjualan. Pembubaran paksa gagal karena tidak menyertakan tokoh masyarakat dalam pengamanan pasar, dan penyelesaian pada tahap akhir di pengadilan mencerminkan akomodasi segregasi karena memisahkan pedagang lama dari kios yang baru dibangun.',
          'Pertentangan antara pengelola dan pedagang tergolong konflik vertikal namun bersifat nonrealistis karena para pedagang tidak memiliki tujuan terukur dan hanya melampiaskan penolakan terhadap pengelola baru. Dalam kondisi demikian, tindakan koersif seharusnya dipertahankan lebih lama untuk menegakkan disiplin pasar, sedangkan penyelesaian melalui hakim lebih tepat disebut arbitrase karena berlangsung tanpa pemeriksaan bukti maupun keterangan saksi.',
          'Konflik Pasar Sentral murni bersifat nonrealistis karena pedagang pasar tidak memiliki kepentingan finansial langsung terhadap besaran tarif sewa kios tahunan. Oleh sebab itu, pembubaran paksa merupakan instrumen paling efektif guna mempercepat kesepakatan tarif, sementara gugatan ke pengadilan tidak memenuhi syarat akomodasi ajudikasi karena ketetapan kenaikan sewa bertahap 20% per tahun bersifat saran sukarela yang boleh diabaikan pengelola.',
        ],
        correctIndices: [1],
        explanation:
          'Konflik pedagang vs pengelola adalah konflik vertikal (hierarki otoritas berbeda) sekaligus realistis (tuntutan konkret soal kenaikan sewa 150%). Pendekatan koersif gagal karena mengabaikan akar masalah sehingga memicu eskalasi; ajudikasi di pengadilan berhasil karena bersifat netral, berbasis bukti, dan putusannya mengikat secara hukum.',
      },
    ],
  },

  // ========================== PAKET 3 ==========================
  {
    id: 'pkg-xi-3',
    code: 'PKT-XI-3',
    title: 'PSAS Sosiologi Kelas XI — Paket 3',
    targetGrade: 'XI',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 40,
    questions: [
      {
        id: 'xi3-pg-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Ekonomi & Struktural Putus Sekolah',
        stimulus:
          'Di sebuah pulau terluar, banyak anak tidak melanjutkan ke jenjang SMP karena sekolah terdekat hanya dapat dicapai dengan perahu selama dua jam dan biaya transportasinya tinggi. Sebagian besar orang tua bekerja sebagai nelayan dengan penghasilan tidak tetap. Akibatnya, angka putus sekolah di pulau tersebut jauh di atas rata-rata nasional.',
        prompt:
          'Faktor utama yang melatarbelakangi tingginya angka putus sekolah di pulau terluar tersebut adalah?',
        options: [
          'Rendahnya minat belajar anak-anak pulau yang secara biologis memang kurang mampu mengikuti pelajaran di jenjang SMP.',
          'Keterbatasan ekonomi keluarga dan kesenjangan penyediaan fasilitas pendidikan yang menghambat anak melanjutkan sekolah.',
          'Nilai budaya masyarakat pulau yang secara tegas melarang anak bersekolah karena dianggap tidak berguna bagi kehidupan.',
          'Gangguan psikologis kolektif pada anak-anak pulau yang timbul akibat terlalu lama tinggal di wilayah terpencil.',
          'Kegagalan guru-guru di sekolah dasar dalam menanamkan kedisiplinan sehingga anak enggan melanjutkan pendidikan.',
        ],
        correctIndices: [1],
        explanation:
          'Penghasilan keluarga tidak tetap dan sulitnya akses sekolah = faktor ekonomi dan struktural.',
      },
      {
        id: 'xi3-pg-2',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Keterkaitan Antarpermasalahan Sosial',
        stimulus:
          'Perhatikan data berikut!\nLaporan Sosial Ekonomi Kota Y (Tahun 2025):\n• Pemutusan hubungan kerja (PHK) di sektor industri: 6.500 pekerja\n• Kenaikan harga bahan pangan pokok: 17%\n• Kasus pencurian dan penjambretan: meningkat 22%\n• Kasus kekerasan dalam rumah tangga yang dilaporkan: meningkat 15%',
        prompt:
          'Berdasarkan keterkaitan antarindikator pada data tersebut, kesimpulan sosiologis yang paling tepat adalah?',
        options: [
          'Peningkatan kasus pencurian semata-mata disebabkan oleh lemahnya patroli aparat dan tidak ada hubungannya dengan kondisi ekonomi warga.',
          'Kekerasan dalam rumah tangga merupakan masalah pribadi setiap keluarga sehingga tidak termasuk permasalahan sosial di tengah masyarakat.',
          'Kenaikan harga pangan tidak memengaruhi stabilitas sosial karena kebutuhan pokok selalu dapat dipenuhi melalui bantuan pemerintah.',
          'Tekanan ekonomi akibat PHK dan kenaikan harga dapat memicu rangkaian permasalahan sosial lain, seperti kriminalitas dan kekerasan dalam rumah tangga.',
          'Seluruh permasalahan pada data dapat diselesaikan sekaligus dengan satu kebijakan tunggal berupa penambahan jumlah aparat keamanan.',
        ],
        correctIndices: [3],
        explanation:
          'Permasalahan sosial saling berkaitan; tekanan ekonomi dapat memicu kriminalitas dan konflik keluarga.',
      },
      {
        id: 'xi3-pg-3',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Latent Social Problem (Paylater)',
        stimulus:
          'Layanan belanja daring dengan sistem bayar nanti (paylater) membuat banyak anak muda mudah membeli barang tanpa memikirkan kemampuan membayar. Sebagian besar pengguna menganggap kebiasaan ini sebagai gaya hidup yang praktis dan tidak berbahaya. Beberapa tahun kemudian, banyak yang terlilit tagihan, tertekan secara mental, dan kehilangan kemampuan menabung, tetapi baru menyadarinya setelah masalah menumpuk.',
        prompt:
          'Kebiasaan penggunaan paylater tersebut digolongkan sebagai latent social problem karena?',
        options: [
          'Kebiasaan tersebut hanya dilakukan oleh sebagian kecil anak muda sehingga tidak mungkin menimbulkan dampak bagi masyarakat luas.',
          'Kebiasaan tersebut secara terang-terangan melanggar hukum pidana sehingga seluruh masyarakat langsung menuntut penindakan tegas.',
          'Pemerintah telah merencanakan kebiasaan tersebut sejak awal sebagai kebijakan resmi untuk meningkatkan konsumsi masyarakat.',
          'Seluruh pengguna paylater berasal dari keluarga berpenghasilan rendah yang tidak pernah mengenyam pendidikan formal.',
          'Dampak merugikannya belum disadari atau diakui secara luas karena tertutup oleh kemudahan dan anggapan bahwa kebiasaan itu wajar.',
        ],
        correctIndices: [4],
        explanation:
          'Latent social problem: dampak merugikan belum disadari/diakui masyarakat karena tertutup kemudahan dan anggapan wajar.',
      },
      {
        id: 'xi3-pg-4',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Manifest Social Problem (Penyelewengan Bansos)',
        stimulus:
          'Penyelewengan dana bantuan sosial oleh sejumlah oknum pejabat desa terungkap setelah warga penerima melapor. Dana yang seharusnya sampai kepada keluarga miskin dipotong dan dialihkan untuk kepentingan pribadi. Kasus ini memicu kemarahan publik dan mendorong aparat penegak hukum untuk segera melakukan penyelidikan.',
        prompt:
          'Alasan utama penyelewengan dana bantuan sosial tersebut digolongkan sebagai manifest social problem adalah karena kondisi tersebut?',
        options: [
          'Terjadi tanpa pernah diketahui oleh masyarakat maupun aparat sehingga dampaknya baru dirasakan setelah puluhan tahun.',
          'Secara nyata melanggar norma hukum dan keadilan, dirasakan merugikan, serta memicu keresahan publik yang menuntut penanganan segera.',
          'Hanya dilakukan oleh satu orang yang secara pribadi memiliki gangguan kejiwaan sehingga tidak berpengaruh pada tatanan sosial.',
          'Merupakan akibat sampingan dari program bantuan yang tidak diperhitungkan sama sekali oleh para perancang kebijakan.',
          'Terjadi karena rendahnya penghasilan seluruh warga desa sehingga penyelewengan dianggap sebagai hal yang wajar.',
        ],
        correctIndices: [1],
        explanation:
          'Manifest: nyata melanggar norma/hukum, merugikan, dan meresahkan publik sehingga perlu ditangani segera.',
      },
      {
        id: 'xi3-pg-5',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Klasifikasi Upaya Preventif, Represif & Rehabilitatif (Tabel)',
        stimulus:
          'Perhatikan tabel berikut!\n| Program | Bentuk Kegiatan Utama | Sasaran Program |\n| --- | --- | --- |\n| Program X | Pelatihan guru dan siswa untuk mengenali tanda-tanda perdagangan orang melalui sekolah ramah anak | Pelajar dan guru di daerah rawan |\n| Program Y | Penangkapan jaringan pelaku perdagangan orang dan penyitaan barang bukti | Pelaku dan sindikat perdagangan orang |\n| Program Z | Rumah aman, konseling, dan pelatihan kerja bagi korban perdagangan orang | Korban yang telah diselamatkan |',
        prompt:
          'Berdasarkan klasifikasi upaya mengatasi permasalahan sosial pada tabel di atas, jenis upaya untuk Program X, Y, dan Z secara berurutan adalah?',
        options: [
          'Program X preventif, Program Y represif, dan Program Z rehabilitatif.',
          'Program X represif, Program Y preventif, dan Program Z rehabilitatif.',
          'Program X rehabilitatif, Program Y represif, dan Program Z preventif.',
          'Program X preventif, Program Y rehabilitatif, dan Program Z persuasif.',
          'Program X persuasif, Program Y rehabilitatif, dan Program Z koersif.',
        ],
        correctIndices: [0],
        explanation:
          'Pelatihan pengenalan sebelum kasus = preventif; penangkapan pelaku = represif; rumah aman dan konseling korban = rehabilitatif.',
      },
      {
        id: 'xi3-pg-6',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Upaya Koersif',
        stimulus:
          'Pemerintah kota telah menyosialisasikan larangan merokok di ruang publik selama sebulan melalui spanduk, siaran radio, dan pertemuan warga. Setelah masa sosialisasi berakhir, petugas mulai memberlakukan denda bagi setiap orang yang tetap merokok di kawasan terlarang.',
        prompt:
          'Penerapan denda setelah masa sosialisasi berakhir tersebut merupakan upaya mengatasi permasalahan sosial yang bersifat?',
        options: [
          'Persuasif, karena pemerintah tetap mengandalkan ajakan dan imbauan tanpa menggunakan paksaan.',
          'Rehabilitatif, karena denda dimaksudkan memulihkan kesehatan para perokok yang melanggar larangan.',
          'Preventif, karena denda hanya dijatuhkan sebelum ada seorang pun yang melanggar larangan merokok.',
          'Koersif, karena menggunakan sanksi resmi yang bersifat memaksa agar warga mematuhi aturan.',
          'Kompromis, karena pemerintah dan perokok bersama-sama menyepakati besarnya denda yang harus dibayarkan.',
        ],
        correctIndices: [3],
        explanation:
          'Sanksi denda resmi setelah imbauan = koersif (memaksa).',
      },
      {
        id: 'xi3-pg-7',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Rehabilitasi & Reintegrasi Sosial',
        stimulus:
          'Pemerintah daerah menampung puluhan anak jalanan di sebuah rumah singgah. Di sana mereka mendapat layanan kesehatan, konseling psikologis, pendidikan kesetaraan, dan pelatihan keterampilan menjahit serta bengkel. Setelah beberapa bulan, sebagian anak dipertemukan kembali dengan keluarganya dan melanjutkan sekolah.',
        prompt:
          'Tujuan sosiologis utama dari rangkaian program di rumah singgah tersebut adalah melakukan upaya?',
        options: [
          'Represif, yakni menjatuhkan hukuman kepada anak jalanan agar jera dan tidak kembali beraktivitas di jalanan.',
          'Koersif, yakni memaksa anak jalanan tinggal di rumah singgah dengan disiplin ketat dan ancaman hukuman fisik.',
          'Rehabilitasi dan reintegrasi sosial, yakni memulihkan kondisi serta mengembalikan anak agar mampu berfungsi normal di tengah masyarakat.',
          'Persuasif, yakni hanya mengajak anak jalanan menyadari kesalahannya melalui diskusi tanpa memberikan layanan apa pun.',
          'Preventif, yakni mencegah timbulnya anak jalanan baru dengan memutus seluruh interaksi mereka dengan masyarakat.',
        ],
        correctIndices: [2],
        explanation:
          'Pemulihan psikologis, pendidikan, keterampilan, dan pengembalian ke keluarga = rehabilitasi dan reintegrasi sosial.',
      },
      {
        id: 'xi3-pg-8',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Biologis Permasalahan Sosial',
        stimulus:
          'Wabah demam berdarah dengue (DBD) berulang setiap musim hujan di sebuah permukiman padat. Nyamuk Aedes aegypti berkembang biak dengan cepat di genangan air, dan banyak warga, terutama anak-anak, jatuh sakit. Aktivitas sekolah terganggu dan sebagian orang tua kehilangan penghasilan karena harus merawat anaknya.',
        prompt:
          'Faktor penyebab permasalahan sosial yang paling dominan dalam kasus tersebut adalah?',
        options: [
          'Psikologis, yaitu gangguan kejiwaan pada warga permukiman yang membuat mereka sengaja membiarkan nyamuk berkembang biak.',
          'Biologis, yaitu keberadaan agen penyakit dan vektor yang menurunkan kesehatan fisik penduduk sehingga mengganggu kehidupan sosialnya.',
          'Kebudayaan, yaitu kepercayaan tradisional yang melarang warga memberantas nyamuk karena dianggap hewan keramat.',
          'Ekonomi, yaitu rendahnya pendapatan seluruh warga yang membuat mereka tidak mampu membeli makanan bergizi.',
          'Politik, yaitu kebijakan pemerintah yang secara sengaja membiarkan penyebaran wabah demi kepentingan tertentu.',
        ],
        correctIndices: [1],
        explanation:
          'Agen penyakit/vektor yang menurunkan kesehatan fisik penduduk = faktor biologis.',
      },
      {
        id: 'xi3-pg-9',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Hubungan Konflik dan Kekerasan',
        stimulus:
          'Aksi mogok kerja yang dilakukan serikat pekerja sebuah perusahaan berlangsung tertib selama tiga hari. Para pekerja menyampaikan tuntutan melalui orasi dan spanduk tanpa merusak fasilitas apa pun. Manajemen kemudian bersedia berunding dan sebagian tuntutan dikabulkan.',
        prompt:
          'Berdasarkan ilustrasi tersebut, pernyataan yang paling tepat mengenai hubungan antara konflik dan kekerasan adalah?',
        options: [
          'Konflik selalu identik dengan kekerasan fisik sehingga aksi mogok yang tertib tidak dapat dikategorikan sebagai konflik.',
          'Konflik hanya terjadi apabila terdapat korban jiwa dan kerusakan fasilitas yang menimbulkan kerugian material besar.',
          'Konflik yang berlangsung tertib bersifat semu karena tidak ada pertentangan nyata antara pekerja dan manajemen perusahaan.',
          'Kekerasan merupakan syarat utama terjadinya konflik karena tanpa kekerasan tuntutan pekerja tidak mungkin dipenuhi.',
          'Konflik adalah pertentangan kepentingan yang dapat diekspresikan tanpa kekerasan, sedangkan kekerasan hanyalah salah satu bentuk pengungkapannya.',
        ],
        correctIndices: [4],
        explanation:
          'Konflik adalah pertentangan kepentingan; ekspresinya bisa damai maupun kekerasan.',
      },
      {
        id: 'xi3-pg-10',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Konflik — Perbedaan Kebudayaan',
        stimulus:
          'Mahasiswa pendatang dari luar pulau tinggal di sebuah kampung dan sering bersilang pendapat dengan warga setempat. Cara berbicara mereka yang lugas dianggap kasar oleh warga, sedangkan kebiasaan warga yang menyelenggarakan hajatan hingga larut malam dianggap mengganggu oleh mahasiswa. Kedua pihak merasa norma kesopanannya dilanggar.',
        prompt:
          'Faktor penyebab konflik antara mahasiswa pendatang dan warga setempat tersebut adalah?',
        options: [
          'Perbedaan kepentingan, yaitu perebutan lahan dan sumber daya ekonomi yang bernilai tinggi antara mahasiswa dan warga.',
          'Perbedaan kepribadian individu, yaitu watak pribadi tertentu pada satu orang yang secara otomatis berlaku pada seluruh anggota kelompok.',
          'Perubahan sosial yang cepat, yaitu masuknya teknologi baru yang tidak mampu diikuti oleh warga setempat.',
          'Ketimpangan struktural, yaitu kebijakan pemerintah yang secara sistematis mengutamakan warga setempat di atas mahasiswa.',
          'Perbedaan kebudayaan, yaitu perbedaan nilai, norma, dan kebiasaan yang membuat kedua pihak saling menilai tidak sopan.',
        ],
        correctIndices: [4],
        explanation:
          'Perbedaan nilai, norma, dan kebiasaan antarkelompok = faktor perbedaan kebudayaan.',
      },
      {
        id: 'xi3-pg-11',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Faktor Penyebab Konflik — Perbedaan Kepentingan Politik & Ekonomi',
        stimulus:
          'Menjelang pemilihan kepala desa, dua kubu pendukung calon saling menghadang dan merusak baliho. Setiap kubu berusaha memastikan calonnya menang agar memperoleh pengaruh atas pengelolaan dana desa dan proyek pembangunan. Beberapa pertemuan warga berakhir dengan adu mulut dan saling dorong.',
        prompt:
          'Faktor yang paling melatarbelakangi pertentangan antara kedua kubu pendukung tersebut adalah?',
        options: [
          'Perbedaan kepentingan politik dan ekonomi dalam memperebutkan pengaruh dan sumber daya desa.',
          'Perbedaan ras dan agama yang telah menimbulkan permusuhan antarkubu pendukung secara turun-temurun.',
          'Perbedaan watak pribadi para calon kepala desa yang menurun kepada seluruh pendukungnya masing-masing.',
          'Perubahan sosial yang berlangsung cepat sehingga warga desa belum siap menerima sistem pemilihan secara langsung.',
          'Rendahnya penghasilan seluruh warga desa sehingga setiap kegiatan pemilihan selalu berakhir dengan kekerasan.',
        ],
        correctIndices: [0],
        explanation:
          'Perebutan pengaruh kekuasaan dan sumber daya desa = perbedaan kepentingan (politik dan ekonomi).',
      },
      {
        id: 'xi3-pg-12',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Identifikasi Faktor Penyebab Konflik (Tabel)',
        stimulus:
          'Perhatikan tabel berikut!\n| Kasus | Uraian Singkat |\n| --- | --- |\n| Kasus 1 | Dua organisasi masyarakat bersitegang karena memperebutkan pengelolaan lahan parkir di sebuah pasar |\n| Kasus 2 | Dua mahasiswa dari daerah berbeda saling tersinggung karena perbedaan logat dan cara bercanda |\n| Kasus 3 | Dua rekan kerja sering bertengkar karena salah satunya mudah tersulut emosi dan yang lain keras kepala |',
        prompt:
          'Faktor penyebab konflik pada Kasus 1, 2, dan 3 secara berurutan adalah?',
        options: [
          'Perbedaan kepentingan, perbedaan kebudayaan, dan perbedaan antarindividu.',
          'Perbedaan kebudayaan, perbedaan kepentingan, dan perbedaan antarindividu.',
          'Perbedaan antarindividu, perbedaan kebudayaan, dan perbedaan kepentingan.',
          'Perubahan sosial cepat, perbedaan kebudayaan, dan perbedaan kepentingan.',
          'Perbedaan kepentingan, perubahan sosial cepat, dan perbedaan kebudayaan.',
        ],
        correctIndices: [0],
        explanation:
          'Kasus 1 = kepentingan (lahan parkir); Kasus 2 = kebudayaan (logat/kebiasaan); Kasus 3 = perbedaan watak individu.',
      },
      {
        id: 'xi3-pg-13',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Vertikal',
        stimulus:
          'Pemerintah daerah memutuskan menggusur permukiman liar di bantaran rel kereta api untuk proyek jalur ganda. Warga menolak karena merasa telah tinggal puluhan tahun dan belum mendapat tempat tinggal pengganti. Warga menggelar aksi duduk di depan kantor pemerintah daerah untuk menuntut ganti rugi dan relokasi yang layak.',
        prompt:
          'Konflik antara warga bantaran rel dan pemerintah daerah tersebut digolongkan sebagai konflik vertikal karena?',
        options: [
          'Melibatkan pihak-pihak yang memiliki kedudukan sosial setara sehingga tidak ada pihak yang memiliki wewenang lebih besar.',
          'Terjadi di antara sesama warga yang tinggal di permukiman yang sama dan memperebutkan lahan hunian.',
          'Melibatkan pihak-pihak yang kedudukan dan kekuasaannya tidak setara, yaitu pemerintah sebagai pemegang otoritas dan warga sebagai pihak yang diatur.',
          'Berlangsung tanpa tujuan tertentu yang jelas sehingga hanya merupakan pelampiasan emosi warga terhadap pemerintah.',
          'Berakhir dengan kekerasan fisik yang menimbulkan korban jiwa di antara warga maupun petugas penertiban.',
        ],
        correctIndices: [2],
        explanation:
          'Konflik vertikal: antarpihak dengan kedudukan/kekuasaan tidak setara (pemerintah vs warga).',
      },
      {
        id: 'xi3-pg-14',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Destruktif',
        stimulus:
          'Bentrokan antarkampung pecah setelah sebuah pertandingan sepak bola antarkelurahan. Puluhan rumah dibakar, belasan warga terluka, dan sekolah ditutup selama seminggu. Hingga kini, warga dari kedua kampung enggan saling berkunjung dan anak-anak mereka dilarang bermain bersama.',
        prompt:
          'Ciri konflik destruktif yang tampak pada ilustrasi tersebut adalah?',
        options: [
          'Menghasilkan aturan baru yang adil serta meningkatkan kepercayaan antarwarga dari kedua kampung.',
          'Mendorong terjadinya perubahan sosial yang positif melalui perundingan terbuka antarpihak yang berselisih.',
          'Menimbulkan kerugian material dan korban serta merusak hubungan sosial antarkelompok yang berkonflik.',
          'Menguatkan identitas bersama seluruh warga kelurahan sehingga memperkuat solidaritas yang lebih luas.',
          'Mengurangi ketegangan antarkampung karena emosi warga telah tersalurkan melalui bentrokan tersebut.',
        ],
        correctIndices: [2],
        explanation:
          'Konflik destruktif menimbulkan kerugian, korban, dan retaknya hubungan sosial.',
      },
      {
        id: 'xi3-pg-15',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dampak Positif Konflik',
        stimulus:
          'Sekelompok mahasiswa menggelar unjuk rasa damai di kampus untuk menuntut transparansi penggunaan dana pembangunan fasilitas. Rektorat membuka dialog, menyampaikan laporan keuangan secara terbuka, dan membentuk tim pengawas yang melibatkan perwakilan mahasiswa. Setelah itu, kepercayaan mahasiswa terhadap pimpinan kampus meningkat.',
        prompt:
          'Dampak positif konflik yang tampak pada ilustrasi tersebut adalah?',
        options: [
          'Meningkatnya jarak sosial antara mahasiswa dan rektorat sehingga komunikasi di antara keduanya terputus total.',
          'Hilangnya seluruh perbedaan kepentingan antara mahasiswa dan rektorat sehingga unjuk rasa tidak akan terjadi lagi.',
          'Menurunnya solidaritas internal mahasiswa karena sebagian mahasiswa menolak ikut serta dalam tim pengawas.',
          'Bertambahnya biaya pendidikan karena kampus harus membiayai pembentukan tim pengawas yang baru.',
          'Terjadinya perbaikan sistem pengelolaan dan meningkatnya kepercayaan serta keterlibatan mahasiswa dalam pengawasan.',
        ],
        correctIndices: [4],
        explanation:
          'Dampak positif konflik: perbaikan sistem dan meningkatnya kepercayaan serta partisipasi.',
      },
      {
        id: 'xi3-pg-16',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Konflik Realistis vs Nonrealistis (Tabel)',
        stimulus:
          'Perhatikan tabel berikut!\n| Konflik | Uraian |\n| --- | --- |\n| Konflik A | Petani menuntut harga pembelian gabah dinaikkan sesuai biaya produksi dan melakukan perundingan dengan pembeli |\n| Konflik B | Warga membakar rumah seseorang yang dituduh berilmu hitam tanpa pembuktian dan tanpa tuntutan yang jelas |',
        prompt:
          'Berdasarkan sifat tujuan konflik, klasifikasi konflik A dan konflik B yang tepat adalah?',
        options: [
          'Konflik A realistis karena memiliki tuntutan yang jelas, sedangkan Konflik B nonrealistis karena sebagai pelampiasan emosi tanpa tujuan yang dapat dirundingkan.',
          'Konflik A nonrealistis karena melibatkan banyak petani, sedangkan Konflik B realistis karena menimbulkan kerusakan nyata.',
          'Konflik A dan Konflik B sama-sama realistis karena keduanya terjadi di tengah masyarakat dan melibatkan sekelompok orang.',
          'Konflik A dan Konflik B sama-sama nonrealistis karena keduanya melibatkan perbedaan kepentingan antarpihak.',
          'Konflik A horizontal dan realistis, sedangkan Konflik B vertikal dan nonrealistis karena keduanya melibatkan warga.',
        ],
        correctIndices: [0],
        explanation:
          'Tuntutan jelas dan dapat dirundingkan = realistis; pelampiasan emosi tanpa tujuan jelas = nonrealistis.',
      },
      {
        id: 'xi3-pg-17',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Langsung',
        stimulus:
          'Seorang siswa sering dipukul dan ditendang oleh sekelompok teman sekelasnya di belakang gedung sekolah setiap pulang pelajaran. Korban mengalami luka memar dan trauma sehingga takut berangkat ke sekolah. Pelaku dan korban dapat diidentifikasi dengan jelas oleh pihak sekolah.',
        prompt:
          'Konsep kekerasan yang paling tepat menggambarkan peristiwa tersebut adalah?',
        options: [
          'Kekerasan langsung, yaitu tindakan yang secara nyata melukai korban oleh pelaku yang dapat diidentifikasi.',
          'Kekerasan struktural, yaitu ketidakadilan yang tertanam dalam sistem sehingga membatasi kesempatan hidup korban.',
          'Kekerasan kultural, yaitu nilai dan simbol budaya yang digunakan untuk membenarkan ketidakadilan terhadap korban.',
          'Kekerasan simbolik, yaitu dominasi halus yang diterima korban tanpa disadari sebagai sesuatu yang wajar.',
          'Kekerasan administratif, yaitu pelanggaran prosedur sekolah dalam menetapkan sanksi bagi siswa yang bermasalah.',
        ],
        correctIndices: [0],
        explanation:
          'Tindakan fisik nyata dengan pelaku dan korban yang jelas = kekerasan langsung.',
      },
      {
        id: 'xi3-pg-18',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Struktural',
        stimulus:
          'Di sebuah daerah, program kredit usaha tani hanya diberikan kepada petani yang memiliki sertifikat tanah. Petani adat yang telah menggarap lahan turun-temurun tetapi tidak memiliki sertifikat tidak pernah memperoleh akses permodalan. Akibatnya, mereka terus bergantung pada tengkulak dan sulit keluar dari kemiskinan.',
        prompt:
          'Konsep kekerasan yang paling tepat menggambarkan kondisi petani adat tersebut adalah?',
        options: [
          'Kekerasan langsung, yaitu tindakan pemukulan oleh pihak bank terhadap petani adat yang mengajukan permohonan kredit.',
          'Kekerasan kultural, yaitu pembenaran melalui adat bahwa petani adat tidak berhak mendapatkan bantuan permodalan.',
          'Kekerasan horizontal, yaitu pertentangan fisik antarsesama petani adat dalam memperebutkan bantuan modal terbatas.',
          'Kekerasan struktural, yaitu ketidakadilan yang tertanam dalam aturan atau sistem sehingga membatasi akses dan kesempatan kelompok tertentu.',
          'Kekerasan psikologis, yaitu teror mental yang secara sengaja dilakukan petugas kepada petani yang mengajukan kredit.',
        ],
        correctIndices: [3],
        explanation:
          'Aturan/sistem yang membatasi akses kelompok tertentu = kekerasan struktural.',
      },
      {
        id: 'xi3-pg-19',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dampak Ganda Konflik',
        stimulus:
          'Konflik antara warga dan pengelola kawasan wisata alam sempat memicu bentrokan kecil dan rusaknya loket tiket. Meski demikian, konflik tersebut mendorong pengelola menyusun peraturan baru yang memberikan porsi pendapatan dan peluang kerja bagi warga. Namun beberapa warga yang terlibat bentrokan mengalami luka dan trauma.',
        prompt:
          'Berdasarkan ilustrasi tersebut, pernyataan yang paling tepat mengenai dampak konflik adalah?',
        options: [
          'Konflik dapat menimbulkan dampak positif sekaligus negatif, yaitu lahirnya aturan baru yang adil di samping adanya kerugian fisik dan psikologis.',
          'Konflik hanya menimbulkan dampak negatif sehingga peraturan baru tidak mungkin lahir dari pertentangan tersebut.',
          'Konflik selalu menghasilkan dampak positif bagi semua pihak sehingga luka dan trauma tidak perlu diperhatikan.',
          'Konflik tidak memiliki dampak apa pun apabila telah diselesaikan melalui peraturan baru yang disepakati.',
          'Konflik hanya berdampak pada pihak pengelola karena warga bukan merupakan bagian dari struktur kawasan wisata.',
        ],
        correctIndices: [0],
        explanation:
          'Konflik berdampak ganda: dapat melahirkan perubahan positif, tetapi juga menimbulkan kerugian.',
      },
      {
        id: 'xi3-pg-20',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dampak Negatif Konflik bagi Kehidupan Sosial',
        stimulus:
          'Setelah bentrokan antarkelompok pemuda berakhir, warga di dua kampung yang terdampak menghadapi banyak persoalan. Anak-anak sulit kembali bersekolah karena trauma, pedagang kehilangan pelanggan karena takut melintas, dan sejumlah warga memilih meninggalkan kampung halamannya.',
        prompt:
          'Dampak negatif konflik sosial yang paling tepat menggambarkan kondisi masyarakat tersebut adalah?',
        options: [
          'Meningkatnya solidaritas internal masing-masing kampung sehingga kedua kampung menjadi semakin bersatu.',
          'Terbentuknya aturan hidup bersama yang lebih adil sehingga perselisihan tidak akan terjadi lagi di masa depan.',
          'Terganggunya pendidikan dan perekonomian serta berpindahnya warga akibat trauma dan rasa tidak aman.',
          'Munculnya kesadaran kolektif bahwa konflik merupakan jalan terbaik untuk menyelesaikan perbedaan kepentingan.',
          'Berkurangnya persaingan antarpedagang karena jumlah pedagang di kedua kampung menurun secara signifikan.',
        ],
        correctIndices: [2],
        explanation:
          'Trauma, terganggunya pendidikan dan ekonomi, serta perpindahan warga = dampak negatif konflik.',
      },
      {
        id: 'xi3-pg-21',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Konsiliasi',
        stimulus:
          'Sengketa antara dua kelompok pemuda kampung nyaris berujung bentrokan. Dewan kerukunan desa mengundang kedua kelompok ke balai desa, kemudian membantu kedua pihak membicarakan keluhan masing-masing dan merumuskan kesepakatan bersama untuk saling menahan diri serta berbagi jadwal penggunaan lapangan.',
        prompt:
          'Peran dewan kerukunan desa dalam penyelesaian sengketa tersebut mencerminkan bentuk akomodasi berupa?',
        options: [
          'Ajudikasi, karena dewan kerukunan desa bertindak sebagai pengadilan yang menjatuhkan vonis bagi kedua kelompok pemuda.',
          'Konsiliasi, karena lembaga mempertemukan keinginan pihak-pihak yang berselisih agar mencapai kesepakatan bersama secara damai.',
          'Koersi, karena dewan memaksa kedua kelompok menerima kesepakatan dengan ancaman sanksi pidana apabila menolak.',
          'Stalemate, karena kedua kelompok berhenti berselisih dengan sendirinya setelah kekuatan mereka dianggap seimbang.',
          'Toleransi, karena kedua kelompok saling menghargai tanpa pernah melakukan pertemuan dan perundingan sama sekali.',
        ],
        correctIndices: [1],
        explanation:
          'Lembaga yang mempertemukan pihak berselisih untuk merumuskan kesepakatan bersama = konsiliasi.',
      },
      {
        id: 'xi3-pg-22',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Mediasi',
        stimulus:
          'Seorang siswa kelas XI bertengkar dengan teman sebangkunya karena kesalahpahaman. Konselor sekolah yang netral memanggil keduanya, mendengarkan masing-masing, lalu menyampaikan beberapa saran jalan keluar. Konselor tidak memaksakan keputusan, dan kedua siswa memilih sendiri untuk berdamai.',
        prompt:
          'Bentuk akomodasi yang dilakukan oleh konselor sekolah dalam kasus tersebut adalah?',
        options: [
          'Arbitrase, karena konselor memutuskan penyelesaian yang wajib dipatuhi oleh kedua siswa yang bertengkar.',
          'Ajudikasi, karena kasus diselesaikan dalam persidangan resmi dengan alat bukti dan keterangan saksi.',
          'Koersi, karena konselor menggunakan ancaman sanksi sekolah agar kedua siswa terpaksa berdamai.',
          'Cease-fire, karena kedua siswa hanya menghentikan pertengkaran sementara tanpa menyelesaikan masalah.',
          'Mediasi, karena pihak ketiga netral hanya memberikan saran tanpa kewenangan untuk memutuskan penyelesaian.',
        ],
        correctIndices: [4],
        explanation:
          'Pihak ketiga netral yang memberi saran tanpa memutus = mediasi.',
      },
      {
        id: 'xi3-pg-23',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Ajudikasi',
        stimulus:
          'Sengketa pembagian tanah warisan antara tiga bersaudara tidak dapat diselesaikan secara kekeluargaan. Salah satu saudara mengajukan gugatan ke pengadilan. Setelah memeriksa surat wasiat, dokumen kepemilikan, dan keterangan saksi, hakim menjatuhkan putusan yang berkekuatan hukum tetap.',
        prompt:
          'Bentuk akomodasi yang digunakan dalam penyelesaian sengketa warisan tersebut adalah?',
        options: [
          'Arbitrase, karena ketiga bersaudara menunjuk bersama pihak ketiga nonformal untuk memutus pembagian warisan.',
          'Mediasi, karena hakim hanya memberikan saran tanpa kewenangan memutuskan pembagian tanah warisan.',
          'Konsiliasi, karena pengadilan hanya mempertemukan keinginan ketiga bersaudara dalam forum musyawarah.',
          'Ajudikasi, karena sengketa diselesaikan melalui lembaga peradilan formal yang menjatuhkan putusan berdasarkan hukum.',
          'Kompromi, karena masing-masing saudara secara sukarela mengurangi bagian warisannya tanpa campur tangan pihak lain.',
        ],
        correctIndices: [3],
        explanation:
          'Penyelesaian melalui pengadilan dengan putusan hukum = ajudikasi.',
      },
      {
        id: 'xi3-pg-24',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Stalemate',
        stimulus:
          'Dua perusahaan taksi daring terlibat perang tarif murah selama berbulan-bulan. Keduanya mengalami kerugian besar, tetapi tidak ada yang mau mengalah. Akhirnya kedua perusahaan berhenti menurunkan tarif karena sama-sama kehabisan modal dan tidak ada yang mampu mengalahkan lawannya.',
        prompt:
          'Bentuk akomodasi yang terjadi dalam persaingan kedua perusahaan tersebut adalah?',
        options: [
          'Arbitrase, yaitu penyelesaian oleh pihak ketiga yang dipilih bersama dan putusannya mengikat kedua perusahaan.',
          'Koersi, yaitu salah satu perusahaan memaksakan kehendaknya sehingga perusahaan lain terpaksa menaikkan tarif.',
          'Konsiliasi, yaitu lembaga khusus mempertemukan kedua perusahaan untuk merumuskan kesepakatan bersama.',
          'Ajudikasi, yaitu perselisihan tarif diselesaikan melalui pengadilan dengan putusan yang berkekuatan hukum tetap.',
          'Stalemate, yaitu berhentinya konflik dengan sendirinya karena kekuatan kedua pihak seimbang sehingga tidak ada yang dapat mengalahkan lawan.',
        ],
        correctIndices: [4],
        explanation:
          'Konflik berhenti sendiri karena kekuatan seimbang dan tidak ada yang mampu menang = stalemate.',
      },
      {
        id: 'xi3-pg-25',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Perbandingan Ciri Akomodasi (Tabel)',
        stimulus:
          'Perhatikan tabel berikut!\n| Bentuk Akomodasi | Peran Pihak Ketiga | Sifat Hasil Penyelesaian |\n| --- | --- | --- |\n| Akomodasi 1 | Pihak ketiga netral memberikan saran dan alternatif solusi | Keputusan tetap di tangan para pihak |\n| Akomodasi 2 | Pihak ketiga dipilih bersama oleh para pihak dan berwenang memutus | Putusan mengikat para pihak |\n| Akomodasi 3 | Lembaga mempertemukan keinginan para pihak yang berselisih | Kesepakatan dirumuskan sendiri oleh para pihak |',
        prompt:
          'Berdasarkan perbandingan ciri-cirinya, bentuk akomodasi 1, 2, dan 3 secara berturut-turut adalah?',
        options: [
          'Arbitrase, mediasi, dan konsiliasi.',
          'Konsiliasi, arbitrase, dan mediasi.',
          'Mediasi, ajudikasi, dan kompromi.',
          'Mediasi, arbitrase, dan konsiliasi.',
          'Konsiliasi, mediasi, dan arbitrase.',
        ],
        correctIndices: [3],
        explanation:
          'Saran tanpa memutus = mediasi; dipilih bersama dan putusan mengikat = arbitrase; mempertemukan keinginan = konsiliasi.',
      },
      {
        id: 'xi3-pg-26',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Koersi',
        stimulus:
          'Sebuah kelompok pengusaha tambang memaksa warga desa menandatangani surat pelepasan lahan dengan mengancam akan memutus akses jalan desa dan melaporkan warga kepada aparat. Karena tidak memiliki kekuatan untuk melawan, warga akhirnya menandatangani surat tersebut tanpa menerima ganti rugi yang layak.',
        prompt:
          'Bentuk akomodasi yang terjadi dalam kasus tersebut adalah?',
        options: [
          'Kompromi, yaitu penyelesaian yang dicapai karena kedua pihak sama-sama mengurangi tuntutan secara sukarela.',
          'Toleransi, yaitu sikap saling menghargai tanpa kesepakatan formal yang tumbuh dari kesadaran warga.',
          'Koersi, yaitu akomodasi yang terjadi karena paksaan sehingga pihak yang lemah terpaksa mengikuti kehendak pihak yang kuat.',
          'Mediasi, yaitu pihak ketiga netral memberikan alternatif solusi yang diterima secara sukarela oleh warga.',
          'Arbitrase, yaitu pihak ketiga yang dipilih bersama memberikan putusan yang mengikat kedua belah pihak.',
        ],
        correctIndices: [2],
        explanation:
          'Penyerahan karena ancaman/paksaan pihak yang lebih kuat = koersi.',
      },
      {
        id: 'xi3-pg-27',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bentuk Akomodasi — Arbitrase (Bagan)',
        stimulus:
          'Perhatikan bagan berikut!\n[Sengketa Dagang: Perusahaan P vs Perusahaan Q]\n▼\n[Kedua Pihak Menyepakati Klausul Arbitrase dan Memilih Arbiter Bersama]\n▼\n[Arbiter Memeriksa Dokumen dan Mendengar Keterangan Kedua Pihak]\n▼\n[Putusan Arbiter yang Wajib Ditaati Kedua Pihak]',
        prompt:
          'Berdasarkan bagan alur penyelesaian sengketa tersebut, bentuk akomodasi yang diterapkan adalah?',
        options: [
          'Mediasi, karena pihak ketiga hanya memberikan saran tanpa wewenang memutuskan penyelesaian sengketa.',
          'Arbitrase, karena pihak ketiga dipilih atas kesepakatan bersama dan memberikan putusan yang mengikat.',
          'Ajudikasi, karena sengketa diselesaikan oleh hakim di pengadilan negeri berdasarkan hukum acara nasional.',
          'Koersi, karena salah satu perusahaan memaksakan kehendaknya kepada perusahaan lainnya melalui arbiter.',
          'Toleransi, karena kedua perusahaan saling menghargai tanpa melakukan perjanjian atau perundingan formal.',
        ],
        correctIndices: [1],
        explanation:
          'Arbiter dipilih bersama dan putusannya wajib ditaati = arbitrase.',
      },
      // --- PGK 5 Soal ---
      {
        id: 'xi3-pgk-1',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Upaya Preventif & Koersif Masalah Sampah Pesisir',
        stimulus:
          'Pesisir sebuah kota dipenuhi sampah plastik kiriman dan buangan warga. Nelayan kesulitan melaut, kunjungan wisatawan menurun, dan kasus penyakit kulit meningkat. Pemerintah kota menggelar edukasi pemilahan sampah dan membentuk bank sampah, serta memberlakukan denda bagi siapa saja yang membuang sampah sembarangan.',
        prompt:
          'Berdasarkan fenomena tersebut, dua pernyataan yang paling tepat adalah?',
        options: [
          'Edukasi pemilahan sampah dan pembentukan bank sampah merupakan upaya preventif untuk mencegah masalah semakin meluas.',
          'Menurunnya penghasilan nelayan akibat sampah merupakan latent social problem karena sama sekali tidak dirasakan warga.',
          'Penerapan denda merupakan upaya persuasif karena sepenuhnya mengandalkan ajakan tanpa unsur paksaan.',
          'Denda bagi pembuang sampah sembarangan merupakan upaya koersif karena menggunakan sanksi resmi yang bersifat memaksa.',
          'Penumpukan sampah plastik semata-mata bersumber dari faktor biologis yang diwariskan secara genetik oleh penduduk pesisir.',
        ],
        correctIndices: [0, 3],
        explanation:
          'Edukasi dan bank sampah = preventif; denda resmi = koersif.',
      },
      {
        id: 'xi3-pgk-2',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Analisis Statistik Konflik Vertikal & Horizontal',
        stimulus:
          'Perhatikan data berikut:\nData Konflik Sosial Kota Q (Tahun 2025):\n• Bentrokan antarkelompok suporter: 5 kasus\n• Sengketa tanah antara warga dan pengembang: 9 kasus\n• Mogok kerja buruh terhadap perusahaan: 6 kasus\n• Perselisihan antarwarga soal batas pagar: 4 kasus',
        prompt:
          'Berdasarkan data tersebut, dua kesimpulan sosiologis yang sesuai dengan klasifikasi bentuk konflik adalah?',
        options: [
          'Seluruh konflik berjumlah 24 kasus tergolong horizontal karena semuanya terjadi di wilayah Kota Q.',
          'Konflik vertikal berjumlah 15 kasus atau 62,5% dari seluruh konflik karena melibatkan warga/buruh dengan pihak yang lebih berkuasa.',
          'Sengketa tanah antara warga dan pengembang tergolong horizontal karena sama-sama merupakan penduduk kota.',
          'Mogok kerja buruh tergolong konflik nonrealistis karena menuntut sesuatu terhadap perusahaan.',
          'Konflik horizontal berjumlah 9 kasus, yaitu bentrokan antarkelompok suporter dan perselisihan antarwarga soal batas pagar.',
        ],
        correctIndices: [1, 4],
        explanation:
          'Vertikal: warga-pengembang (9) + buruh-perusahaan (6) = 15 kasus (62,5% dari 24); horizontal: suporter (5) + batas pagar (4) = 9 kasus.',
      },
      {
        id: 'xi3-pgk-3',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Urutan Akomodasi — Mediasi ke Ajudikasi',
        stimulus:
          'Sengketa pembagian tanah warisan dalam sebuah keluarga besar berlarut-larut. Mula-mula, keluarga mengundang ketua adat sebagai penengah. Ketua adat hanya memberikan beberapa saran, tetapi saran tersebut ditolak oleh salah satu pihak. Selanjutnya, salah satu pihak mengajukan gugatan ke pengadilan negeri dan hakim menjatuhkan putusan setelah memeriksa bukti serta keterangan saksi.',
        prompt:
          'Dua bentuk akomodasi yang terjadi secara berurutan dalam penyelesaian sengketa tersebut adalah?',
        options: [
          'Arbitrase pada tahap awal, karena ketua adat berwenang menjatuhkan putusan yang mengikat seluruh anggota keluarga.',
          'Mediasi pada tahap awal, karena ketua adat hanya memberikan saran tanpa kewenangan memutuskan perkara.',
          'Arbitrase pada tahap berikutnya, karena hakim ditunjuk bersama oleh seluruh anggota keluarga untuk memutus perkara.',
          'Ajudikasi pada tahap berikutnya, karena perkara diputus oleh hakim di lembaga peradilan formal negara.',
          'Koersi pada kedua tahap, karena baik ketua adat maupun hakim memaksa keluarga menerima keputusan.',
        ],
        correctIndices: [1, 3],
        explanation:
          'Penengah yang hanya memberi saran = mediasi; putusan hakim di pengadilan = ajudikasi.',
      },
      {
        id: 'xi3-pgk-4',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Perbedaan Kepentingan & Dampak Negatif Konflik',
        stimulus:
          'Rencana pembangunan pabrik semen di sebuah kecamatan memunculkan pro dan kontra di kalangan warga. Warga yang mendukung berharap terbukanya lapangan kerja, sedangkan warga yang menolak khawatir akan pencemaran dan hilangnya mata air. Perdebatan memanas dan beberapa pertemanan antarwarga retak. Pemerintah desa kemudian memfasilitasi forum dengar pendapat dan meminta kajian dampak lingkungan yang melibatkan perwakilan kedua kubu.',
        prompt:
          'Berdasarkan ilustrasi tersebut, dua pernyataan yang paling tepat adalah?',
        options: [
          'Pro dan kontra tersebut bersumber dari perbedaan kepentingan antara warga yang mengutamakan lapangan kerja dan warga yang mengutamakan lingkungan.',
          'Forum dengar pendapat yang difasilitasi pemerintah desa merupakan bentuk akomodasi koersi karena warga dipaksa menyetujui pembangunan.',
          'Retaknya pertemanan antarwarga merupakan dampak negatif konflik yang dapat mengurangi keharmonisan sosial.',
          'Konflik tersebut tergolong nonrealistis karena sama sekali tidak ada tujuan yang diinginkan oleh pihak yang berkonflik.',
          'Perbedaan kepentingan antarwarga tidak berkaitan dengan munculnya perdebatan dan ketegangan di kecamatan tersebut.',
        ],
        correctIndices: [0, 2],
        explanation:
          'Pro-kontra karena kepentingan berbeda; retaknya pertemanan = dampak negatif.',
      },
      {
        id: 'xi3-pgk-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Perbandingan Upaya Preventif vs Rehabilitatif (Tabel)',
        stimulus:
          'Perhatikan tabel berikut:\n| Aspek | Upaya X | Upaya Y |\n| --- | --- | --- |\n| Waktu pelaksanaan | Sebelum masalah sosial meluas atau terjadi | Setelah individu atau kelompok mengalami dampak masalah sosial |\n| Contoh kegiatan | Penyuluhan bahaya narkoba dan kegiatan positif bagi remaja | Konseling, terapi pemulihan, dan pelatihan kerja bagi mantan pengguna |\n| Tujuan | Mencegah warga terjerumus dalam masalah | Memulihkan fungsi sosial agar dapat kembali berperan di masyarakat |',
        prompt:
          'Berdasarkan perbandingan pada tabel tersebut, dua pernyataan yang paling tepat adalah?',
        options: [
          'Upaya X merupakan upaya represif karena dilakukan setelah terjadi pelanggaran yang menimbulkan korban.',
          'Upaya Y merupakan upaya represif karena memberikan hukuman tegas kepada mantan pengguna narkoba.',
          'Upaya X merupakan upaya rehabilitatif karena memulihkan kondisi psikologis para pengguna narkoba.',
          'Upaya X merupakan upaya preventif karena dilakukan sebelum masalah meluas dengan tujuan mencegah.',
          'Upaya Y merupakan upaya rehabilitatif karena bertujuan memulihkan fungsi sosial individu yang terdampak.',
        ],
        correctIndices: [3, 4],
        explanation:
          'Sebelum masalah meluas = preventif; pemulihan fungsi sosial = rehabilitatif.',
      },
      // --- Benar/Salah 5 Soal (3 pernyataan per soal) ---
      {
        id: 'xi3-bs-1',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Latent vs Manifest Social Problem',
        stimulus:
          'Program "Satu Anak Satu Gawai" di sebuah desa meningkatkan akses siswa terhadap sumber belajar daring. Namun belakangan, siswa lebih sering bermain gim daring, interaksi langsung dengan teman menurun, dan guru kesulitan mengendalikan penggunaan gawai di kelas. Dampak tersebut tidak diperkirakan dalam perencanaan program.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Dampak berupa menurunnya interaksi langsung dan maraknya gim daring merupakan manifest social problem karena sejak awal telah direncanakan.',
          'Dampak berupa menurunnya interaksi langsung dan maraknya gim daring merupakan latent social problem.',
          'Program yang bertujuan baik tetap dapat menimbulkan dampak yang tidak diperkirakan oleh perancangnya.',
        ],
        correctIndices: [0, 1, 1],
        explanation:
          '1) Salah, dampak tidak direncanakan dan tidak diperkirakan. 2) Benar, muncul di luar tujuan awal program. 3) Benar.',
      },
      {
        id: 'xi3-bs-2',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Upaya Represif & Rehabilitatif',
        stimulus:
          'Otoritas Jasa Keuangan memblokir ratusan rekening milik sindikat penipuan investasi daring dan menyerahkan pelakunya kepada kepolisian. Pada saat yang sama, dilakukan edukasi investasi legal kepada masyarakat serta pendampingan psikologis bagi korban yang mengalami tekanan mental setelah kehilangan tabungan.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Pemblokiran rekening dan penyerahan pelaku kepada kepolisian merupakan upaya represif.',
          'Pendampingan psikologis bagi korban yang tertekan setelah kehilangan tabungan merupakan upaya rehabilitatif.',
          'Pemblokiran rekening merupakan upaya persuasif karena hanya mengandalkan ajakan dan imbauan.',
        ],
        correctIndices: [1, 1, 0],
        explanation:
          '1) Benar, tindakan dilakukan setelah pelanggaran terjadi menggunakan kewenangan hukum. 2) Benar, pemulihan mental korban adalah rehabilitatif. 3) Salah, pemblokiran bersifat memaksa, bukan persuasif.',
      },
      {
        id: 'xi3-bs-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Arbitrase vs Mediasi',
        stimulus:
          'Dua perusahaan pengemasan produk sepakat menyelesaikan sengketa kontrak melalui pihak ketiga yang mereka pilih bersama. Pihak ketiga tersebut memeriksa dokumen kedua perusahaan dan menjatuhkan putusan yang wajib dipatuhi.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Penyelesaian sengketa tersebut merupakan mediasi karena melibatkan pihak ketiga dalam proses penyelesaian.',
          'Karena kedua perusahaan hanya memilih pihak ketiga, penyelesaian tersebut tidak dapat disebut akomodasi.',
          'Ciri khas penyelesaian tersebut adalah putusan pihak ketiga yang mengikat kedua perusahaan.',
        ],
        correctIndices: [0, 0, 1],
        explanation:
          '1) Salah, pihak ketiga dipilih bersama dengan putusan mengikat adalah arbitrase. 2) Salah, penyelesaian lewat pihak ketiga merupakan bentuk akomodasi. 3) Benar.',
      },
      {
        id: 'xi3-bs-4',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Kekerasan Langsung & Kekerasan Kultural',
        stimulus:
          'Di sebuah asrama, siswa senior menampar dan menyuruh junior melakukan tugas pribadi mereka secara berlebihan. Tradisi "senioritas adalah hak" terus diwariskan melalui pidato kepala asrama dan dianggap wajar oleh sebagian besar penghuni.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Penamparan terhadap siswa junior merupakan kekerasan langsung.',
          'Tradisi "senioritas adalah hak" yang diwariskan melalui pidato merupakan kekerasan struktural.',
          'Tradisi senioritas tersebut berperan membenarkan atau menormalkan kekerasan langsung di asrama.',
        ],
        correctIndices: [1, 0, 1],
        explanation:
          '1) Benar, ada pelaku, korban, dan tindakan fisik nyata. 2) Salah, nilai dan simbol budaya yang menormalkan ketidakadilan adalah kekerasan kultural. 3) Benar.',
      },
      {
        id: 'xi3-bs-5',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Konflik Vertikal, Realistis & Kompromi',
        stimulus:
          'Para sopir angkot menuntut kompensasi karena trayek mereka diubah oleh Dinas Perhubungan. Setelah beberapa kali aksi, kedua pihak bernegosiasi. Dinas Perhubungan memberi subsidi peremajaan armada selama satu tahun, sedangkan para sopir bersedia menerima trayek baru.',
        prompt:
          'Tentukan apakah setiap pernyataan berikut Benar (B) atau Salah (S).',
        options: [
          'Konflik tersebut merupakan konflik horizontal karena melibatkan pihak-pihak yang kedudukannya setara.',
          'Konflik tersebut tergolong realistis karena para sopir menuntut kompensasi yang jelas dan dapat dinegosiasikan.',
          'Penyelesaian berupa subsidi dan kesediaan menerima trayek baru merupakan koersi.',
        ],
        correctIndices: [0, 1, 0],
        explanation:
          '1) Salah, Dinas Perhubungan memiliki otoritas lebih besar sehingga bersifat vertikal. 2) Benar, tuntutan jelas & dapat dinegosiasikan = realistis. 3) Salah, kedua pihak saling menyesuaikan tuntutan secara sukarela (kompromi).',
      },
      // --- Uraian 1-3 dikonversi ke PG Analitis 5 Opsi (1+ paragraf per opsi) ---
      {
        id: 'xi3-pg-38',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Faktor Penyebab & Penanganan Penyalahgunaan Zat Adiktif Pelajar',
        stimulus:
          'Penyalahgunaan zat adiktif di kalangan pelajar kian mengkhawatirkan. Peredarannya memanfaatkan media sosial dan lingkungan pergaulan, sementara pengawasan orang tua yang longgar dan stigma terhadap pengguna membuat banyak pelajar enggan mencari pertolongan. Sebagian pelajar mengaku awalnya hanya mencoba karena ingin diterima oleh teman sebayanya.',
        prompt:
          'Analisislah fenomena penyalahgunaan zat adiktif tersebut dengan menjelaskan minimal dua faktor penyebabnya, kemudian rumuskan kombinasi upaya preventif, represif, dan rehabilitatif yang paling tepat untuk mengatasinya!',
        options: [
          'Fenomena penyalahgunaan zat adiktif di kalangan pelajar tersebut dipicu oleh faktor biologis bawaan sejak lahir yang membuat sebagian remaja tidak mampu menghindari peredaran zat di media sosial. Karena itu, penyelesaian terbaik cukup berfokus pada upaya koersif berupa pemberian hukuman pengucilan sosial oleh warga sekitar dan pencabutan hak belajar pelajar pengguna di sekolah tanpa melakukan layanan konseling atau penyuluhan bahaya narkoba.',
          'Penyalahgunaan zat adiktif di kalangan pelajar dipicu oleh keterpaduan faktor psikologis (kebutuhan untuk diterima kelompok sebaya, rasa ingin tahu tinggi, serta lemahnya kendali diri), faktor kebudayaan pergaulan (tekanan konformitas teman sebaya dan stigma negatif yang menghalangi korban mencari bantuan), serta lemahnya pengawasan keluarga. Penanganannya harus menggabungkan tiga pendekatan seimbang: upaya preventif melalui penyuluhan bahaya narkoba, penguatan karakter dan kegiatan positif sekolah, pengawasan orang tua, serta literasi digital; upaya represif lewat penindakan hukum tegas terhadap pengedar dan pemantauan peredaran di media sosial; serta upaya rehabilitatif berupa konseling, terapi pemulihan medis-psikologis, pendampingan keluarga, dan reintegrasi pelajar ke sekolah tanpa stigma.',
          'Faktor penyebab utama penyalahgunaan zat adiktif semata-mata adalah rendahnya pendapatan keluarga di perkotaan sehingga pelajar mencari pelarian melalui media sosial. Oleh karena itu, langkah yang tepat hanya berupa upaya preventif penyebaran pamflet di papan pengumuman sekolah, sedangkan penindakan represif terhadap jaringan pengedar dan layanan rehabilitasi medis bagi pelajar pengguna tidak diperlukan karena dianggap memicu stigma baru.',
          'Keinginan pelajar untuk diterima oleh teman sebayanya menunjukkan bahwa masalah tersebut murni berasal dari faktor biologis serta letak geografis sekolah yang dekat pusat kota. Penanganan yang paling efektif dilakukan dengan mewajibkan pelajar pengguna pindah ke panti isolasi permanen sebagai bentuk upaya persuasif, sementara pengawasan transaksi di media sosial diserahkan sepenuhnya kepada inisiatif siswa tanpa penegakan hukum aparat.',
          'Longgarnya pengawasan orang tua serta stigma masyarakat membuktikan bahwa penyalahgunaan zat adiktif merupakan masalah pribadi setiap rumah tangga sehingga sekolah tidak perlu merancang kegiatan pencegahan apa pun. Penanganannya cukup dijalankan melalui razia mendadak terhadap siswa saja sebagai upaya rehabilitatif tanpa menelusuri jaringan pemasok daring ataupun menyediakan pendampingan psikologis pascapemulihan.',
        ],
        correctIndices: [1],
        explanation:
          'Kasus tersebut didorong faktor psikologis (keinginan diterima teman, rasa ingin tahu, kendali diri lemah), faktor kebudayaan/pergaulan (tekanan sebaya & stigma), serta kurangnya pengawasan keluarga. Penanganannya menuntut sinergi preventif (penyuluhan, literasi digital, pengawasan), represif (penindakan pengedar & pemantauan media sosial), dan rehabilitatif (konseling, terapi, reintegrasi tanpa stigma).',
      },
      {
        id: 'xi3-pg-39',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Kekerasan Struktural & Kultural terhadap Penyandang Disabilitas (Tabel)',
        stimulus:
          'Perhatikan tabel data berikut!\n| Indikator | Penyandang Disabilitas | Non-Disabilitas |\n| --- | --- | --- |\n| Partisipasi dalam dunia kerja | 22% | 68% |\n| Lulusan pendidikan menengah | 30% | 75% |\n| Gedung layanan publik dengan akses ramah disabilitas | 15% | - |\n| Anggapan "tidak mampu bekerja" dalam masyarakat | Cukup kuat | Lemah |',
        prompt:
          'Berdasarkan data pada tabel di atas, analisis manakah yang paling tepat menjelaskan bagaimana kondisi tersebut mencerminkan kekerasan struktural, bagaimana kekerasan kultural memperkuatnya, serta dua langkah penyelesaian yang tepat?',
        options: [
          'Kesenjangan angka pada tabel tersebut menunjukkan bahwa rendahnya partisipasi kerja (22%) dan lulusan pendidikan menengah (30%) di kalangan penyandang disabilitas sepenuhnya merupakan keterbatasan biologis individu, bukan bentuk kekerasan struktural dalam kebijakan publik. Sementara itu, anggapan masyarakat bahwa mereka tidak mampu bekerja merupakan mekanisme toleransi sosial untuk melindungi penyandang disabilitas dari beban kerja berat, sehingga langkah terbaik adalah menyediakan bantuan tunai konsumtif tanpa membuka akses sekolah maupun gedung layanan publik.',
          'Kondisi pada tabel mencerminkan kekerasan langsung yang dilakukan petugas gedung layanan publik terhadap penyandang disabilitas karena hanya 15% gedung yang ramah disabilitas. Adapun anggapan "tidak mampu bekerja" tergolong konflik horizontal antara pekerja disabilitas dan non-disabilitas, sehingga penyelesaiannya cukup dilakukan melalui kompromi pembagian jam kerja bergilir tanpa perlu membangun infrastruktur aksesibel atau mengubah kebijakan ketenagakerjaan.',
          'Data pada tabel secara gamblang menunjukkan kekerasan struktural yang tertanam dalam sistem dan kebijakan—terlihat dari rendahnya akses gedung layanan publik ramah disabilitas (15%), ketimpangan partisipasi kerja (22% berbanding 68%), serta kesenjangan lulusan pendidikan menengah (30% berbanding 75%)—yang secara sistematis membatasi kesempatan hidup penyandang disabilitas. Ketidakadilan ini diperkuat oleh kekerasan kultural berupa anggapan "tidak mampu bekerja" yang cukup kuat di masyarakat sehingga eksklusi tersebut dinormalisasi dan tidak dipersoalkan; karena itu, penyelesaiannya menuntut penyediaan fasilitas serta kebijakan inklusif (akses publik ramah disabilitas, kuota kerja, pendidikan inklusif) yang dibarengi kampanye budaya untuk menghargai kapasitas penyandang disabilitas.',
          'Meskipun terdapat perbedaan persentase kelulusan pendidikan menengah dan partisipasi kerja pada tabel, kondisi tersebut lebih tepat digolongkan sebagai latent social problem yang akan hilang dengan sendirinya seiring pertumbuhan ekonomi tanpa memerlukan intervensi regulasi. Langkah yang diperlukan hanyalah meminta perusahaan swasta melakukan mediasi sukarela dengan penyandang disabilitas tanpa penyediaan fasilitas pendidikan inklusif atau akses fisik gedung layanan publik.',
          'Ketimpangan partisipasi kerja sebesar 22% berbanding 68% dan minimnya akses gedung publik ramah disabilitas merupakan dampak negatif konflik vertikal antara masyarakat dengan lembaga pendidikan swasta. Untuk mengatasinya, pemerintah cukup menerapkan akomodasi segregasi dengan memisahkan sekolah dan tempat kerja khusus secara permanen bagi penyandang disabilitas agar anggapan negatif di masyarakat umum tidak lagi memengaruhi kehidupan mereka.',
        ],
        correctIndices: [2],
        explanation:
          'Minimnya akses gedung ramah disabilitas (15%), rendahnya partisipasi kerja (22%), dan lulusan menengah (30%) mencerminkan kekerasan struktural dalam sistem kebijakan. Anggapan "tidak mampu bekerja" merupakan kekerasan kultural yang membenarkan ketimpangan tersebut, sehingga dibutuhkan kebijakan & fasilitas inklusif sekaligus kampanye pengubahan stigma.',
      },
      {
        id: 'xi3-pg-40',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Evaluasi Kegagalan Tahap Awal, Arbitrase & Dampak Positif',
        stimulus:
          'Sapi milik para peternak di Desa Lembah sering merusak kebun milik petani. Pertemuan tingkat dusun dipimpin kepala dusun yang ternyata juga seorang peternak, sehingga petani menolak hasilnya dan menganggapnya tidak netral. Kedua kelompok saling mengancam dan sempat terjadi pengrusakan kandang. Akhirnya, kedua kelompok sepakat menunjuk bersama Majelis Adat sebagai pemutus perkara dan berjanji menaati putusannya. Majelis memutuskan pembangunan kandang komunal dan kewajiban ganti rugi bagi kebun yang rusak.',
        prompt:
          'Berdasarkan stimulus tersebut, evaluasi manakah yang paling tepat menjelaskan mengapa pendekatan penyelesaian pada tahap awal gagal, mengapa bentuk akomodasi yang akhirnya ditempuh dapat berhasil, serta satu dampak positif dari penyelesaian tersebut?',
        options: [
          'Pendekatan pada tahap awal gagal karena kepala dusun tidak menjatuhkan hukuman pidana langsung kepada pemilik sapi melalui jalur pengadilan negeri, bukan karena posisi kepala dusun sebagai peternak. Selanjutnya, penunjukan Majelis Adat berhasil menyelesaikan konflik melalui mekanisme kompromi informal tanpa aturan mengikat, yang berdampak negatif berupa meningkatnya ketergantungan petani terhadap anggaran pembangunan kandang.',
          'Pada tahap awal, penyelesaian gagal karena pihak penengah (kepala dusun) dianggap tidak netral lantaran memiliki kepentingan serupa sebagai peternak sehingga kehilangan legitimasi di mata kelompok petani yang dirugikan. Penyelesaian akhir melalui bentuk akomodasi arbitrase berhasil karena Majelis Adat dipilih bersama atas kesepakatan dan kepercayaan kedua pihak, memiliki wewenang penuh memeriksa perkara, dan menjatuhkan putusan mengikat yang ditaati bersama, sehingga melahirkan dampak positif berupa aturan baru yang adil (kandang komunal dan kewajiban ganti rugi) untuk mencegah konflik berulang serta memulihkan keharmonisan warga.',
          'Kegagalan pertemuan tingkat dusun disebabkan oleh sikap emosional para petani yang menolak metode mediasi tanpa memberikan usulan tertulis sejak awal. Keterlibatan Majelis Adat pada tahap akhir sebenarnya mencerminkan bentuk akomodasi koersi karena warga desa dipaksa menaati keputusan pembangunan kandang komunal dengan ancaman sanksi adat berat tanpa kesepakatan bersama sebelumnya.',
          'Pertemuan awal gagal karena skala konflik ternak di Desa Lembah termasuk konflik nonrealistis yang tidak memiliki tuntutan material sehingga tidak mungkin diselesaikan melalui dialog dusun. Keberhasilan Majelis Adat mewujudkan kandang komunal lebih tepat dikategorikan sebagai akomodasi ajudikasi formal negara yang hanya menghasilkan penyelesaian sementara tanpa memperbaiki hubungan sosial antara petani dan peternak.',
          'Alasan gagalnya tahap awal adalah tidak dilibatkannya aparat keamanan untuk melakukan segregasi wilayah peternakan dan perkebunan di Desa Lembah secara paksa. Adapun putusan Majelis Adat mengenai pembangunan kandang komunal dan ganti rugi termasuk bentuk akomodasi toleransi pasif karena sifat keputusannya hanyalah imbauan moral yang bebas ditolak oleh para peternak.',
        ],
        correctIndices: [1],
        explanation:
          'Tahap awal gagal karena penengah (kepala dusun yang juga peternak) tidak netral dan kehilangan legitimasi. Tahap akhir berhasil melalui arbitrase: Majelis Adat ditunjuk dan dipercaya bersama serta putusannya mengikat, sehingga melahirkan aturan baru (kandang komunal & ganti rugi) yang mencegah konflik berulang dan memulihkan kerukunan.',
      },
    ],
  },
];
