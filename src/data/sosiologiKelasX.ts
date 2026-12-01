import { QuestionPackage } from '../types';

export const SOSIOLOGI_X_PACKAGES: QuestionPackage[] = [
  {
    id: 'pkg-x-1',
    code: 'PKT-X-1',
    title: 'PSAS IPS Sosiologi Kelas X — Paket 1',
    targetGrade: 'X',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 40,
    questions: [
      {
        id: 'x1-pg-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kelahiran dan Perkembangan Sosiologi',
        stimulus:
          'Pada abad ke-18 dan ke-19, masyarakat Eropa mengalami perubahan besar akibat Revolusi Industri dan Revolusi Prancis. Perubahan tersebut memengaruhi kehidupan ekonomi, politik, budaya, serta hubungan sosial masyarakat secara menyeluruh. Perkembangan industri menyebabkan banyak penduduk berpindah dari desa menuju kota untuk mencari pekerjaan. Kondisi tersebut menimbulkan berbagai persoalan sosial yang membutuhkan kajian ilmiah agar dapat dipahami secara sistematis.',
        prompt:
          'Berdasarkan stimulus tersebut, faktor utama yang mendorong lahirnya ilmu sosiologi adalah perubahan masyarakat yang menimbulkan kebutuhan untuk memahami kehidupan sosial secara ilmiah, yaitu ...',
        options: [
          'Munculnya kebutuhan masyarakat untuk mempertahankan seluruh kebiasaan tradisional agar perubahan sosial tidak memengaruhi kehidupan bersama.',
          'Terjadinya perubahan sosial besar-besaran yang mendorong para pemikir mengembangkan ilmu untuk memahami keteraturan dan persoalan masyarakat.',
          'Berkembangnya kegiatan perdagangan internasional yang menyebabkan masyarakat meninggalkan seluruh bentuk interaksi sosial dalam kehidupan sehari-hari.',
          'Meningkatnya kegiatan pertanian tradisional yang menyebabkan masyarakat Eropa membutuhkan aturan baru untuk mengatur pembagian hasil panen.',
          'Berkembangnya teknologi industri yang membuat masyarakat tidak lagi membutuhkan hubungan sosial dalam menjalankan kegiatan kehidupan sehari-hari.',
        ],
        correctIndices: [1],
        explanation:
          'Sosiologi lahir karena perubahan besar dalam masyarakat, terutama Revolusi Industri dan Revolusi Prancis. Perubahan tersebut memunculkan persoalan sosial yang perlu dipelajari secara ilmiah. (Sumber rujukan: Bab 1 – Kelahiran dan Perkembangan Sosiologi).',
      },
      {
        id: 'x1-pg-2',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kelahiran dan Perkembangan Sosiologi',
        stimulus:
          'Seorang pemikir berusaha mengembangkan ilmu yang secara khusus mempelajari masyarakat dan perubahan yang terjadi di dalamnya. Ia memperkenalkan istilah sosiologi untuk menjelaskan kajian ilmiah mengenai kehidupan masyarakat. Pemikir tersebut juga mengembangkan pandangan positivisme yang menekankan pentingnya pengamatan dan metode ilmiah. Gagasannya kemudian menjadi salah satu dasar perkembangan sosiologi sebagai disiplin ilmu pengetahuan.',
        prompt:
          'Berdasarkan karakteristik pemikiran dalam stimulus tersebut, siapakah tokoh yang dikenal sebagai Bapak Sosiologi karena memperkenalkan istilah sosiologi dan mengembangkan pendekatan positivisme?',
        options: [
          'Karl Marx, seorang pemikir yang mengembangkan teori konflik kelas dan menjelaskan pertentangan kepentingan antara kelompok sosial masyarakat.',
          'Max Weber, seorang tokoh yang mengembangkan pendekatan tindakan sosial untuk memahami makna tindakan manusia dalam kehidupan masyarakat.',
          'Auguste Comte, seorang pemikir yang memperkenalkan istilah sosiologi dan mengembangkan positivisme sebagai pendekatan kajian ilmiah masyarakat.',
          'Émile Durkheim, seorang tokoh yang menjelaskan fakta sosial dan pentingnya solidaritas dalam menjaga keteraturan kehidupan masyarakat.',
          'Herbert Spencer, seorang pemikir yang menggunakan analogi organisme untuk menjelaskan perkembangan dan perubahan struktur kehidupan masyarakat.',
        ],
        correctIndices: [2],
        explanation:
          'Auguste Comte dikenal sebagai Bapak Sosiologi. Ia memperkenalkan istilah sosiologi dan mengembangkan positivisme, yaitu pendekatan yang menekankan pengamatan serta metode ilmiah. (Sumber rujukan: Bab 1 – Kelahiran dan Perkembangan Sosiologi).',
      },
      {
        id: 'x1-pg-3',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Seorang peneliti ingin mengetahui penyebab meningkatnya konflik antarkelompok pelajar di sebuah sekolah. Ia melakukan pengamatan langsung terhadap interaksi siswa dan mengumpulkan informasi melalui wawancara. Hasil penelitian dibandingkan dengan teori serta penelitian sebelumnya untuk memperoleh penjelasan yang lebih kuat. Peneliti tidak langsung menyalahkan salah satu kelompok, melainkan berusaha menjelaskan penyebab konflik berdasarkan bukti yang ditemukan.',
        prompt:
          'Karakteristik ilmu sosiologi yang paling terlihat ketika peneliti mengumpulkan bukti melalui pengamatan dan wawancara untuk menjelaskan konflik berdasarkan kenyataan adalah ...',
        options: [
          'Nonetis, karena peneliti tidak memberikan penilaian moral mengenai kelompok siswa yang terlibat dalam konflik sosial tersebut.',
          'Teoretis, karena peneliti menyusun penjelasan berdasarkan hubungan antarkonsep untuk memahami penyebab konflik dalam kehidupan masyarakat.',
          'Kumulatif, karena peneliti mengembangkan penjelasan baru dengan mempertimbangkan teori dan hasil penelitian yang telah tersedia sebelumnya.',
          'Empiris, karena peneliti menggunakan pengamatan dan informasi nyata sebagai dasar untuk menjelaskan fenomena sosial yang sedang dikaji.',
          'Spekulatif, karena peneliti menggunakan perkiraan pribadi untuk menentukan penyebab konflik tanpa memerlukan bukti dari lapangan penelitian.',
        ],
        correctIndices: [3],
        explanation:
          'Empiris berarti sosiologi didasarkan pada kenyataan dan hasil pengamatan. Peneliti menggunakan data lapangan sebagai dasar penjelasan, bukan sekadar dugaan. (Sumber rujukan: Bab 1 – Karakteristik Ilmu Sosiologi).',
      },
      {
        id: 'x1-pg-4',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Dalam penelitian mengenai kemiskinan, seorang peneliti menemukan bahwa rendahnya pendapatan masyarakat berhubungan dengan terbatasnya akses pendidikan. Ia kemudian menyusun penjelasan mengenai hubungan antara tingkat pendidikan, kesempatan kerja, dan pendapatan masyarakat. Penjelasan tersebut disusun secara logis menggunakan konsep-konsep sosiologi. Peneliti berusaha menghasilkan pemahaman yang dapat menjelaskan hubungan sebab akibat dalam fenomena sosial.',
        prompt:
          'Karakteristik ilmu sosiologi yang ditunjukkan melalui penyusunan hubungan antarkonsep secara logis untuk menghasilkan penjelasan mengenai fenomena kemiskinan adalah ...',
        options: [
          'Empiris, karena seluruh penjelasan mengenai kemiskinan harus didasarkan pada pengalaman langsung yang ditemukan selama proses pengamatan.',
          'Teoretis, karena sosiologi berusaha menyusun abstraksi dan hubungan logis antarfakta untuk menjelaskan fenomena sosial secara sistematis.',
          'Nonetis, karena sosiologi tidak bertugas menentukan baik atau buruknya kondisi ekonomi yang dialami oleh masyarakat tertentu.',
          'Kumulatif, karena setiap hasil penelitian mengenai kemiskinan harus menggantikan seluruh teori sebelumnya tanpa mempertimbangkan kesesuaiannya.',
          'Normatif, karena sosiologi bertujuan menetapkan aturan mengenai tingkat pendapatan yang wajib dimiliki setiap anggota masyarakat.',
        ],
        correctIndices: [1],
        explanation:
          'Teoretis berarti sosiologi berusaha menyusun abstraksi dari hasil pengamatan dan menghubungkan berbagai fakta secara logis untuk menghasilkan penjelasan. (Sumber rujukan: Bab 1 – Karakteristik Ilmu Sosiologi).',
      },
      {
        id: 'x1-pg-5',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Objek Kajian Sosiologi',
        stimulus:
          'Di sebuah lingkungan perumahan, warga mengadakan pertemuan rutin untuk membahas kebersihan dan keamanan lingkungan. Dalam pertemuan tersebut terjadi interaksi antara ketua RT, pemuda, orang tua, dan kelompok masyarakat lainnya. Setiap kelompok memiliki kepentingan serta pandangan yang berbeda mengenai cara menyelesaikan permasalahan. Proses diskusi dan kerja sama tersebut menunjukkan adanya hubungan sosial yang dapat dipelajari menggunakan ilmu sosiologi.',
        prompt:
          'Berdasarkan ilustrasi tersebut, objek kajian sosiologi yang paling tepat adalah proses hubungan sosial antara individu dan kelompok dalam menyelesaikan persoalan kehidupan bersama, yaitu ...',
        options: [
          'Hubungan sosial dan interaksi masyarakat yang terbentuk melalui komunikasi, kerja sama, serta perbedaan kepentingan dalam kehidupan bersama.',
          'Kondisi fisik lingkungan perumahan yang terbentuk akibat perbedaan luas bangunan, jarak rumah, dan jumlah fasilitas umum masyarakat.',
          'Perubahan biologis individu yang terjadi karena pertambahan usia dan perbedaan kemampuan tubuh dalam menjalankan kegiatan sehari-hari.',
          'Kondisi geografis wilayah permukiman yang dipengaruhi oleh ketinggian tanah, curah hujan, dan bentuk permukaan lingkungan sekitarnya.',
          'Perubahan iklim lingkungan yang menyebabkan perbedaan suhu udara, kelembapan, dan intensitas curah hujan di kawasan perumahan.',
        ],
        correctIndices: [0],
        explanation:
          'Objek kajian sosiologi adalah masyarakat dan hubungan sosial yang terjadi di dalamnya, termasuk interaksi, kerja sama, konflik, serta dinamika kelompok. (Sumber rujukan: Bab 1 – Objek Kajian Sosiologi).',
      },
      {
        id: 'x1-pg-6',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Cabang-Cabang Ilmu Sosiologi',
        stimulus:
          'Sebuah penelitian membahas perubahan pola kehidupan masyarakat di daerah perkotaan. Peneliti menemukan bahwa perkembangan kawasan industri menyebabkan perubahan mata pencaharian penduduk. Sebagian masyarakat yang sebelumnya bekerja sebagai petani mulai beralih menjadi pekerja pabrik dan pedagang. Peneliti juga mengkaji dampak perubahan tersebut terhadap hubungan sosial serta struktur kehidupan masyarakat setempat.',
        prompt:
          'Apabila penelitian tersebut secara khusus mengkaji perubahan hubungan sosial dan struktur masyarakat akibat perkembangan kawasan industri, cabang kajian yang paling sesuai adalah ...',
        options: [
          'Sosiologi keluarga, karena pembahasannya berpusat pada perubahan hubungan antaranggota keluarga dalam menjalankan fungsi kehidupan rumah tangga.',
          'Sosiologi pendidikan, karena pembahasannya berpusat pada perubahan proses pembelajaran dan hubungan antara guru dengan peserta didik.',
          'Sosiologi hukum, karena pembahasannya berpusat pada perubahan peraturan hukum dan pelaksanaan sanksi dalam kehidupan masyarakat.',
          'Sosiologi agama, karena pembahasannya berpusat pada perubahan keyakinan, praktik keagamaan, dan hubungan antarumat beragama dalam masyarakat.',
          'Sosiologi industri, karena pembahasannya berpusat pada hubungan sosial, perubahan pekerjaan, dan struktur masyarakat dalam lingkungan industri.',
        ],
        correctIndices: [4],
        explanation:
          'Sosiologi industri mempelajari hubungan sosial, organisasi kerja, perubahan mata pencaharian, serta dampak kegiatan industri terhadap masyarakat. (Sumber rujukan: Bab 1 – Cabang-Cabang Ilmu Sosiologi).',
      },
      {
        id: 'x1-pg-7',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Perencanaan Sosial',
        stimulus:
          'Pemerintah desa berencana membangun fasilitas umum untuk meningkatkan kesejahteraan masyarakat. Sebelum menentukan lokasi pembangunan, pemerintah melakukan survei mengenai kebutuhan warga dan kondisi lingkungan. Data dikumpulkan melalui wawancara, pengamatan, serta diskusi dengan berbagai kelompok masyarakat. Hasil survei digunakan sebagai dasar untuk menentukan program yang sesuai dengan kebutuhan dan kondisi sosial masyarakat setempat.',
        prompt:
          'Berdasarkan ilustrasi tersebut, fungsi sosiologi yang diterapkan pemerintah desa adalah menggunakan data sosial untuk menyusun program pembangunan yang sesuai kebutuhan masyarakat, yaitu ...',
        options: [
          'Fungsi penelitian sosial, karena pemerintah hanya mengumpulkan informasi tanpa menggunakan hasilnya sebagai dasar penyusunan program pembangunan.',
          'Fungsi pembangunan sosial, karena pemerintah langsung melaksanakan pembangunan fisik tanpa terlebih dahulu mempertimbangkan kebutuhan kelompok masyarakat.',
          'Fungsi perencanaan sosial, karena pemerintah menggunakan informasi kondisi masyarakat sebagai dasar menyusun program dan menentukan kebijakan pembangunan.',
          'Fungsi pemecahan masalah sosial, karena pemerintah memberikan sanksi kepada masyarakat yang tidak mengikuti kegiatan pembangunan fasilitas umum.',
          'Fungsi pengendalian sosial, karena pemerintah menggunakan peraturan untuk membatasi seluruh aktivitas masyarakat selama proses pembangunan berlangsung.',
        ],
        correctIndices: [2],
        explanation:
          'Fungsi perencanaan sosial membantu pemerintah memahami kebutuhan masyarakat melalui data dan kajian sosial sebelum menetapkan program atau kebijakan. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Perencanaan Sosial).',
      },
      {
        id: 'x1-pg-8',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Pembangunan Sosial',
        stimulus:
          'Sebuah pemerintah daerah menjalankan program pemberdayaan masyarakat untuk meningkatkan kesejahteraan penduduk. Program tersebut melibatkan pelatihan keterampilan, pengembangan usaha kecil, dan peningkatan partisipasi warga. Sebelum program dilaksanakan, pemerintah mengidentifikasi karakteristik serta potensi masyarakat. Pelaksanaan program kemudian disesuaikan dengan kondisi sosial dan kemampuan kelompok masyarakat yang menjadi sasaran.',
        prompt:
          'Fungsi sosiologi yang paling tepat berdasarkan kegiatan pemerintah tersebut adalah memberikan pemahaman mengenai kondisi dan potensi masyarakat agar pelaksanaan program pembangunan berjalan sesuai kebutuhan, yaitu ...',
        options: [
          'Fungsi perencanaan sosial, karena kajian masyarakat digunakan untuk menyusun rancangan program sebelum kegiatan pembangunan dilaksanakan secara langsung.',
          'Fungsi pembangunan sosial, karena pengetahuan mengenai masyarakat digunakan untuk mendukung pelaksanaan program yang meningkatkan kesejahteraan dan kemampuan masyarakat.',
          'Fungsi penelitian sosial, karena kegiatan tersebut hanya bertujuan mengumpulkan data tanpa melibatkan proses penerapan program kepada masyarakat sasaran.',
          'Fungsi pemecahan masalah sosial, karena seluruh kegiatan tersebut bertujuan memberikan hukuman terhadap masyarakat yang mengalami kesulitan ekonomi.',
          'Fungsi pengawasan sosial, karena pemerintah berusaha mengendalikan seluruh hubungan sosial melalui pembatasan kegiatan ekonomi masyarakat setempat.',
        ],
        correctIndices: [1],
        explanation:
          'Sosiologi membantu pembangunan sosial dengan memberikan pemahaman mengenai karakteristik, kebutuhan, dan potensi masyarakat sehingga pembangunan lebih tepat sasaran. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Pembangunan Sosial).',
      },
      {
        id: 'x1-pg-9',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Pemecahan Masalah Sosial',
        stimulus:
          'Di sebuah wilayah perkotaan, angka pengangguran meningkat karena banyak perusahaan mengurangi jumlah pekerja. Kondisi tersebut menyebabkan sebagian masyarakat mengalami kesulitan memenuhi kebutuhan sehari-hari. Pemerintah kemudian melakukan kajian mengenai penyebab pengangguran dan karakteristik penduduk yang terdampak. Berdasarkan hasil kajian, pemerintah menyelenggarakan pelatihan keterampilan serta program penyaluran tenaga kerja.',
        prompt:
          'Berdasarkan kasus tersebut, fungsi sosiologi yang terlihat ketika hasil kajian masyarakat digunakan untuk menentukan tindakan dalam mengatasi persoalan pengangguran adalah ...',
        options: [
          'Fungsi perencanaan sosial, karena pemerintah hanya menyusun rancangan kegiatan tanpa melakukan tindakan untuk mengurangi persoalan pengangguran.',
          'Fungsi penelitian sosial, karena pemerintah hanya mengumpulkan informasi mengenai pengangguran tanpa mempertimbangkan pemanfaatan hasil penelitian.',
          'Fungsi pembangunan sosial, karena pemerintah mengembangkan fasilitas umum tanpa menghubungkan program tersebut dengan kebutuhan masyarakat yang terdampak.',
          'Fungsi pemecahan masalah sosial, karena hasil kajian digunakan untuk memahami penyebab masalah dan menentukan langkah penanganan yang sesuai.',
          'Fungsi pengembangan ilmu, karena pemerintah menggunakan kasus pengangguran untuk menyusun teori baru tanpa mempertimbangkan kebutuhan masyarakat.',
        ],
        correctIndices: [3],
        explanation:
          'Sosiologi berfungsi membantu mengidentifikasi penyebab masalah sosial dan memberikan dasar bagi penyusunan solusi yang sesuai. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Pemecahan Masalah Sosial).',
      },
      {
        id: 'x1-pg-10',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Penelitian Sosial',
        stimulus:
          'Seorang mahasiswa melakukan penelitian mengenai kebiasaan membuang sampah di lingkungan tempat tinggalnya. Ia menentukan masalah penelitian, mengumpulkan data, dan melakukan wawancara terhadap warga. Setelah seluruh informasi terkumpul, mahasiswa menganalisis data untuk menemukan pola perilaku masyarakat. Hasil penelitian disusun menjadi laporan yang dapat digunakan sebagai sumber informasi bagi masyarakat dan pemerintah setempat.',
        prompt:
          'Berdasarkan ilustrasi tersebut, fungsi sosiologi yang paling tepat ditunjukkan melalui kegiatan sistematis untuk memperoleh pengetahuan baru mengenai perilaku masyarakat adalah ...',
        options: [
          'Fungsi penelitian sosial, karena sosiologi menyediakan pendekatan ilmiah untuk mengumpulkan, mengolah, dan menganalisis informasi mengenai fenomena masyarakat.',
          'Fungsi pembangunan sosial, karena sosiologi secara langsung membangun fasilitas pengelolaan sampah tanpa membutuhkan proses pengumpulan informasi masyarakat.',
          'Fungsi perencanaan sosial, karena sosiologi hanya digunakan untuk menentukan lokasi pembangunan tanpa memerlukan analisis perilaku masyarakat setempat.',
          'Fungsi pemecahan masalah sosial, karena sosiologi bertujuan memberikan sanksi kepada warga yang melakukan pelanggaran terhadap aturan kebersihan lingkungan.',
          'Fungsi pengendalian sosial, karena sosiologi digunakan untuk membatasi seluruh aktivitas warga tanpa mempertimbangkan penyebab perilaku membuang sampah.',
        ],
        correctIndices: [0],
        explanation:
          'Fungsi penelitian sosial berkaitan dengan proses memperoleh pengetahuan melalui tahapan penelitian yang sistematis, mulai dari pengumpulan sampai analisis data. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Penelitian Sosial).',
      },
      {
        id: 'x1-pg-11',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Mengkaji Masyarakat',
        stimulus:
          'Di sebuah sekolah, sering terjadi perselisihan antara siswa dari kelas yang berbeda. Perselisihan tersebut dipicu oleh kesalahpahaman komunikasi dan perbedaan kebiasaan dalam berinteraksi. Guru melakukan pengamatan terhadap hubungan antarsiswa serta mengadakan diskusi bersama perwakilan kelas. Hasil diskusi digunakan untuk menyusun kegiatan yang dapat meningkatkan komunikasi dan kerja sama antarsiswa.',
        prompt:
          'Apabila guru menggunakan hasil kajian hubungan sosial untuk mengurangi konflik dan membangun kerja sama antarsiswa, penerapan fungsi sosiologi yang paling tepat adalah ...',
        options: [
          'Menentukan kelompok siswa yang paling berkuasa agar seluruh kegiatan sekolah dapat dikendalikan melalui keputusan satu kelompok tertentu.',
          'Menghilangkan seluruh perbedaan kebiasaan siswa agar setiap individu mempunyai cara berpikir dan pola interaksi yang sepenuhnya sama.',
          'Membatasi komunikasi antarkelas agar siswa tidak mempunyai kesempatan melakukan interaksi yang berpotensi menimbulkan konflik dalam lingkungan sekolah.',
          'Mengutamakan kepentingan satu kelompok siswa agar penyelesaian konflik dapat dilakukan tanpa mempertimbangkan pandangan kelompok lainnya.',
          'Memahami pola interaksi siswa dan menyusun kegiatan bersama agar komunikasi meningkat serta konflik sosial dapat dikurangi secara bertahap.',
        ],
        correctIndices: [4],
        explanation:
          'Sosiologi membantu memahami pola interaksi dan konflik sosial. Pengetahuan tersebut dapat digunakan untuk membangun kerja sama serta memperbaiki hubungan sosial. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Mengkaji Masyarakat).',
      },
      {
        id: 'x1-pg-12',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Fungsi Penelitian Sosial',
        stimulus:
          'Sebuah sekolah ingin mengetahui penyebab menurunnya minat siswa dalam mengikuti kegiatan organisasi. Pihak sekolah belum mengetahui apakah penyebabnya berkaitan dengan jadwal kegiatan, kurangnya fasilitas, atau rendahnya motivasi siswa. Sekolah kemudian meminta peneliti mengumpulkan informasi melalui angket dan wawancara. Hasil penelitian diharapkan dapat memberikan gambaran yang jelas mengenai faktor-faktor yang memengaruhi partisipasi siswa.',
        prompt:
          'Berdasarkan stimulus tersebut, fungsi utama penelitian sosial yang dilakukan sekolah adalah memperoleh informasi berdasarkan data untuk memahami faktor penyebab rendahnya partisipasi siswa dalam organisasi, yaitu ...',
        options: [
          'Menetapkan keputusan berdasarkan pendapat pribadi pihak sekolah tanpa perlu mempertimbangkan pengalaman dan pandangan siswa yang mengikuti organisasi.',
          'Mengumpulkan informasi secara sistematis untuk memahami fenomena sosial dan menghasilkan pengetahuan yang dapat digunakan sebagai dasar pengambilan keputusan.',
          'Membuktikan bahwa seluruh siswa memiliki motivasi yang sama sehingga perbedaan partisipasi tidak perlu diteliti lebih lanjut oleh sekolah.',
          'Menghilangkan kegiatan organisasi secara menyeluruh karena rendahnya partisipasi siswa dianggap sebagai bukti bahwa organisasi tidak memiliki manfaat.',
          'Menggantikan seluruh kebijakan sekolah dengan keputusan peneliti tanpa mempertimbangkan hasil pengumpulan dan analisis informasi dari lapangan.',
        ],
        correctIndices: [1],
        explanation:
          'Penelitian sosial berfungsi memperoleh informasi secara sistematis, memahami fenomena sosial, dan menyediakan dasar pengetahuan untuk pengambilan keputusan. (Sumber rujukan: Bab 2 – Fungsi Penelitian Sosial).',
      },
      {
        id: 'x1-pg-13',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Rancangan Penelitian Sosial',
        stimulus:
          'Seorang peneliti akan mengkaji hubungan antara penggunaan media sosial dan interaksi sosial siswa. Sebelum melakukan pengumpulan data, ia menentukan masalah dan tujuan penelitian. Ia juga menetapkan kelompok responden, metode pengumpulan data, serta teknik analisis yang akan digunakan. Seluruh tahapan tersebut disusun agar kegiatan penelitian berjalan terarah dan menghasilkan informasi yang sesuai dengan tujuan.',
        prompt:
          'Berdasarkan kegiatan tersebut, rancangan penelitian sosial memiliki peranan penting karena menjadi pedoman sistematis bagi peneliti dalam menentukan langkah-langkah pelaksanaan penelitian, yaitu ...',
        options: [
          'Menentukan hasil penelitian sejak awal agar seluruh informasi yang dikumpulkan sesuai dengan kesimpulan yang telah ditetapkan peneliti.',
          'Menghindari proses pengumpulan data agar penelitian dapat diselesaikan lebih cepat tanpa memerlukan keterlibatan responden di lapangan.',
          'Menyusun pedoman penelitian yang mencakup masalah, tujuan, responden, metode, serta teknik analisis agar penelitian berjalan terarah.',
          'Menggantikan seluruh proses analisis dengan pendapat pribadi peneliti agar hasil penelitian dapat disesuaikan dengan kepentingan lembaga.',
          'Menentukan teori yang paling populer tanpa mempertimbangkan kesesuaian teori tersebut dengan permasalahan dan tujuan penelitian sosial.',
        ],
        correctIndices: [2],
        explanation:
          'Rancangan penelitian merupakan pedoman yang membantu peneliti menentukan arah, tahapan, metode, sumber data, dan teknik analisis. (Sumber rujukan: Bab 2 – Rancangan Penelitian Sosial).',
      },
      {
        id: 'x1-pg-14',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kuantitatif',
        stimulus:
          'Seorang peneliti ingin mengetahui rata-rata waktu penggunaan media sosial oleh siswa kelas sepuluh. Ia membagikan angket kepada 150 siswa dan meminta mereka mencatat durasi penggunaan media sosial setiap hari. Data yang diperoleh berbentuk angka dan dikelompokkan berdasarkan kategori waktu penggunaan. Peneliti kemudian mengolah data tersebut menggunakan perhitungan statistik untuk memperoleh kesimpulan.',
        prompt:
          'Metode penelitian yang paling tepat digunakan dalam kegiatan tersebut adalah metode kuantitatif karena peneliti mengumpulkan data numerik dan mengolahnya menggunakan teknik analisis tertentu, yaitu ...',
        options: [
          'Metode kuantitatif, karena penelitian menggunakan data berbentuk angka yang dapat dihitung dan dianalisis menggunakan teknik statistik.',
          'Metode kualitatif, karena penelitian bertujuan memahami pengalaman pribadi siswa melalui cerita mendalam mengenai penggunaan media sosial sehari-hari.',
          'Metode gabungan, karena penelitian wajib menggabungkan wawancara mendalam dengan pengolahan angka meskipun tidak menggunakan dua jenis data.',
          'Metode historis, karena penelitian hanya mengandalkan dokumen masa lalu untuk menjelaskan perubahan kebiasaan penggunaan media sosial siswa.',
          'Metode eksperimen, karena penelitian harus memberikan perlakuan tertentu kepada seluruh siswa untuk mengetahui perubahan perilaku penggunaan media sosial.',
        ],
        correctIndices: [0],
        explanation:
          'Metode kuantitatif menggunakan data numerik dan analisis statistik untuk menjelaskan fenomena atau menguji hubungan antarvariabel. (Sumber rujukan: Bab 2 – Metode Kuantitatif).',
      },
      {
        id: 'x1-pg-15',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kualitatif',
        stimulus:
          'Seorang peneliti ingin memahami pengalaman siswa yang pernah mengalami perundungan di sekolah. Ia melakukan wawancara mendalam terhadap beberapa siswa yang bersedia menjadi informan. Peneliti memberikan kesempatan kepada informan untuk menceritakan pengalaman, perasaan, serta pandangan mereka secara terbuka. Informasi yang diperoleh kemudian dianalisis untuk menemukan tema dan makna dari pengalaman tersebut.',
        prompt:
          'Metode penelitian yang paling sesuai untuk mengungkap pengalaman, pandangan, dan makna yang dirasakan informan secara mendalam dalam fenomena perundungan adalah ...',
        options: [
          'Metode kuantitatif, karena seluruh pengalaman siswa harus diubah menjadi angka agar dapat dihitung menggunakan rumus statistik tertentu.',
          'Metode eksperimen, karena peneliti harus menciptakan kondisi perundungan untuk mengamati reaksi informan terhadap perlakuan yang diberikan.',
          'Metode survei numerik, karena penelitian hanya memerlukan persentase siswa yang mengalami perundungan tanpa memahami pengalaman masing-masing individu.',
          'Metode kualitatif, karena peneliti berusaha memahami pengalaman dan makna fenomena sosial melalui wawancara serta analisis mendalam.',
          'Metode gabungan, karena seluruh penelitian yang menggunakan wawancara harus selalu disertai pengolahan angka dan pengujian statistik.',
        ],
        correctIndices: [3],
        explanation:
          'Metode kualitatif bertujuan memahami makna, pengalaman, pandangan, dan proses sosial melalui data deskriptif yang mendalam. (Sumber rujukan: Bab 2 – Metode Kualitatif).',
      },
      {
        id: 'x1-pg-16',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Gabungan (Mixed Methods)',
        stimulus:
          'Sebuah penelitian dilakukan untuk mengetahui tingkat kepuasan siswa terhadap pelayanan perpustakaan sekolah. Peneliti menyebarkan angket kepada 200 siswa untuk memperoleh nilai kepuasan dalam bentuk angka. Setelah itu, peneliti mewawancarai beberapa siswa untuk memahami alasan mereka memberikan penilaian tertentu. Kedua jenis data tersebut dianalisis bersama agar peneliti memperoleh gambaran yang lebih lengkap mengenai pelayanan perpustakaan.',
        prompt:
          'Berdasarkan penggunaan data angka dan informasi hasil wawancara secara bersamaan, metode penelitian yang diterapkan peneliti tersebut adalah ...',
        options: [
          'Metode kuantitatif, karena penelitian hanya menggunakan hasil angket untuk mengukur kepuasan tanpa mempertimbangkan penjelasan dari informan.',
          'Metode kualitatif, karena penelitian hanya berfokus pada pengalaman siswa tanpa memerlukan pengukuran tingkat kepuasan menggunakan data angka.',
          'Metode historis, karena penelitian membandingkan seluruh catatan pelayanan perpustakaan masa lalu tanpa melakukan pengumpulan data dari siswa.',
          'Metode observasi, karena penelitian hanya mengandalkan pengamatan aktivitas siswa ketika menggunakan fasilitas perpustakaan sekolah.',
          'Metode gabungan, karena penelitian mengintegrasikan data numerik dari angket dan informasi mendalam dari wawancara untuk memperoleh pemahaman lebih lengkap.',
        ],
        correctIndices: [4],
        explanation:
          'Mixed methods menggabungkan pendekatan kuantitatif dan kualitatif dalam satu penelitian untuk mendapatkan pemahaman yang lebih menyeluruh. (Sumber rujukan: Bab 2 – Metode Gabungan (Mixed Methods)).',
      },
      {
        id: 'x1-pg-17',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Metode Kuantitatif dan Kualitatif',
        stimulus:
          'Dua kelompok mahasiswa melakukan penelitian mengenai kebiasaan membaca siswa. Kelompok pertama membagikan angket kepada banyak siswa dan menghitung persentase kebiasaan membaca berdasarkan frekuensi dalam satu minggu. Kelompok kedua mewawancarai beberapa siswa untuk mengetahui alasan mereka menyukai atau tidak menyukai kegiatan membaca. Kedua penelitian mempunyai tujuan umum yang sama, tetapi menggunakan pendekatan pengumpulan dan analisis data berbeda.',
        prompt:
          'Perbedaan mendasar antara pendekatan penelitian kedua kelompok tersebut terletak pada karakteristik data dan cara menganalisisnya, yaitu ...',
        options: [
          'Kelompok pertama menggunakan data pengalaman mendalam, sedangkan kelompok kedua menggunakan angka statistik untuk mengukur frekuensi membaca siswa.',
          'Kelompok pertama menggunakan data numerik untuk mengukur pola membaca, sedangkan kelompok kedua menggunakan data deskriptif untuk memahami alasan dan pengalaman siswa.',
          'Kelompok pertama menggunakan data historis, sedangkan kelompok kedua menggunakan data eksperimen untuk membuktikan hubungan sebab akibat dalam kebiasaan membaca.',
          'Kelompok pertama menggunakan wawancara terbuka, sedangkan kelompok kedua menggunakan angket tertutup untuk menghitung persentase minat membaca siswa.',
          'Kelompok pertama menggunakan metode gabungan, sedangkan kelompok kedua menggunakan metode kuantitatif karena keduanya melibatkan beberapa orang sebagai responden penelitian.',
        ],
        correctIndices: [1],
        explanation:
          'Penelitian kuantitatif berfokus pada data angka, sedangkan penelitian kualitatif berfokus pada pemahaman mendalam terhadap pengalaman, pandangan, dan makna. (Sumber rujukan: Bab 2 – Metode Kuantitatif dan Kualitatif).',
      },
      {
        id: 'x1-pg-18',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Seorang peneliti mengkaji perubahan jumlah penduduk di sebuah desa selama lima tahun terakhir. Ia memperoleh data dari laporan kependudukan yang diterbitkan oleh kantor desa. Selain itu, ia melakukan wawancara langsung dengan petugas administrasi untuk memperoleh penjelasan mengenai perubahan jumlah penduduk. Peneliti menggunakan kedua sumber tersebut untuk memastikan bahwa informasi yang diperoleh sesuai dengan kondisi masyarakat.',
        prompt:
          'Berdasarkan sumber informasi yang digunakan, laporan kependudukan dan hasil wawancara langsung merupakan contoh sumber penelitian yang berbeda, yaitu ...',
        options: [
          'Keduanya termasuk sumber primer karena seluruh informasi yang digunakan peneliti diperoleh melalui kegiatan administrasi dan wawancara langsung.',
          'Keduanya termasuk sumber sekunder karena seluruh informasi berasal dari dokumen resmi yang telah diterbitkan oleh lembaga pemerintahan setempat.',
          'Laporan kependudukan merupakan sumber primer, sedangkan wawancara langsung dengan petugas merupakan sumber sekunder dalam kegiatan penelitian sosial.',
          'Laporan kependudukan merupakan sumber sekunder, sedangkan wawancara langsung merupakan sumber primer yang diperoleh dari informan secara langsung.',
          'Laporan kependudukan merupakan sumber tersier, sedangkan wawancara langsung merupakan sumber sekunder yang digunakan untuk melengkapi penelitian.',
        ],
        correctIndices: [3],
        explanation:
          'Sumber primer diperoleh secara langsung dari informan atau lapangan, sedangkan sumber sekunder berasal dari dokumen atau data yang telah tersedia. (Sumber rujukan: Bab 2 – Sumber Penelitian Sosial).',
      },
      {
        id: 'x1-pg-19',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Seorang siswa melakukan penelitian mengenai sejarah perkembangan organisasi pemuda di daerahnya. Ia membaca buku sejarah, laporan kegiatan organisasi, dan artikel yang diterbitkan beberapa tahun sebelumnya. Ia juga mengumpulkan informasi melalui wawancara dengan pengurus organisasi yang masih aktif. Semua informasi tersebut digunakan untuk memahami perkembangan organisasi dari masa ke masa.',
        prompt:
          'Apabila peneliti menggunakan buku sejarah dan laporan kegiatan yang telah tersedia sebelum penelitiannya dilakukan, kedua bahan tersebut termasuk kategori sumber penelitian yang ...',
        options: [
          'Primer, karena seluruh dokumen tertulis yang diterbitkan lembaga resmi selalu dianggap sebagai informasi langsung dari objek penelitian sosial.',
          'Primer, karena dokumen yang berkaitan dengan sejarah organisasi tidak memerlukan pemeriksaan kembali terhadap asal dan proses pembuatannya.',
          'Sekunder, karena informasi diperoleh melalui dokumen atau publikasi yang telah tersedia dan sebelumnya disusun oleh pihak lain.',
          'Tersier, karena seluruh buku sejarah dan laporan organisasi merupakan rangkuman dari berbagai pendapat yang tidak memiliki informasi penelitian.',
          'Eksperimental, karena laporan organisasi dan buku sejarah digunakan untuk menguji perubahan perilaku melalui perlakuan terhadap kelompok penelitian.',
        ],
        correctIndices: [2],
        explanation:
          'Buku dan laporan yang telah tersedia dapat menjadi sumber sekunder, bergantung pada asal dan sifat informasi yang digunakan. (Sumber rujukan: Bab 2 – Sumber Penelitian Sosial).',
      },
      {
        id: 'x1-pg-20',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Seorang peneliti ingin mengkaji pengalaman siswa yang pernah mengalami perundungan. Sebelum wawancara, ia menjelaskan tujuan penelitian, penggunaan data, dan hak informan untuk menolak menjawab pertanyaan tertentu. Ia tidak mencantumkan nama asli informan dalam laporan penelitian. Peneliti juga memastikan bahwa informasi pribadi yang diberikan tidak disebarluaskan kepada pihak yang tidak berkepentingan.',
        prompt:
          'Berdasarkan tindakan peneliti tersebut, prinsip etika penelitian sosial yang paling jelas diterapkan adalah menjaga kerahasiaan identitas serta menghormati hak informan dalam memberikan informasi, yaitu ...',
        options: [
          'Objektivitas, karena peneliti harus menyampaikan seluruh identitas informan agar pembaca dapat menilai kebenaran pengalaman yang disampaikan.',
          'Manipulasi data, karena peneliti diperbolehkan mengubah informasi pribadi informan untuk menyesuaikan hasil penelitian dengan tujuan tertentu.',
          'Generalisasi, karena peneliti harus menggunakan identitas lengkap informan agar seluruh pengalaman dapat diterapkan kepada masyarakat secara umum.',
          'Publikasi terbuka, karena seluruh informasi yang diperoleh selama penelitian wajib disebarluaskan tanpa mempertimbangkan persetujuan dan privasi informan.',
          'Kerahasiaan dan persetujuan informan, karena peneliti melindungi identitas serta memberikan kebebasan kepada informan dalam berpartisipasi.',
        ],
        correctIndices: [4],
        explanation:
          'Etika penelitian mengharuskan peneliti menghormati hak informan, memperoleh persetujuan, dan menjaga kerahasiaan data pribadi. (Sumber rujukan: Bab 2 – Etika Penelitian Sosial).',
      },
      {
        id: 'x1-pg-21',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Dalam penelitian mengenai kondisi ekonomi keluarga, seorang peneliti meminta informasi mengenai pendapatan dan pekerjaan responden. Sebelum wawancara, peneliti menyampaikan tujuan penelitian dan menjelaskan bahwa keikutsertaan responden bersifat sukarela. Responden diberikan kesempatan untuk bertanya sebelum menyetujui kegiatan wawancara. Peneliti tidak memaksa responden memberikan informasi apabila mereka merasa tidak nyaman.',
        prompt:
          'Prinsip etika penelitian yang paling tepat ditunjukkan melalui pemberian informasi kepada responden dan kebebasan mereka menentukan kesediaan berpartisipasi adalah ...',
        options: [
          'Informed consent, karena responden memperoleh penjelasan yang cukup sebelum memberikan persetujuan secara sadar untuk berpartisipasi dalam penelitian.',
          'Kerahasiaan data, karena peneliti wajib menyimpan seluruh informasi ekonomi tanpa perlu menjelaskan tujuan kegiatan penelitian kepada responden.',
          'Objektivitas penelitian, karena peneliti harus menghindari seluruh bentuk interaksi langsung dengan responden selama proses pengumpulan informasi sosial.',
          'Validitas data, karena peneliti harus memastikan setiap responden memberikan jawaban yang sama agar hasil penelitian mudah dibandingkan.',
          'Manipulasi informasi, karena peneliti dapat menyembunyikan tujuan penelitian agar responden memberikan informasi tanpa mengetahui maksud sebenarnya.',
        ],
        correctIndices: [0],
        explanation:
          'Informed consent adalah persetujuan yang diberikan secara sadar setelah responden memperoleh penjelasan mengenai tujuan dan prosedur penelitian. (Sumber rujukan: Bab 2 – Etika Penelitian Sosial).',
      },
      {
        id: 'x1-pg-22',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Rancangan Penelitian Sosial',
        stimulus:
          'Sebuah kelompok siswa akan meneliti pengaruh kegiatan ekstrakurikuler terhadap kemampuan kerja sama. Mereka menentukan siswa kelas sepuluh sebagai populasi penelitian. Selanjutnya, mereka memilih sebagian siswa sebagai sampel dan menyusun angket untuk mengumpulkan data. Sebelum penelitian dimulai, kelompok tersebut juga menentukan cara mengolah dan menyajikan hasil penelitian.',
        prompt:
          'Komponen rancangan penelitian yang berkaitan dengan penentuan sebagian anggota populasi untuk mewakili karakteristik kelompok yang diteliti disebut ...',
        options: [
          'Variabel penelitian, karena bagian tersebut menunjukkan seluruh gejala yang akan diamati dan diukur selama proses penelitian berlangsung.',
          'Teknik analisis data, karena bagian tersebut menjelaskan cara mengolah informasi yang diperoleh setelah seluruh kegiatan pengumpulan data selesai dilaksanakan.',
          'Instrumen penelitian, karena bagian tersebut merupakan alat yang digunakan untuk memperoleh informasi melalui pertanyaan atau pengamatan terhadap responden penelitian.',
          'Sampel penelitian, karena bagian tersebut merupakan sebagian anggota populasi yang dipilih untuk memberikan informasi sesuai kebutuhan penelitian.',
          'Tujuan penelitian, karena bagian tersebut menjelaskan hasil akhir yang diharapkan dapat diperoleh melalui proses pengumpulan informasi sosial.',
        ],
        correctIndices: [3],
        explanation:
          'Sampel adalah bagian dari populasi yang dipilih sebagai wakil untuk memperoleh informasi dalam suatu penelitian. (Sumber rujukan: Bab 2 – Rancangan Penelitian Sosial).',
      },
      {
        id: 'x1-pg-23',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kuantitatif',
        stimulus:
          'Seorang peneliti ingin mengetahui hubungan antara tingkat pendidikan orang tua dan prestasi akademik siswa. Ia mengumpulkan data tingkat pendidikan orang tua dan nilai rapor siswa dari sejumlah responden. Data tersebut kemudian dimasukkan ke dalam tabel dan dianalisis menggunakan teknik statistik. Peneliti ingin mengetahui apakah terdapat hubungan antara kedua variabel yang sedang diteliti.',
        prompt:
          'Berdasarkan tujuan dan karakteristik data yang dikumpulkan, pendekatan penelitian yang paling tepat untuk menganalisis hubungan antara tingkat pendidikan orang tua dan prestasi akademik siswa adalah ...',
        options: [
          'Kualitatif, karena penelitian harus menggali pengalaman pribadi orang tua dan siswa melalui wawancara mendalam tanpa menggunakan data numerik.',
          'Kuantitatif, karena penelitian menggunakan data numerik dari dua variabel yang dapat dianalisis untuk mengetahui pola hubungan secara statistik.',
          'Gabungan, karena penelitian harus menggunakan observasi, wawancara, dan perhitungan statistik meskipun tujuan penelitian hanya mengukur hubungan variabel.',
          'Historis, karena penelitian menggunakan catatan pendidikan masa lalu untuk menggambarkan seluruh perubahan kondisi sosial keluarga responden.',
          'Etnografi, karena penelitian harus mengikuti seluruh kegiatan keluarga selama beberapa tahun untuk memahami budaya pendidikan masyarakat.',
        ],
        correctIndices: [1],
        explanation:
          'Metode kuantitatif tepat digunakan karena peneliti mengumpulkan data angka dan menganalisis hubungan antara variabel menggunakan statistik. (Sumber rujukan: Bab 2 – Metode Kuantitatif).',
      },
      {
        id: 'x1-pg-24',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Sumber dan Etika Penelitian Sosial',
        stimulus:
          'Seorang peneliti melakukan penelitian mengenai kebiasaan belajar siswa di sekolah. Ia menemukan bahwa sebagian besar responden memberikan jawaban yang berbeda dengan dugaan awalnya. Walaupun hasil tersebut tidak sesuai dengan harapan, peneliti tetap mencatat seluruh jawaban responden. Ia kemudian menganalisis data berdasarkan informasi yang benar-benar diperoleh selama proses penelitian.',
        prompt:
          'Sikap peneliti yang tetap menyajikan data sesuai hasil lapangan meskipun tidak mendukung dugaan awal menunjukkan penerapan prinsip penelitian yang mengutamakan kejujuran dan ketidakberpihakan, yaitu ...',
        options: [
          'Kerahasiaan, karena peneliti menyembunyikan seluruh hasil penelitian agar tidak diketahui oleh pihak yang mempunyai kepentingan berbeda.',
          'Persetujuan informan, karena peneliti meminta seluruh responden menyetujui hasil penelitian sebelum data dimasukkan ke dalam laporan.',
          'Objektivitas, karena peneliti menyampaikan hasil berdasarkan bukti dan tidak mengubah data untuk menyesuaikan harapan pribadi.',
          'Manipulasi, karena peneliti mengubah hasil yang tidak sesuai dugaan agar kesimpulan penelitian terlihat lebih meyakinkan bagi pembaca.',
          'Selektivitas, karena peneliti hanya menggunakan data yang mendukung pendapat awal dan mengabaikan seluruh informasi yang berbeda.',
        ],
        correctIndices: [2],
        explanation:
          'Objektivitas berarti peneliti menyampaikan hasil sesuai bukti dan data, bukan berdasarkan kepentingan atau harapan pribadinya. (Sumber rujukan: Bab 2 – Sumber dan Etika Penelitian Sosial).',
      },
      {
        id: 'x1-pg-25',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Metode Gabungan (Mixed Methods)',
        stimulus:
          'Pemerintah ingin meneliti keberhasilan program pemberdayaan ekonomi masyarakat. Peneliti membagikan angket untuk mengukur perubahan pendapatan peserta sebelum dan setelah mengikuti program. Selain itu, peneliti melakukan wawancara dengan beberapa peserta untuk mengetahui pengalaman mereka selama menjalankan usaha. Hasil pengukuran dan wawancara digunakan secara bersama untuk menilai keberhasilan program.',
        prompt:
          'Alasan paling tepat menggunakan metode gabungan dalam penelitian tersebut adalah karena peneliti membutuhkan data angka mengenai perubahan pendapatan sekaligus penjelasan mendalam mengenai pengalaman peserta program, yaitu ...',
        options: [
          'Metode gabungan membantu peneliti memperoleh gambaran lebih menyeluruh dengan mengintegrasikan hasil pengukuran numerik dan penjelasan pengalaman peserta.',
          'Metode kuantitatif membantu peneliti menghilangkan seluruh informasi wawancara agar hasil penelitian hanya didasarkan pada perubahan pendapatan peserta.',
          'Metode kualitatif membantu peneliti mengabaikan data pendapatan karena pengalaman pribadi dianggap lebih penting daripada seluruh informasi numerik.',
          'Metode eksperimen membantu peneliti mengganti kegiatan wawancara dengan pemberian perlakuan yang sama kepada seluruh peserta program pemberdayaan.',
          'Metode historis membantu peneliti menggunakan dokumen lama tanpa melakukan pengukuran pendapatan dan wawancara terhadap peserta program.',
        ],
        correctIndices: [0],
        explanation:
          'Mixed methods menggabungkan kekuatan data kuantitatif dan kualitatif sehingga hasil penelitian dapat menjelaskan angka sekaligus alasan di balik angka tersebut. (Sumber rujukan: Bab 2 – Metode Gabungan (Mixed Methods)).',
      },
      {
        id: 'x1-pg-26',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Sumber dan Etika Penelitian Sosial',
        stimulus:
          'Seorang siswa meneliti kondisi kebersihan lingkungan sekolah. Ia memperoleh informasi melalui pengamatan langsung terhadap tempat pembuangan sampah dan wawancara dengan petugas kebersihan. Ia juga membaca laporan kebersihan sekolah yang dibuat pada tahun sebelumnya. Ketika menyusun laporan, siswa meminta izin untuk menggunakan informasi yang bersifat pribadi dan tidak mencantumkan identitas narasumber tanpa persetujuan.',
        prompt:
          'Berdasarkan stimulus tersebut, tindakan yang paling tepat untuk menunjukkan pemahaman mengenai sumber dan etika penelitian sosial adalah ...',
        options: [
          'Menganggap seluruh laporan lama sebagai sumber primer dan mencantumkan nama semua narasumber meskipun mereka tidak memberikan persetujuan.',
          'Mengabaikan hasil pengamatan langsung karena laporan tertulis dianggap selalu lebih akurat dibandingkan informasi yang diperoleh dari lapangan.',
          'Menggunakan informasi pribadi secara bebas karena seluruh keterangan yang diberikan narasumber otomatis menjadi milik peneliti setelah wawancara selesai.',
          'Menggunakan pengamatan dan wawancara sebagai sumber langsung, memanfaatkan laporan sebagai sumber sekunder, serta menjaga privasi narasumber.',
          'Mengubah informasi wawancara agar sesuai dengan laporan lama dan menghilangkan seluruh data yang menunjukkan adanya perbedaan informasi.',
        ],
        correctIndices: [3],
        explanation:
          'Pengamatan dan wawancara langsung merupakan sumber primer, laporan terdahulu merupakan sumber sekunder, sedangkan perlindungan identitas merupakan bagian dari etika penelitian. (Sumber rujukan: Bab 2 – Sumber dan Etika Penelitian Sosial).',
      },
      {
        id: 'x1-pg-27',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 & Bab 2 – Kajian dan Penelitian Sosiologi',
        stimulus:
          'Sebuah desa mengalami perubahan sosial setelah dibangunnya kawasan wisata baru. Sebagian penduduk mulai bekerja sebagai pedagang dan penyedia jasa wisata, sedangkan sebagian lainnya tetap menjalankan pekerjaan tradisional. Perubahan tersebut memengaruhi pola interaksi, pendapatan, dan hubungan antarkelompok masyarakat. Pemerintah desa ingin melakukan penelitian untuk memahami perubahan tersebut sebelum menentukan program pembangunan selanjutnya.',
        prompt:
          'Apabila pemerintah ingin memahami perubahan hubungan sosial masyarakat sekaligus memperoleh informasi yang dapat digunakan untuk menyusun kebijakan pembangunan, penerapan ilmu sosiologi yang paling tepat adalah ...',
        options: [
          'Mengkaji kondisi geografis kawasan wisata dan menentukan kebijakan berdasarkan luas wilayah tanpa mempertimbangkan perubahan hubungan sosial masyarakat.',
          'Menggunakan teori ekonomi untuk menghitung pendapatan masyarakat tanpa melakukan penelitian mengenai perubahan interaksi dan struktur kehidupan sosial.',
          'Menentukan kebijakan pembangunan berdasarkan pendapat pemerintah saja agar proses pengambilan keputusan tidak memerlukan keterlibatan masyarakat.',
          'Menggunakan penelitian eksperimen untuk mengubah seluruh mata pencaharian masyarakat dan mengukur perubahan perilaku setelah program dilaksanakan.',
          'Mengkaji interaksi dan perubahan sosial melalui penelitian sistematis, kemudian menggunakan hasilnya sebagai dasar perencanaan pembangunan masyarakat.',
        ],
        correctIndices: [4],
        explanation:
          'Sosiologi mempelajari hubungan dan perubahan sosial masyarakat. Hasil penelitian sosial dapat digunakan sebagai dasar perencanaan serta pelaksanaan pembangunan yang sesuai kebutuhan masyarakat. (Sumber rujukan: Bab 1 – Kajian Ilmu Sosiologi; Bab 2 – Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      // --- PGK 5 Soal ---
      {
        id: 'x1-pgk-1',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Seorang peneliti melakukan kajian mengenai kebiasaan gotong royong masyarakat di sebuah desa. Ia mengamati kegiatan warga dan mencatat bentuk kerja sama yang dilakukan dalam kehidupan sehari-hari. Hasil pengamatan kemudian dibandingkan dengan teori serta penelitian terdahulu yang membahas solidaritas masyarakat. Peneliti menyusun penjelasan berdasarkan fakta tanpa memberikan penilaian pribadi mengenai kelompok yang diteliti.',
        prompt:
          'Berdasarkan kegiatan penelitian tersebut, manakah karakteristik ilmu sosiologi yang tercermin dalam proses pengumpulan dan pengolahan informasi mengenai kehidupan masyarakat?',
        options: [
          'Empiris, karena peneliti menggunakan pengamatan langsung terhadap kegiatan gotong royong sebagai dasar memperoleh informasi mengenai kehidupan sosial masyarakat.',
          'Teoretis, karena peneliti menyusun penjelasan berdasarkan hubungan antarfakta dan konsep untuk memahami pola kerja sama masyarakat.',
          'Nonetis, karena peneliti berusaha menjelaskan fenomena sosial secara objektif tanpa memberikan penilaian mengenai baik atau buruknya masyarakat.',
          'Kumulatif, karena peneliti mengembangkan pemahaman dengan membandingkan hasil kajian terhadap teori dan penelitian yang sudah ada sebelumnya.',
          'Spekulatif, karena peneliti menentukan kesimpulan berdasarkan perkiraan pribadi tanpa membutuhkan pengamatan dan informasi dari kehidupan masyarakat.',
        ],
        correctIndices: [0, 1, 2, 3],
        explanation:
          'A benar karena empiris menggunakan pengamatan nyata. B benar karena teoretis menyusun hubungan logis antarfakta. C benar karena nonetis tidak memberikan penilaian moral. D benar karena kumulatif mengembangkan teori terdahulu. E salah karena spekulasi tanpa bukti bukan karakteristik ilmiah sosiologi.',
      },
      {
        id: 'x1-pgk-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Mengkaji Masyarakat',
        stimulus:
          'Pemerintah daerah menemukan peningkatan jumlah anak putus sekolah di beberapa wilayah. Pemerintah melakukan kajian mengenai kondisi ekonomi keluarga, akses pendidikan, dan lingkungan sosial masyarakat. Hasil kajian digunakan untuk menyusun program bantuan pendidikan dan pelatihan keterampilan bagi keluarga kurang mampu. Pelaksanaan program kemudian dievaluasi untuk mengetahui manfaatnya terhadap kondisi masyarakat.',
        prompt:
          'Berdasarkan stimulus tersebut, manakah pernyataan yang tepat mengenai penerapan fungsi sosiologi dalam memahami dan meningkatkan kesejahteraan masyarakat?',
        options: [
          'Sosiologi membantu perencanaan sosial dengan menyediakan informasi mengenai kondisi masyarakat sebelum pemerintah menetapkan program bantuan pendidikan.',
          'Sosiologi membantu pembangunan sosial dengan memberikan pemahaman mengenai kebutuhan dan potensi masyarakat dalam pelaksanaan program peningkatan kesejahteraan.',
          'Sosiologi membantu pemecahan masalah sosial dengan mengidentifikasi faktor penyebab anak putus sekolah dan mempertimbangkan langkah penanganannya.',
          'Sosiologi membantu penelitian sosial melalui pengumpulan dan analisis data untuk mengetahui perubahan kondisi masyarakat setelah program dilaksanakan.',
          'Sosiologi bertugas menentukan kelompok masyarakat yang harus disalahkan atas meningkatnya anak putus sekolah tanpa mempertimbangkan faktor sosial lainnya.',
        ],
        correctIndices: [0, 1, 2, 3],
        explanation:
          'A benar karena data sosial menjadi dasar perencanaan. B benar karena sosiologi mendukung pembangunan sesuai kebutuhan. C benar karena sosiologi membantu mengidentifikasi penyebab dan solusi. D benar karena penelitian mengumpulkan dan mengevaluasi informasi. E salah karena sosiologi tidak bertujuan menyalahkan kelompok tertentu.',
      },
      {
        id: 'x1-pgk-3',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Penelitian Sosial',
        stimulus:
          'Sebuah kelompok peneliti ingin mengetahui pengaruh kegiatan organisasi terhadap kemampuan kepemimpinan siswa. Mereka menyebarkan angket kepada 100 siswa untuk memperoleh data tingkat partisipasi dan kemampuan kepemimpinan. Setelah itu, beberapa siswa diwawancarai untuk mengetahui pengalaman mereka selama mengikuti organisasi. Peneliti menggabungkan hasil pengukuran dan wawancara untuk memperoleh pemahaman yang lebih lengkap.',
        prompt:
          'Berdasarkan kegiatan penelitian tersebut, manakah pernyataan yang benar mengenai metode penelitian sosial dan penerapannya dalam kegiatan pengumpulan data?',
        options: [
          'Metode kuantitatif menggunakan angket untuk memperoleh data numerik yang dapat dihitung dan dianalisis menggunakan teknik statistik tertentu.',
          'Metode kualitatif menggunakan wawancara untuk memahami pengalaman, pandangan, serta makna yang dirasakan siswa selama mengikuti organisasi.',
          'Metode gabungan mengintegrasikan hasil angket dan wawancara agar peneliti memperoleh gambaran mengenai fenomena dari dua jenis data.',
          'Metode kuantitatif selalu mengharuskan peneliti melakukan wawancara mendalam kepada seluruh responden sebelum melakukan perhitungan statistik.',
          'Metode kualitatif hanya dapat digunakan apabila peneliti memperoleh data berbentuk angka yang berasal dari hasil penyebaran angket.',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'A benar karena angket dapat menghasilkan data kuantitatif. B benar karena wawancara mendalam dapat menghasilkan data kualitatif. C benar karena mixed methods menggabungkan kedua pendekatan. D salah karena wawancara mendalam bukan syarat wajib kuantitatif. E salah karena kualitatif tidak harus berupa angka.',
      },
      {
        id: 'x1-pgk-4',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Seorang siswa meneliti perubahan jumlah pengunjung perpustakaan sekolah selama tiga tahun terakhir. Ia memperoleh informasi dari laporan kunjungan yang disimpan petugas perpustakaan. Siswa tersebut juga melakukan wawancara langsung dengan petugas dan beberapa pengunjung untuk mengetahui penyebab perubahan jumlah kunjungan. Seluruh informasi diperiksa kembali sebelum digunakan dalam laporan penelitian.',
        prompt:
          'Berdasarkan stimulus tersebut, manakah pernyataan yang benar mengenai sumber informasi dan penggunaannya dalam penelitian sosial?',
        options: [
          'Wawancara langsung dengan petugas perpustakaan dapat menjadi sumber primer karena informasi diperoleh secara langsung dari informan penelitian.',
          'Laporan kunjungan perpustakaan yang telah tersedia dapat menjadi sumber sekunder karena peneliti memanfaatkan dokumen yang sudah dibuat sebelumnya.',
          'Pengamatan langsung terhadap aktivitas pengunjung dapat menjadi sumber primer karena peneliti memperoleh informasi secara langsung dari objek yang diamati.',
          'Seluruh dokumen tertulis yang ditemukan peneliti otomatis menjadi sumber primer meskipun informasi tersebut telah dikumpulkan dan diterbitkan pihak lain.',
          'Informasi dari berbagai sumber dapat dibandingkan untuk membantu memeriksa kesesuaian data dan meningkatkan kepercayaan terhadap hasil penelitian.',
        ],
        correctIndices: [0, 1, 2, 4],
        explanation:
          'A benar karena wawancara langsung menghasilkan data primer. B benar karena laporan yang telah tersedia dapat menjadi sumber sekunder. C benar karena pengamatan langsung menghasilkan data primer. D salah karena kategori dokumen bergantung pada asal dan sifat informasinya. E benar karena perbandingan sumber membantu memeriksa konsistensi data.',
      },
      {
        id: 'x1-pgk-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Seorang peneliti melakukan wawancara mengenai pengalaman diskriminasi yang dialami masyarakat. Sebelum wawancara, ia menjelaskan tujuan dan manfaat penelitian kepada setiap informan. Informan diberikan kebebasan untuk menolak menjawab pertanyaan yang dianggap terlalu pribadi. Peneliti juga menyamarkan identitas informan dan menyimpan seluruh data penelitian dengan hati-hati.',
        prompt:
          'Berdasarkan stimulus tersebut, manakah tindakan yang termasuk penerapan prinsip etika dalam penelitian sosial untuk melindungi hak dan kepentingan informan?',
        options: [
          'Meminta persetujuan informan setelah menjelaskan tujuan penelitian dan memberikan kesempatan kepada mereka untuk memahami proses wawancara.',
          'Menjaga kerahasiaan identitas informan dengan menggunakan nama samaran ketika menyajikan hasil penelitian kepada pembaca laporan.',
          'Menghormati hak informan untuk tidak menjawab pertanyaan tertentu apabila mereka merasa tidak nyaman memberikan informasi pribadi.',
          'Menyebarkan seluruh rekaman wawancara kepada masyarakat agar hasil penelitian dapat diperiksa tanpa mempertimbangkan persetujuan informan.',
          'Menyampaikan hasil penelitian secara jujur berdasarkan informasi yang diperoleh tanpa mengubah jawaban informan untuk kepentingan tertentu.',
        ],
        correctIndices: [0, 1, 2, 4],
        explanation:
          'A benar karena persetujuan diberikan setelah penjelasan. B benar karena identitas perlu dilindungi. C benar karena informan berhak menolak menjawab. D salah karena penyebaran rekaman tanpa izin melanggar privasi. E benar karena peneliti harus jujur dan objektif.',
      },
      // --- Benar/Salah 5 Soal (4 pernyataan per soal) ---
      {
        id: 'x1-bs-1',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kelahiran dan Karakteristik Sosiologi',
        stimulus:
          'Perkembangan masyarakat Eropa pada abad ke-18 dan ke-19 ditandai dengan berbagai perubahan besar dalam kehidupan sosial. Revolusi Industri menyebabkan perubahan sistem produksi, pola pekerjaan, dan perpindahan penduduk menuju perkotaan. Revolusi Prancis juga membawa perubahan dalam sistem politik dan hubungan sosial masyarakat. Kondisi tersebut mendorong pemikir untuk mengembangkan kajian ilmiah mengenai masyarakat dan berbagai permasalahan yang muncul.',
        prompt: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
        options: [
          'Sosiologi berkembang sebagai ilmu pengetahuan karena perubahan besar dalam masyarakat mendorong kebutuhan memahami kehidupan sosial secara ilmiah.',
          'Auguste Comte dikenal sebagai tokoh yang memperkenalkan istilah sosiologi dan mengembangkan pendekatan positivisme dalam kajian masyarakat.',
          'Karakteristik empiris menunjukkan bahwa sosiologi menyusun penjelasan berdasarkan dugaan pribadi tanpa membutuhkan bukti dari kehidupan masyarakat.',
          'Karakteristik kumulatif menunjukkan bahwa perkembangan teori sosiologi dapat dilakukan dengan mengembangkan dan memperbaiki teori yang sudah ada sebelumnya.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena perubahan sosial mendorong lahirnya kajian masyarakat. 2 benar karena Auguste Comte memperkenalkan istilah sosiologi dan positivisme. 3 salah karena empiris menekankan fakta dan pengamatan nyata. 4 benar karena kumulatif mengembangkan teori yang telah ada.',
      },
      {
        id: 'x1-bs-2',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Objek Kajian dan Fungsi Sosiologi',
        stimulus:
          'Masyarakat merupakan objek kajian utama dalam ilmu sosiologi karena kehidupan manusia melibatkan berbagai bentuk hubungan sosial. Hubungan tersebut dapat berupa kerja sama, persaingan, konflik, maupun proses penyesuaian sosial. Pengetahuan mengenai kehidupan masyarakat dapat digunakan untuk membantu pemerintah menyusun program pembangunan. Selain itu, kajian sosiologi juga dapat dimanfaatkan untuk memahami dan menangani berbagai persoalan sosial.',
        prompt: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
        options: [
          'Interaksi sosial antara individu dan kelompok merupakan salah satu objek kajian sosiologi yang dapat diamati dalam kehidupan masyarakat.',
          'Fungsi perencanaan sosial membantu pemerintah menyusun program berdasarkan informasi mengenai kebutuhan dan kondisi masyarakat.',
          'Fungsi sosiologi dalam pemecahan masalah sosial hanya bertujuan memberikan hukuman kepada individu yang dianggap menjadi penyebab masalah.',
          'Fungsi sosiologi dalam penelitian sosial berkaitan dengan kegiatan mengumpulkan, mengolah, dan menganalisis informasi mengenai fenomena masyarakat.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena interaksi sosial merupakan objek kajian sosiologi. 2 benar karena perencanaan sosial membutuhkan informasi kondisi masyarakat. 3 salah karena pemecahan masalah mencari penyebab dan solusi, bukan sekadar menghukum. 4 benar karena penelitian sosial mengolah informasi secara sistematis.',
      },
      {
        id: 'x1-bs-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Penelitian Sosial',
        stimulus:
          'Penelitian sosial dilakukan untuk memperoleh pengetahuan mengenai berbagai fenomena yang terjadi dalam masyarakat. Peneliti perlu menentukan pendekatan yang sesuai dengan tujuan dan karakteristik data yang ingin diperoleh. Metode kuantitatif banyak menggunakan data angka, sedangkan metode kualitatif berusaha memahami pengalaman dan makna. Metode gabungan mengintegrasikan kedua pendekatan tersebut agar peneliti memperoleh informasi yang lebih menyeluruh.',
        prompt: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
        options: [
          'Metode kuantitatif menggunakan data numerik yang dapat diolah melalui perhitungan atau analisis statistik sesuai kebutuhan penelitian.',
          'Metode kualitatif digunakan untuk memahami pengalaman, pandangan, dan makna suatu fenomena melalui informasi yang bersifat deskriptif.',
          'Metode gabungan hanya menggunakan data angka karena wawancara mendalam tidak dapat digunakan dalam penelitian yang bersifat ilmiah.',
          'Pemilihan metode penelitian harus mempertimbangkan tujuan penelitian, jenis informasi yang dibutuhkan, dan karakteristik fenomena yang dikaji.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena kuantitatif menggunakan data angka. 2 benar karena kualitatif memahami makna dan pengalaman. 3 salah karena metode gabungan mengintegrasikan data kuantitatif dan kualitatif. 4 benar karena metode dipilih sesuai tujuan dan kebutuhan penelitian.',
      },
      {
        id: 'x1-bs-4',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Dalam penelitian sosial, informasi dapat diperoleh melalui berbagai sumber yang mempunyai karakteristik berbeda. Peneliti dapat melakukan pengamatan langsung, wawancara dengan informan, atau menyebarkan angket kepada responden. Selain itu, peneliti juga dapat memanfaatkan buku, laporan, dan dokumen yang telah tersedia. Setiap sumber informasi perlu diperiksa kesesuaiannya dengan masalah dan tujuan penelitian yang sedang dilakukan.',
        prompt: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
        options: [
          'Wawancara langsung dengan informan dapat digunakan sebagai sumber primer karena peneliti memperoleh informasi secara langsung dari pihak yang diteliti.',
          'Buku dan laporan yang sudah diterbitkan sebelumnya dapat dimanfaatkan sebagai sumber sekunder dalam kegiatan penelitian sosial.',
          'Semua sumber informasi yang diperoleh melalui internet otomatis menjadi sumber primer karena peneliti dapat mengaksesnya secara langsung.',
          'Peneliti perlu memeriksa kesesuaian sumber informasi agar data yang digunakan relevan dengan masalah dan tujuan penelitian.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena wawancara langsung dapat menghasilkan data primer. 2 benar karena buku dan laporan terdahulu dapat menjadi sumber sekunder. 3 salah karena sumber internet dapat berupa primer atau sekunder sesuai asal informasinya. 4 benar karena relevansi dan kualitas sumber perlu diperiksa.',
      },
      {
        id: 'x1-bs-5',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Penelitian sosial sering melibatkan manusia sebagai responden atau informan yang memberikan informasi mengenai kehidupan mereka. Oleh karena itu, peneliti perlu memperhatikan hak, keamanan, serta kenyamanan setiap orang yang terlibat. Sebelum melakukan pengumpulan data, peneliti perlu menjelaskan tujuan penelitian dan meminta persetujuan informan. Informasi pribadi juga harus dilindungi agar tidak menimbulkan kerugian bagi pihak yang memberikan keterangan.',
        prompt: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
        options: [
          'Peneliti sebaiknya menjelaskan tujuan dan prosedur penelitian kepada informan sebelum meminta persetujuan mereka untuk berpartisipasi.',
          'Identitas informan boleh disebarluaskan tanpa persetujuan apabila informasi yang diberikan dianggap menarik dan bermanfaat bagi masyarakat.',
          'Peneliti perlu menjaga kerahasiaan informasi pribadi dan menghormati keputusan informan yang tidak bersedia menjawab pertanyaan tertentu.',
          'Hasil penelitian harus disajikan secara jujur berdasarkan data yang diperoleh tanpa melakukan perubahan untuk memenuhi kepentingan pribadi peneliti.',
        ],
        correctIndices: [1, 0, 1, 1],
        explanation:
          '1 benar karena informan perlu memperoleh penjelasan sebelum menyetujui penelitian. 2 salah karena identitas harus dilindungi sesuai persetujuan. 3 benar karena hak dan privasi informan wajib dihormati. 4 benar karena hasil harus disajikan secara jujur dan objektif.',
      },
      // --- Uraian 1-3 dikonversi ke Pilihan Ganda Analitis 5 Opsi (1+ paragraf per opsi) ---
      {
        id: 'x1-pg-38',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Kelahiran, Perkembangan & Karakteristik Sosiologi (Analitis)',
        stimulus:
          'Perkembangan teknologi dan industri telah membawa perubahan besar terhadap kehidupan masyarakat modern. Masyarakat yang sebelumnya banyak melakukan interaksi secara langsung kini semakin sering berkomunikasi melalui media digital. Perubahan tersebut memengaruhi pola hubungan keluarga, pertemanan, pendidikan, serta kegiatan ekonomi masyarakat. Kondisi ini menimbulkan berbagai fenomena sosial baru yang membutuhkan kajian menggunakan ilmu sosiologi.',
        prompt:
          'Berdasarkan stimulus tersebut, analisislah secara sistematis mengapa perubahan masyarakat dapat mendorong perkembangan ilmu sosiologi, bagaimana empat karakteristik utama sosiologi bekerja, dan contoh penerapannya dalam mengkaji perubahan interaksi masyarakat akibat perkembangan teknologi digital!',
        options: [
          'Sosiologi lahir untuk membatasi laju modernisasi dan melarang penggunaan teknologi digital agar masyarakat tetap mempertahankan pola komunikasi tatap muka tradisional. Dalam praktiknya, sosiologi mengedepankan sifat spekulatif dengan meramalkan perilaku pengguna media sosial berdasarkan opini pribadi peneliti, sifat normatif yang menetapkan sanksi moral bagi keluarga yang jarang bercengkerama, sifat dogmatis yang menolak penelitian terdahulu agar teori tetap murni, serta sifat etis untuk menghakimi bahwa komunikasi digital selalu merusak hubungan pertemanan dan pendidikan.',
          'Perubahan masyarakat secara besar-besaran—seperti Revolusi Industri dan Revolusi Prancis—mendorong kebutuhan memahami keteraturan serta persoalan sosial baru secara ilmiah, sehingga sosiologi berkembang untuk menjelaskan perubahan hubungan manusia modern akibat teknologi digital. Kajian ini dijalankan melalui empat karakteristik utama: empiris dengan mengamati langsung kebiasaan warga berkomunikasi di media sosial, teoretis dengan menyusun hubungan logis antara intensitas media digital dan perubahan pola interaksi keluarga atau pertemanan, kumulatif dengan mengembangkan temuan berdasarkan riset interaksi sosial terdahulu, serta nonetis dengan meneliti fenomena tersebut secara objektif tanpa memberikan cap moral baik atau buruk kepada para penggunanya.',
          'Sosiologi berkembang semata-mata karena teknologi informasi telah menghapus seluruh bentuk interaksi sosial langsung sehingga individu kini hidup terisolasi tanpa norma masyarakat. Dalam mengkaji perubahan komunikasi digital, peneliti cukup mengandalkan karakteristik teoretis berupa asumsi pribadi tanpa mengumpulkan fakta lapangan, menggantikan karakteristik empiris dengan wawancara fiktif, menghindari pendekatan kumulatif karena riset sebelum era internet dianggap kedaluwarsa, serta menerapkan penilaian subjektif guna memisahkan kelompok masyarakat yang setuju dan menolak digitalisasi.',
          'Perkembangan ilmu sosiologi hanya berfokus pada peristiwa politik Eropa abad ke-19 dan tidak relevan menjelaskan interaksi ekonomi maupun pendidikan di era media digital modern. Apabila tetap diterapkan, karakteristik empiris hanya memeriksa perangkat keras gawai secara teknis, karakteristik teoretis menghitung keuntungan perusahaan teknologi tanpa meninjau relasi sosial, karakteristik kumulatif meniru seluruh kesimpulan peneliti lama tanpa verifikasi data baru, dan karakteristik nonetis mewajibkan peneliti merahasiakan seluruh temuan negatif agar citra teknologi tetap positif.',
          'Sosiologi muncul sebagai cabang psikologi individu yang bertugas membimbing masyarakat agar terbiasa menggunakan aplikasi digital dalam kegiatan ekonomi sehari-hari. Untuk menganalisis perubahan pola hubungan keluarga dan pertemanan, peneliti memprioritaskan sifat empiris dengan menyebarkan pedoman moral penggunaan gawai, memakai sifat teoretis untuk memprediksi tren teknologi masa depan tanpa data historis, menjalankan sifat kumulatif dengan mengabaikan perbedaan konteks budaya lokal, dan memosisikan sifat nonetis sebagai kewajiban menyetujui seluruh perilaku pengguna media sosial.',
        ],
        correctIndices: [1],
        explanation:
          'Sosiologi lahir karena perubahan besar dalam masyarakat (Revolusi Industri & Revolusi Prancis) membutuhkan penjelasan ilmiah. Empat karakteristik utamanya—empiris (fakta pengamatan media sosial), teoretis (hubungan logis intensitas gawai dan pola interaksi), kumulatif (membangun di atas riset sebelumnya), dan nonetis (objektif tanpa menghakimi moral)—bekerja terpadu dalam mengkaji masyarakat digital.',
      },
      {
        id: 'x1-pg-39',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Mengkaji Masyarakat (Analitis)',
        stimulus:
          'Sebuah desa mengalami peningkatan angka pengangguran setelah beberapa perusahaan mengurangi jumlah tenaga kerja. Kondisi tersebut menyebabkan perubahan ekonomi keluarga dan meningkatkan kesulitan masyarakat dalam memenuhi kebutuhan sehari-hari. Pemerintah desa berencana menyelenggarakan pelatihan keterampilan dan program pemberdayaan ekonomi. Sebelum program dilaksanakan, pemerintah melakukan kajian mengenai kondisi sosial, kebutuhan, serta potensi masyarakat setempat.',
        prompt:
          'Analisislah bagaimana ilmu sosiologi dapat membantu pemerintah desa menangani permasalahan pengangguran tersebut melalui integrasi empat fungsi sosiologi: perencanaan sosial, pembangunan sosial, pemecahan masalah sosial, dan penelitian sosial!',
        options: [
          'Pemerintah desa cukup menggunakan fungsi pemecahan masalah sosial dengan langsung menjatuhkan sanksi administratif kepada warga pengangguran agar segera mencari pekerjaan baru tanpa menunggu kajian lapangan. Fungsi perencanaan sosial kemudian hanya dipakai untuk menghitung besarnya anggaran bantuan tunai sementara secara sepihak, fungsi pembangunan sosial diarahkan pada pembangunan gedung kantor desa tanpa memperhatikan potensi warga terdampak, dan fungsi penelitian sosial dianggap selesai setelah data penduduk dicatat sebagai arsip tahunan.',
          'Dalam menangani pengangguran, fungsi penelitian sosial dan perencanaan sosial sebaiknya dilewati apabila pemerintah desa sudah mengetahui bahwa akar masalahnya berasal dari penutupan perusahaan. Pemerintah dapat langsung menerapkan fungsi pembangunan sosial dengan menyamakan jenis pelatihan keterampilan bagi seluruh warga tanpa memetakan potensi lokal maupun latar belakang pendidikan keluarga, sementara fungsi pemecahan masalah sosial dilaksanakan oleh perusahaan saja tanpa keterlibatan pemerintah desa atau kelompok masyarakat.',
          'Ilmu sosiologi membantu pemerintah desa secara menyeluruh melalui empat fungsi yang saling melengkapi: pada fungsi penelitian sosial, peneliti mengumpulkan dan menganalisis data awal mengenai pengangguran sekaligus mengevaluasi efektivitas program setelah berjalan; pada fungsi perencanaan sosial, data jumlah pengangguran, tingkat pendidikan, dan keterampilan warga dipakai untuk merancang sasaran program yang akurat; pada fungsi pembangunan sosial, pemahaman terhadap karakter dan potensi masyarakat memastikan pelatihan serta pemberdayaan ekonomi berjalan partisipatif; dan pada fungsi pemecahan masalah sosial, akar penyebab pengangguran dipetakan untuk merumuskan solusi kerja yang sesuai kondisi riil keluarga.',
          'Keempat fungsi sosiologi berfokus pada pengukuran angka kerugian finansial perusahaan setelah melakukan pengurangan tenaga kerja tanpa menelaah dampak ekonomi yang dialami keluarga di desa. Fungsi perencanaan sosial disusun berdasarkan keinginan perangkat desa semata, fungsi pembangunan sosial mengutamakan investor luar desa dibanding peningkatan kemampuan warga lokal, fungsi pemecahan masalah sosial membatasi warga agar tidak berpindah kerja ke sektor lain, dan fungsi penelitian sosial hanya menggunakan dokumen lama tanpa mewawancarai warga terdampak.',
          'Penerapan empat fungsi sosiologi dilakukan secara terpisah dengan memprioritaskan fungsi pembangunan sosial berupa pemberian modal tunai langsung tanpa pelatihan keterampilan. Setelah dana disalurkan, fungsi penelitian sosial hanya bertugas mewawancarai warga yang berhasil membuka usaha saja, fungsi perencanaan sosial menentukan jadwal seremonial desa tanpa melihat kebutuhan tenaga kerja, dan fungsi pemecahan masalah sosial menolak memetakan hambatan pendidikan keluarga karena dianggap bukan bagian dari kajian sosial.',
        ],
        correctIndices: [2],
        explanation:
          'Penanganan masalah pengangguran desa memerlukan sinergi empat fungsi sosiologi: penelitian sosial (pengumpulan data & evaluasi program), perencanaan sosial (pemetaan data penduduk & keterampilan untuk merancang program tepat sasaran), pembangunan sosial (pemberdayaan sesuai potensi lokal), dan pemecahan masalah sosial (diagnosis akar penyebab & solusi berkelanjutan).',
      },
      {
        id: 'x1-pg-40',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Bab 2 – Rancangan, Sumber & Etika Penelitian Sosial (Analitis)',
        stimulus:
          'Seorang siswa melakukan penelitian mengenai pengaruh penggunaan media sosial terhadap interaksi sosial teman sebaya di sekolah. Ia menyebarkan angket kepada 100 siswa untuk mengetahui durasi penggunaan media sosial dan frekuensi interaksi langsung. Setelah itu, ia mewawancarai beberapa siswa untuk mengetahui pengalaman mereka dalam berkomunikasi dengan teman. Peneliti juga menggunakan buku dan artikel penelitian terdahulu serta menjaga kerahasiaan identitas seluruh responden.',
        prompt:
          'Berdasarkan stimulus tersebut, rancangan analisis yang paling komprehensif dan tepat untuk menjelaskan metode penelitian, klasifikasi sumber data, fungsi pengumpulan data, serta prinsip etika penelitian sosial yang wajib diterapkan adalah ...',
        options: [
          'Siswa tersebut menerapkan metode kuantitatif murni karena jumlah responden angket jauh lebih banyak daripada jumlah informan wawancara sehingga hasil wawancara hanya berfungsi sebagai pelengkap informal yang tidak dianalisis. Jawaban angket dan buku referensi dikelompokkan sebagai sumber primer karena dibaca langsung oleh peneliti, sedangkan hasil wawancara menjadi sumber sekunder; pengumpulan data bertujuan membuktikan bahwa media sosial merusak pertemanan, dan etika penelitian cukup dipenuhi dengan meminta izin kepala sekolah tanpa menjelaskan tujuan kepada responden.',
          'Siswa tersebut menjalankan metode kualitatif karena fokus akhirnya menelaah pengalaman komunikasi siswa di sekolah. Dalam klasifikasi sumbernya, artikel ilmiah terdahulu dijadikan sumber primer karena telah teruji akademis, sementara angket 100 siswa dan wawancara dianggap sumber sekunder karena berasal dari kalangan pelajar; pengumpulan data ditujukan untuk menyamakan jawaban responden agar seragam, dan penerapan etika membolehkan pencantuman nama asli siswa berprestasi tanpa persetujuan terlebih dahulu.',
          'Penelitian ini menerapkan metode gabungan (Mixed Methods) karena mengintegrasikan data kuantitatif dari angket 100 siswa mengenai durasi media sosial dan frekuensi interaksi tatap muka dengan data kualitatif dari wawancara pengalaman komunikasi teman sebaya. Hasil angket serta wawancara langsung merupakan sumber primer dari responden, sedangkan buku dan artikel terdahulu menjadi sumber sekunder sebagai rujukan teori; pengumpulan data berfungsi memetakan pola durasi dan dinamika interaksi siswa secara utuh, sementara etika penelitian diwujudkan lewat penjelasan tujuan, persetujuan sukarela (informed consent), penyamaran identitas responden, penghormatan hak menolak pertanyaan, dan kejujuran pelaporan data.',
          'Rancangan siswa tersebut dikategorikan sebagai penelitian eksperimental karena memberikan perlakuan berupa pembatasan waktu akses media sosial bagi 100 responden sebelum diwawancarai. Kedua jenis data dipisahkan dalam dua laporan berbeda tanpa diintegrasikan, buku rujukan dianggap data primer lapangan, wawancara digunakan sekadar mengganti data angket yang kurang sesuai dugaan awal, dan peneliti berhak menyebarluaskan rekaman wawancara ke forum kelas demi keterbukaan informasi sekolah.',
          'Siswa tersebut menggunakan metode gabungan dengan mewajibkan seluruh 100 pengisi angket mengikuti wawancara terstruktur yang memuat pertanyaan pribadi keluarga. Data sekunder berasal dari jawaban angket karena berbentuk angka ringkas, sedangkan data primer hanya berasal dari artikel penelitian sebelumnya; pengumpulan data ditujukan untuk menghukum siswa yang terlalu lama memakai gawai, dan prinsip etika penelitian hanya berlaku pada saat wawancara lisan serta tidak mengikat pada kerahasiaan identitas angket.',
        ],
        correctIndices: [2],
        explanation:
          'Rancangan ini menggabungkan angket kuantitatif dan wawancara kualitatif (Mixed Methods), memakai hasil angket dan wawancara sebagai sumber primer, buku/artikel terdahulu sebagai sumber sekunder, bertujuan mengungkap hubungan durasi media sosial dengan interaksi teman sebaya, dan menegakkan etika informed consent, kerahasiaan identitas, hak menolak, serta objektivitas data.',
      },
    ],
  },

  // ========================== PAKET 2 ==========================
  {
    id: 'pkg-x-2',
    code: 'PKT-X-2',
    title: 'PSAS IPS Sosiologi Kelas X — Paket 2',
    targetGrade: 'X',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 40,
    questions: [
      {
        id: 'x2-pg-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kelahiran dan Perkembangan Sosiologi',
        stimulus:
          'Pada masa perubahan besar di Eropa, kegiatan produksi mulai menggunakan mesin sehingga pekerjaan masyarakat mengalami pergeseran secara cepat. Banyak penduduk meninggalkan desa untuk mencari pekerjaan di pusat industri perkotaan. Pertumbuhan kota kemudian diikuti persoalan kemiskinan, kepadatan permukiman, dan perubahan hubungan antarkelompok. Para pemikir membutuhkan cara ilmiah untuk memahami keteraturan serta persoalan baru yang muncul dalam masyarakat tersebut.',
        prompt:
          'Perubahan sosial yang meluas pada masa Revolusi Industri dan Revolusi Prancis menjadi latar penting kelahiran sosiologi karena para pemikir membutuhkan ilmu yang mampu ....',
        options: [
          'Menjelaskan perubahan hubungan masyarakat secara ilmiah melalui pengamatan, konsep, dan penalaran yang dapat dipertanggungjawabkan berdasarkan kenyataan sosial.',
          'Menentukan kebiasaan masyarakat yang harus dipertahankan agar seluruh perubahan ekonomi dan politik dapat dihentikan sebelum menimbulkan persoalan baru.',
          'Menggantikan seluruh ilmu pengetahuan lain dengan aturan sosial yang mengharuskan setiap penduduk mengikuti pola kehidupan yang seragam.',
          'Mengutamakan pendapat pemimpin masyarakat sebagai satu-satunya dasar untuk menentukan penyebab perubahan tanpa memeriksa keadaan sosial sebenarnya.',
          'Menghindari pembahasan konflik dan ketimpangan karena kedua gejala tersebut dianggap tidak berkaitan dengan perkembangan kehidupan masyarakat modern.',
        ],
        correctIndices: [0],
        explanation:
          'Sosiologi berkembang untuk memahami perubahan dan persoalan masyarakat secara ilmiah. Revolusi Industri dan Revolusi Prancis menjadi konteks penting lahirnya kajian tersebut. (Sumber rujukan: Bab 1 – Kelahiran dan Perkembangan Sosiologi).',
      },
      {
        id: 'x2-pg-2',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kelahiran dan Perkembangan Sosiologi',
        stimulus:
          'Dalam sebuah diskusi kelas, siswa membahas seorang tokoh yang memandang masyarakat dapat dipelajari melalui tahapan perkembangan pemikiran manusia. Tokoh tersebut menekankan penggunaan pengamatan dan penalaran ilmiah untuk memperoleh pengetahuan yang dapat diuji. Ia juga memperkenalkan nama khusus bagi ilmu yang mempelajari masyarakat. Pemikirannya kemudian menjadi salah satu landasan awal perkembangan sosiologi sebagai disiplin ilmu.',
        prompt:
          'Tokoh yang sesuai dengan gambaran tersebut adalah seorang pemikir yang dikenal karena memperkenalkan istilah sosiologi dan mengembangkan positivisme, yaitu ....',
        options: [
          'Émile Durkheim, yang menekankan fakta sosial sebagai kekuatan di luar individu dan mengkaji solidaritas dalam kehidupan kelompok masyarakat.',
          'Auguste Comte, yang memperkenalkan istilah sosiologi serta menekankan pendekatan positivisme untuk mempelajari masyarakat berdasarkan pengamatan ilmiah.',
          'Karl Marx, yang menjelaskan perubahan masyarakat melalui pertentangan kelas dan hubungan kepemilikan alat produksi dalam sistem ekonomi.',
          'Max Weber, yang mengembangkan pemahaman tindakan sosial dengan menafsirkan makna subjektif yang diberikan individu terhadap tindakannya.',
          'Herbert Spencer, yang menggunakan perbandingan organisme untuk menjelaskan perkembangan bagian-bagian masyarakat dan hubungan antarlembaga sosial.',
        ],
        correctIndices: [1],
        explanation:
          'Auguste Comte dikenal sebagai Bapak Sosiologi karena memperkenalkan istilah sosiologi dan mengembangkan pendekatan positivisme. (Sumber rujukan: Bab 1 – Kelahiran dan Perkembangan Sosiologi).',
      },
      {
        id: 'x2-pg-3',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Peneliti mengamati kebiasaan warga menggunakan ruang terbuka di lingkungan permukiman. Ia mencatat waktu kunjungan, jenis kegiatan, dan pola interaksi yang muncul selama beberapa hari. Catatan tersebut dibandingkan dengan hasil wawancara agar penjelasan tidak hanya didasarkan pada kesan pribadi. Peneliti kemudian menyusun kesimpulan berdasarkan informasi yang dapat diperiksa kembali oleh orang lain.',
        prompt:
          'Karakteristik sosiologi yang paling jelas ditunjukkan oleh penggunaan catatan pengamatan dan informasi lapangan sebagai dasar menyusun kesimpulan adalah sifat ....',
        options: [
          'Teoretis, karena peneliti menyusun konsep abstrak tanpa perlu menghubungkan penjelasan dengan bukti yang diperoleh dari lingkungan masyarakat.',
          'Nonetis, karena peneliti menghindari penilaian moral dan tidak perlu mengumpulkan fakta mengenai perilaku warga yang sedang diamati.',
          'Kumulatif, karena peneliti mengembangkan teori sebelumnya tanpa melakukan pemeriksaan langsung terhadap fenomena sosial yang sedang diteliti.',
          'Empiris, karena peneliti mendasarkan penjelasan pada kenyataan sosial yang diperoleh melalui pengamatan dan pengumpulan informasi lapangan.',
          'Normatif, karena peneliti menetapkan perilaku yang wajib dilakukan seluruh warga berdasarkan aturan yang dianggap paling baik.',
        ],
        correctIndices: [3],
        explanation:
          'Empiris berarti pengetahuan sosiologi didasarkan pada fakta atau kenyataan yang dapat diamati, bukan dugaan tanpa bukti. (Sumber rujukan: Bab 1 – Karakteristik Ilmu Sosiologi).',
      },
      {
        id: 'x2-pg-4',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Sebuah penelitian menemukan bahwa kebiasaan belajar kelompok berkaitan dengan meningkatnya komunikasi antarsiswa. Peneliti tidak berhenti pada pencatatan kejadian, tetapi menyusun penjelasan mengenai hubungan kerja sama, komunikasi, dan dukungan teman sebaya. Penjelasan tersebut disusun secara logis sehingga dapat membantu memahami pola yang ditemukan. Hasil kajian kemudian digunakan untuk menerangkan fenomena serupa pada kelompok lain.',
        prompt:
          'Karakteristik sosiologi yang ditunjukkan melalui penyusunan penjelasan logis dari fakta-fakta sosial menjadi hubungan antarkonsep disebut ....',
        options: [
          'Empiris, karena seluruh penjelasan harus berangkat dari data yang diperoleh melalui pengamatan terhadap kenyataan sosial di lapangan.',
          'Nonetis, karena peneliti berusaha menghindari penilaian baik dan buruk terhadap siswa yang mengikuti kegiatan belajar kelompok.',
          'Teoretis, karena sosiologi menyusun abstraksi dan hubungan logis antarfakta untuk menjelaskan pola fenomena sosial secara sistematis.',
          'Kumulatif, karena setiap hasil penelitian harus menghapus semua teori sebelumnya tanpa menilai kesesuaian teori tersebut.',
          'Subjektif, karena penjelasan ilmiah sebaiknya mengikuti pendapat pribadi peneliti meskipun tidak sesuai dengan fakta lapangan.',
        ],
        correctIndices: [2],
        explanation:
          'Teoretis berarti sosiologi menyusun abstraksi dan hubungan logis antarfakta untuk menjelaskan gejala sosial. (Sumber rujukan: Bab 1 – Karakteristik Ilmu Sosiologi).',
      },
      {
        id: 'x2-pg-5',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Objek Kajian Sosiologi',
        stimulus:
          'Di sebuah pasar tradisional, pedagang, pembeli, pengelola pasar, dan petugas kebersihan saling berhubungan dalam kegiatan sehari-hari. Mereka memiliki kepentingan berbeda, tetapi tetap membutuhkan aturan dan kerja sama agar aktivitas pasar berjalan. Ketika terjadi perselisihan mengenai tempat berjualan, berbagai pihak melakukan negosiasi untuk mencapai kesepakatan. Peristiwa tersebut memperlihatkan hubungan sosial yang dapat menjadi bahan kajian sosiologi.',
        prompt:
          'Bagian utama dari peristiwa tersebut yang menjadi objek kajian sosiologi adalah ....',
        options: [
          'Bentuk bangunan pasar, ukuran kios, kondisi jalan, dan letak geografis yang memengaruhi kenyamanan fisik para pedagang serta pembeli.',
          'Perubahan suhu, curah hujan, dan kelembapan udara yang memengaruhi kondisi bahan dagangan selama kegiatan perdagangan berlangsung setiap hari.',
          'Perbedaan kondisi biologis pedagang dan pembeli yang menentukan kemampuan tubuh mereka dalam melakukan kegiatan ekonomi di pasar tradisional.',
          'Jumlah barang yang tersedia dan harga setiap komoditas tanpa memperhatikan hubungan sosial yang berlangsung antara para pelaku pasar.',
          'Interaksi, kerja sama, persaingan, dan penyelesaian konflik antara individu maupun kelompok dalam kehidupan sosial di lingkungan pasar.',
        ],
        correctIndices: [4],
        explanation:
          'Sosiologi mengkaji masyarakat serta hubungan sosial, termasuk interaksi, kerja sama, persaingan, dan konflik. (Sumber rujukan: Bab 1 – Objek Kajian Sosiologi).',
      },
      {
        id: 'x2-pg-6',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Cabang-Cabang Ilmu Sosiologi',
        stimulus:
          'Sekolah mengembangkan program untuk mengurangi keterlambatan siswa. Sebelum menetapkan kebijakan, tim sekolah mengumpulkan informasi mengenai jarak rumah, moda transportasi, jadwal keluarga, dan kebiasaan siswa. Data tersebut dibahas bersama perwakilan siswa dan orang tua. Hasil kajian dipakai untuk menyusun pilihan program yang sesuai dengan kondisi nyata peserta didik.',
        prompt:
          'Cabang kajian sosiologi yang paling dekat apabila penelitian kemudian diarahkan pada hubungan antara aturan sekolah, perilaku siswa, dan lingkungan pendidikan adalah ....',
        options: [
          'Sosiologi pendidikan, karena kajiannya menelaah hubungan sosial, lembaga pendidikan, proses belajar, serta perilaku warga sekolah.',
          'Sosiologi agama, karena kajiannya berpusat pada keyakinan, praktik ibadah, dan hubungan antarkelompok keagamaan dalam masyarakat.',
          'Sosiologi industri, karena kajiannya menelaah pembagian kerja, hubungan tenaga kerja, dan organisasi produksi pada lingkungan perusahaan.',
          'Sosiologi keluarga, karena kajiannya secara khusus membahas hubungan kekerabatan, pengasuhan anak, dan pembagian peran dalam rumah tangga.',
          'Sosiologi hukum, karena kajiannya terutama membahas pembentukan peraturan, lembaga peradilan, serta pelaksanaan sanksi dalam kehidupan masyarakat.',
        ],
        correctIndices: [0],
        explanation:
          'Sosiologi pendidikan mengkaji hubungan sosial dalam lembaga pendidikan, proses belajar, dan perilaku warga sekolah. (Sumber rujukan: Bab 1 – Cabang-Cabang Ilmu Sosiologi).',
      },
      {
        id: 'x2-pg-7',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Perencanaan Sosial',
        stimulus:
          'Pemerintah kelurahan ingin membangun taman bermain dan ruang pertemuan warga. Sebelum menentukan lokasi dan bentuk fasilitas, petugas mengadakan survei kebutuhan penduduk dari beberapa kelompok usia. Mereka juga memetakan akses, kebiasaan penggunaan ruang publik, serta aspirasi warga. Hasil kajian dipakai untuk memilih program yang paling sesuai dengan kebutuhan lingkungan.',
        prompt:
          'Fungsi sosiologi yang terutama tampak ketika data kebutuhan masyarakat digunakan untuk menyusun keputusan dan program sebelum pembangunan dilaksanakan adalah ....',
        options: [
          'Penelitian sosial, karena seluruh kegiatan hanya bertujuan menghasilkan laporan ilmiah dan tidak berkaitan dengan proses penyusunan kebijakan.',
          'Pembangunan sosial, karena fasilitas harus segera dibangun tanpa mempertimbangkan data mengenai kebutuhan dan kebiasaan penduduk setempat.',
          'Perencanaan sosial, karena informasi tentang kondisi masyarakat digunakan untuk menentukan tujuan, prioritas, dan rancangan program.',
          'Pengendalian sosial, karena pemerintah membatasi penggunaan ruang publik melalui aturan yang dibuat tanpa melibatkan aspirasi warga.',
          'Pemecahan masalah sosial, karena pemerintah harus memberikan sanksi kepada kelompok warga yang memiliki kebutuhan fasilitas berbeda.',
        ],
        correctIndices: [2],
        explanation:
          'Perencanaan sosial menggunakan informasi mengenai kondisi dan kebutuhan masyarakat sebagai dasar menyusun program serta kebijakan. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Perencanaan Sosial).',
      },
      {
        id: 'x2-pg-8',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Pembangunan Sosial',
        stimulus:
          'Sebuah kabupaten melaksanakan program pemberdayaan bagi kelompok usaha kecil. Pemerintah mengadakan pelatihan pemasaran, pencatatan keuangan, dan pengembangan produk sesuai potensi wilayah. Sebelum kegiatan dimulai, petugas mempelajari kebiasaan ekonomi serta hubungan kerja sama antarpelaku usaha. Pengetahuan tersebut digunakan agar pelaksanaan program tidak bertentangan dengan kondisi sosial masyarakat.',
        prompt:
          'Fungsi sosiologi yang paling tepat dalam kegiatan tersebut adalah mendukung proses pembangunan sosial melalui cara ....',
        options: [
          'Mengganti semua mata pencaharian tradisional dengan pekerjaan baru tanpa menilai kemampuan, kebutuhan, dan pilihan masyarakat yang bersangkutan.',
          'Menggunakan pemahaman tentang karakteristik dan potensi masyarakat agar program pembangunan dapat dilaksanakan secara sesuai dan bermanfaat.',
          'Mengumpulkan data semata-mata untuk kepentingan arsip tanpa menghubungkannya dengan pelaksanaan program pemberdayaan masyarakat setempat.',
          'Menentukan kelompok yang dianggap paling unggul kemudian memberikan seluruh fasilitas tanpa memperhatikan pemerataan kesempatan dan kebutuhan.',
          'Menghindari partisipasi warga karena pembangunan akan lebih berhasil apabila seluruh keputusan ditetapkan oleh petugas pemerintah saja.',
        ],
        correctIndices: [1],
        explanation:
          'Sosiologi membantu pembangunan sosial dengan memberi pemahaman tentang karakteristik, kebutuhan, dan potensi masyarakat. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Pembangunan Sosial).',
      },
      {
        id: 'x2-pg-9',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Pemecahan Masalah Sosial',
        stimulus:
          'Di sebuah kawasan permukiman, warga mengeluhkan meningkatnya pembuangan sampah ke sungai. Pemerintah tidak langsung memberikan hukuman, tetapi mengidentifikasi kebiasaan membuang sampah, ketersediaan tempat pembuangan, dan layanan pengangkutan. Warga, petugas kebersihan, serta pengurus lingkungan diajak membahas penyebab masalah. Setelah itu, pemerintah menyusun langkah penanganan yang melibatkan berbagai pihak.',
        prompt:
          'Fungsi sosiologi yang paling menonjol dalam kegiatan tersebut adalah membantu pemecahan masalah sosial melalui proses ....',
        options: [
          'Menyalahkan satu kelompok warga sebagai penyebab utama tanpa mengumpulkan informasi mengenai kebiasaan dan fasilitas pengelolaan sampah.',
          'Menghapus seluruh kebiasaan masyarakat tanpa memeriksa alasan perilaku dan keadaan lingkungan yang memengaruhi persoalan sampah.',
          'Mengutamakan pendapat petugas pemerintah dan mengabaikan pengalaman warga yang berhadapan langsung dengan persoalan lingkungan setiap hari.',
          'Mengidentifikasi penyebab masalah, memahami pihak yang terlibat, dan merumuskan langkah penanganan berdasarkan kondisi sosial yang ditemukan.',
          'Menghentikan pengumpulan data karena persoalan sampah dapat diselesaikan hanya melalui pemberian hukuman kepada seluruh warga.',
        ],
        correctIndices: [3],
        explanation:
          'Pemecahan masalah sosial memerlukan identifikasi penyebab, pemahaman kondisi masyarakat, dan penyusunan solusi yang sesuai. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Pemecahan Masalah Sosial).',
      },
      {
        id: 'x2-pg-10',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Penelitian Sosial',
        stimulus:
          'Kelompok siswa meneliti kebiasaan penggunaan kantin sekolah. Mereka menentukan pertanyaan penelitian, memilih responden, menyusun pedoman pengamatan, dan mencatat pola antrean. Data kemudian dikelompokkan untuk mengetahui waktu paling ramai serta alasan siswa memilih tempat makan tertentu. Laporan hasil penelitian disampaikan kepada pengelola sekolah sebagai bahan pertimbangan perbaikan layanan.',
        prompt:
          'Fungsi sosiologi yang paling jelas terlihat melalui kegiatan terencana untuk memperoleh dan menganalisis pengetahuan tentang perilaku warga sekolah adalah ....',
        options: [
          'Fungsi penelitian sosial, karena kegiatan dilakukan secara sistematis untuk mengumpulkan, mengolah, dan menjelaskan informasi tentang fenomena sosial.',
          'Fungsi pembangunan sosial, karena peneliti secara langsung membangun fasilitas kantin baru tanpa melakukan kajian terhadap perilaku pengguna.',
          'Fungsi perencanaan sosial, karena kegiatan hanya menentukan anggaran pembangunan tanpa menggunakan informasi yang diperoleh dari responden.',
          'Fungsi pengendalian sosial, karena penelitian bertujuan memberikan hukuman kepada siswa yang memilih tempat makan berbeda dari kebiasaan umum.',
          'Fungsi pemecahan masalah sosial, karena seluruh penelitian harus menghasilkan sanksi bagi pihak yang dianggap menghambat kegiatan sekolah.',
        ],
        correctIndices: [0],
        explanation:
          'Penelitian sosial merupakan kegiatan sistematis untuk mengumpulkan, mengolah, dan menganalisis informasi mengenai fenomena masyarakat. (Sumber rujukan: Bab 1 – Fungsi Sosiologi dalam Penelitian Sosial).',
      },
      {
        id: 'x2-pg-11',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Kajian Ilmu Sosiologi',
        stimulus:
          'Sebuah organisasi pemuda ingin memahami mengapa sebagian anggota jarang mengikuti kegiatan rutin. Pengurus menduga penyebabnya adalah jadwal yang berbenturan dengan pekerjaan dan kegiatan keluarga. Mereka mengumpulkan data melalui diskusi, catatan kehadiran, serta wawancara dengan anggota yang aktif maupun tidak aktif. Hasilnya digunakan untuk memahami masalah sebelum menyusun perubahan jadwal kegiatan.',
        prompt:
          'Langkah yang paling sesuai dengan cara berpikir sosiologis dalam menghadapi persoalan partisipasi anggota adalah ....',
        options: [
          'Menetapkan bahwa anggota yang jarang hadir tidak memiliki kepedulian, kemudian menghentikan keanggotaan mereka tanpa mencari penjelasan.',
          'Mengubah seluruh jadwal kegiatan berdasarkan keinginan ketua tanpa mengumpulkan keterangan dari anggota yang mempunyai kesibukan berbeda.',
          'Membandingkan kelompok aktif dan tidak aktif, tetapi hanya menggunakan dugaan pengurus sebagai dasar untuk menentukan penyebab rendahnya partisipasi.',
          'Menghindari wawancara karena pengalaman anggota tidak dapat memberikan informasi yang berguna untuk memahami hubungan sosial kelompok.',
          'Mengumpulkan dan menganalisis informasi dari berbagai anggota agar penyebab rendahnya partisipasi dapat dipahami secara lebih objektif.',
        ],
        correctIndices: [4],
        explanation:
          'Pendekatan sosiologis berusaha memahami fenomena melalui informasi dan analisis, bukan langsung memberi label atau menyalahkan individu. (Sumber rujukan: Bab 1 – Kajian Ilmu Sosiologi).',
      },
      {
        id: 'x2-pg-12',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kuantitatif',
        stimulus:
          'Sebuah penelitian ingin mengetahui berapa banyak siswa yang mengikuti kegiatan ekstrakurikuler dan jenis kegiatan yang paling diminati. Peneliti menyebarkan kuesioner tertutup kepada seluruh kelas, lalu menghitung jumlah serta persentase jawaban. Hasilnya disajikan dalam tabel agar pola pilihan siswa dapat dibandingkan. Penelitian tersebut tidak berfokus pada cerita pribadi setiap peserta.',
        prompt:
          'Pendekatan penelitian yang paling sesuai dengan tujuan dan karakteristik data pada kegiatan tersebut adalah ....',
        options: [
          'Kualitatif, karena peneliti harus memahami makna pengalaman setiap siswa melalui percakapan mendalam yang tidak dibatasi pertanyaan.',
          'Kuantitatif, karena data yang dikumpulkan berbentuk angka dan dianalisis melalui penghitungan jumlah serta persentase pilihan responden.',
          'Gabungan, karena semua penelitian yang menggunakan kuesioner wajib dilengkapi wawancara mendalam dan analisis narasi setiap responden.',
          'Historis, karena penelitian hanya menggunakan dokumen lama untuk menggambarkan perkembangan pilihan ekstrakurikuler dari tahun ke tahun.',
          'Etnografis, karena peneliti harus tinggal bersama siswa dan mengikuti seluruh kegiatan keseharian mereka dalam waktu yang panjang.',
        ],
        correctIndices: [1],
        explanation:
          'Metode kuantitatif sesuai untuk data numerik yang dianalisis dengan penghitungan, perbandingan, atau statistik. (Sumber rujukan: Bab 2 – Metode Kuantitatif).',
      },
      {
        id: 'x2-pg-13',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kualitatif',
        stimulus:
          'Peneliti ingin memahami alasan beberapa siswa merasa enggan berbicara ketika diskusi kelompok berlangsung. Ia memilih sejumlah siswa dengan pengalaman berbeda untuk diwawancarai secara mendalam. Pertanyaan wawancara bersifat terbuka sehingga informan dapat menceritakan perasaan, pengalaman, dan pandangannya. Peneliti kemudian mengelompokkan jawaban untuk menemukan tema yang sering muncul.',
        prompt:
          'Metode yang paling tepat digunakan untuk memahami makna dan pengalaman siswa secara mendalam dalam penelitian tersebut adalah ....',
        options: [
          'Kuantitatif, karena peneliti harus mengubah seluruh pengalaman siswa menjadi skor angka sebelum dapat mengetahui alasan mereka.',
          'Kualitatif, karena peneliti mengumpulkan uraian pengalaman dan menganalisis tema untuk memahami makna perilaku sosial.',
          'Gabungan, karena wawancara terbuka tidak dapat berdiri sendiri dan harus selalu disertai eksperimen terhadap seluruh informan.',
          'Survei numerik, karena tujuan penelitian hanya menghitung jumlah siswa yang diam ketika diskusi tanpa memahami pengalaman mereka.',
          'Historis, karena pengalaman siswa saat ini harus dijelaskan hanya melalui arsip sekolah yang dibuat pada masa sebelumnya.',
        ],
        correctIndices: [1],
        explanation:
          'Metode kualitatif digunakan untuk memahami pengalaman, pandangan, dan makna melalui data deskriptif yang dianalisis mendalam. (Sumber rujukan: Bab 2 – Metode Kualitatif).',
      },
      {
        id: 'x2-pg-14',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Gabungan (Mixed Methods)',
        stimulus:
          'Tim peneliti mengukur tingkat kepuasan warga terhadap layanan administrasi kelurahan melalui kuesioner berskala. Setelah memperoleh hasil angka, mereka mewawancarai sejumlah warga untuk mengetahui alasan di balik penilaian yang diberikan. Kedua jenis data dibandingkan agar peneliti dapat memahami tingkat kepuasan sekaligus pengalaman warga. Laporan akhir menyajikan hasil pengukuran dan tema hasil wawancara.',
        prompt:
          'Metode penelitian yang paling sesuai dengan rancangan tersebut adalah metode gabungan karena peneliti ....',
        options: [
          'Hanya menggunakan data angka dan menghindari wawancara agar hasil pengukuran kepuasan dapat dibandingkan secara lebih sederhana.',
          'Hanya mengandalkan pengalaman warga karena angka hasil kuesioner tidak dapat digunakan untuk menjelaskan fenomena sosial.',
          'Menggabungkan data kuantitatif dan kualitatif agar hasil pengukuran dapat dilengkapi penjelasan pengalaman serta alasan responden.',
          'Menggunakan dokumen sejarah sebagai satu-satunya sumber untuk menjelaskan perubahan kualitas layanan administrasi di kelurahan.',
          'Menggunakan percobaan laboratorium untuk menggantikan kuesioner dan wawancara yang dilakukan kepada warga.',
        ],
        correctIndices: [2],
        explanation:
          'Mixed methods mengintegrasikan data kuantitatif dan kualitatif untuk menghasilkan pemahaman yang lebih lengkap. (Sumber rujukan: Bab 2 – Metode Gabungan (Mixed Methods)).',
      },
      {
        id: 'x2-pg-15',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Metode Kuantitatif dan Kualitatif',
        stimulus:
          'Dua peneliti mengkaji kebiasaan membaca siswa. Peneliti pertama mengukur frekuensi membaca melalui angket dan menyajikan hasil dalam persentase. Peneliti kedua mewawancarai siswa untuk memahami alasan mereka memilih bacaan tertentu. Keduanya membahas fenomena yang sama, tetapi pertanyaan dan jenis data yang dikumpulkan berbeda. Perbedaan pendekatan tersebut perlu dipahami agar kesimpulan tidak keliru.',
        prompt:
          'Perbedaan utama kedua pendekatan penelitian tersebut adalah ....',
        options: [
          'Peneliti pertama memahami pengalaman melalui cerita, sedangkan peneliti kedua menghitung frekuensi membaca berdasarkan angka statistik.',
          'Peneliti pertama menggunakan dokumen sejarah, sedangkan peneliti kedua memberikan perlakuan eksperimen untuk mengubah kebiasaan membaca siswa.',
          'Peneliti pertama menggunakan data kualitatif, sedangkan peneliti kedua mengumpulkan data numerik dari seluruh responden penelitian.',
          'Peneliti pertama menggunakan data numerik untuk mengukur pola, sedangkan peneliti kedua menggunakan uraian untuk memahami alasan dan pengalaman.',
          'Peneliti pertama dan kedua menggunakan metode yang sama karena seluruh penelitian sosial selalu bertujuan mengumpulkan informasi dari masyarakat.',
        ],
        correctIndices: [3],
        explanation:
          'Kuantitatif menekankan pengukuran numerik, sedangkan kualitatif menekankan pemahaman pengalaman dan makna secara mendalam. (Sumber rujukan: Bab 2 – Metode Kuantitatif dan Kualitatif).',
      },
      {
        id: 'x2-pg-16',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Seorang peneliti mempelajari perubahan jumlah penduduk di suatu wilayah. Ia mengakses laporan statistik yang telah diterbitkan pemerintah daerah dan melakukan wawancara langsung dengan beberapa ketua lingkungan. Peneliti juga mengamati kondisi permukiman untuk memahami perubahan yang terjadi. Setiap informasi dicatat berdasarkan asalnya agar dapat dibedakan ketika laporan disusun.',
        prompt:
          'Pengelompokan sumber yang paling tepat berdasarkan informasi tersebut adalah ....',
        options: [
          'Laporan statistik pemerintah dapat menjadi sumber sekunder, sedangkan wawancara dan pengamatan langsung dapat menjadi sumber primer penelitian.',
          'Semua informasi termasuk sumber primer karena peneliti mengakses dokumen, berbicara dengan informan, dan mengunjungi lokasi secara langsung.',
          'Laporan statistik termasuk sumber tersier, sedangkan wawancara dan pengamatan langsung termasuk sumber sekunder dalam penelitian sosial.',
          'Wawancara langsung termasuk sumber sekunder karena informasi berasal dari orang lain, sedangkan laporan pemerintah selalu menjadi sumber primer.',
          'Seluruh sumber harus dikategorikan sebagai sumber sekunder karena informasi baru dapat digunakan setelah peneliti menuliskannya dalam laporan.',
        ],
        correctIndices: [0],
        explanation:
          'Wawancara dan pengamatan langsung merupakan sumber primer; laporan yang telah diterbitkan sebelumnya dapat menjadi sumber sekunder. (Sumber rujukan: Bab 2 – Sumber Penelitian Sosial).',
      },
      {
        id: 'x2-pg-17',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Seorang siswa menggunakan buku, artikel ilmiah, dan laporan penelitian terdahulu untuk membangun landasan kajian mengenai perubahan pola komunikasi keluarga. Ia memeriksa nama penulis, tahun penerbitan, lembaga penerbit, serta kesesuaian isi dengan topik. Ia tidak langsung mengambil seluruh informasi dari internet tanpa memeriksa asal dan kredibilitasnya. Langkah tersebut dilakukan agar referensi yang digunakan dapat dipertanggungjawabkan.',
        prompt:
          'Pertimbangan yang paling tepat ketika memilih sumber penelitian sosial adalah ....',
        options: [
          'Memilih sumber yang paling mudah ditemukan tanpa memeriksa penulis, waktu penerbitan, atau kesesuaian isi dengan masalah penelitian.',
          'Mengutamakan sumber yang mendukung dugaan awal peneliti dan mengabaikan informasi berbeda agar kesimpulan menjadi lebih sederhana.',
          'Memilih sumber berdasarkan popularitas judul saja karena sumber yang sering dibagikan pasti memiliki ketepatan informasi yang tinggi.',
          'Memakai seluruh informasi yang tersedia tanpa mencatat asalnya karena pencantuman sumber tidak berkaitan dengan tanggung jawab penelitian.',
          'Memeriksa kredibilitas, relevansi, asal informasi, dan waktu penerbitan agar sumber benar-benar mendukung kebutuhan penelitian.',
        ],
        correctIndices: [4],
        explanation:
          'Sumber penelitian perlu diperiksa kredibilitas, relevansi, asal, dan kemutakhirannya sesuai kebutuhan kajian. (Sumber rujukan: Bab 2 – Sumber Penelitian Sosial).',
      },
      {
        id: 'x2-pg-18',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Penelitian mengenai pengalaman siswa pindahan memerlukan informasi dari siswa yang pernah mengalami perpindahan sekolah. Peneliti menghubungi calon informan dan menjelaskan tujuan, proses wawancara, serta cara penggunaan informasi. Informan diberi kesempatan bertanya sebelum menyatakan bersedia. Peneliti tidak memaksa siswa yang menolak untuk ikut serta dalam penelitian.',
        prompt:
          'Prinsip etika yang paling jelas diterapkan melalui penjelasan sebelum informan menyatakan kesediaannya adalah ....',
        options: [
          'Kerahasiaan, karena semua identitas informan harus disamarkan sebelum peneliti menjelaskan tujuan dan prosedur penelitian.',
          'Objektivitas, karena peneliti harus menjamin bahwa semua informan memberikan jawaban yang sama selama kegiatan wawancara.',
          'Informed consent, karena persetujuan diberikan secara sadar setelah informan memperoleh penjelasan yang memadai mengenai penelitian.',
          'Manipulasi data, karena peneliti dapat mengubah tujuan penelitian apabila calon informan terlihat ragu untuk berpartisipasi.',
          'Generalisasi, karena persetujuan informan diperlukan agar hasil wawancara dapat dianggap mewakili seluruh siswa di sekolah.',
        ],
        correctIndices: [2],
        explanation:
          'Informed consent adalah persetujuan sukarela yang diberikan setelah informan menerima penjelasan tentang tujuan dan prosedur penelitian. (Sumber rujukan: Bab 2 – Etika Penelitian Sosial).',
      },
      {
        id: 'x2-pg-19',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Seorang peneliti melakukan wawancara tentang kondisi ekonomi keluarga. Beberapa responden menyampaikan informasi pendapatan yang dianggap pribadi dan tidak ingin diketahui tetangga. Peneliti menyimpan catatan wawancara secara aman serta menggunakan kode responden pada laporan. Ia juga tidak menyebarkan rekaman kepada pihak lain tanpa dasar persetujuan yang jelas.',
        prompt:
          'Prinsip etika yang terutama diterapkan peneliti melalui tindakan tersebut adalah ....',
        options: [
          'Validitas, karena peneliti memastikan seluruh jawaban responden mempunyai nilai angka yang sama sebelum disimpan.',
          'Kerja sama, karena peneliti membagikan seluruh data pribadi kepada warga agar mereka dapat membantu memeriksa hasil penelitian.',
          'Kumulatif, karena peneliti menggunakan catatan responden untuk mengembangkan teori yang sudah dibahas oleh peneliti sebelumnya.',
          'Kerahasiaan, karena peneliti melindungi identitas dan informasi pribadi responden dari penyebaran yang tidak berwenang.',
          'Generalisasi, karena peneliti mengubah identitas responden agar seluruh informasi dapat mewakili karakteristik masyarakat secara menyeluruh.',
        ],
        correctIndices: [3],
        explanation:
          'Kerahasiaan mengharuskan peneliti melindungi identitas serta informasi pribadi informan sesuai persetujuan dan kebutuhan penelitian. (Sumber rujukan: Bab 2 – Etika Penelitian Sosial).',
      },
      {
        id: 'x2-pg-20',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Peneliti menduga bahwa penggunaan telepon genggam berkaitan dengan berkurangnya komunikasi langsung di lingkungan keluarga. Namun, hasil wawancara menunjukkan bahwa sebagian keluarga justru menggunakan teknologi untuk menjaga komunikasi ketika anggota keluarga tinggal berjauhan. Peneliti tetap memasukkan temuan yang berbeda tersebut ke dalam analisis. Ia tidak mengubah data hanya agar sesuai dengan dugaan awal.',
        prompt:
          'Sikap peneliti yang tetap menyampaikan temuan berbeda dari dugaan awal mencerminkan prinsip ....',
        options: [
          'Kerahasiaan, karena peneliti menyembunyikan temuan yang berbeda agar informan tidak mengetahui hasil penelitian yang sebenarnya.',
          'Objektivitas, karena peneliti menyajikan data berdasarkan bukti dan tidak memaksakan kesimpulan sesuai harapan pribadi.',
          'Informed consent, karena peneliti meminta persetujuan keluarga sebelum mencatat seluruh hasil wawancara yang telah dilakukan.',
          'Manipulasi, karena peneliti mengubah hasil wawancara agar sesuai dengan teori yang dipilih sebelum penelitian dimulai.',
          'Selektivitas, karena peneliti hanya mempertahankan informasi yang mendukung hipotesis dan menghapus keterangan yang berbeda.',
        ],
        correctIndices: [1],
        explanation:
          'Objektivitas berarti menyajikan hasil berdasarkan bukti, termasuk ketika temuan tidak sesuai dugaan awal peneliti. (Sumber rujukan: Bab 2 – Etika Penelitian Sosial).',
      },
      {
        id: 'x2-pg-21',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Metode Gabungan (Mixed Methods)',
        stimulus:
          'Sebuah sekolah ingin mengetahui penyebab rendahnya kehadiran siswa dalam kegiatan literasi. Peneliti mengumpulkan catatan kehadiran, menyebarkan kuesioner, dan mewawancarai beberapa siswa serta guru. Data digunakan untuk mengetahui pola kehadiran sekaligus alasan siswa mengikuti atau tidak mengikuti kegiatan. Hasil penelitian disampaikan kepada sekolah sebagai dasar perbaikan program literasi.',
        prompt:
          'Rancangan yang paling sesuai apabila peneliti ingin memperoleh gambaran angka sekaligus memahami alasan di balik perilaku siswa adalah ....',
        options: [
          'Menggunakan metode kuantitatif saja karena seluruh alasan siswa dapat diketahui secara lengkap hanya melalui persentase jawaban kuesioner.',
          'Menggunakan metode kualitatif saja karena catatan kehadiran dan hasil pengukuran numerik tidak dapat membantu menjelaskan fenomena sosial.',
          'Menggunakan metode historis karena penelitian harus berfokus pada perubahan kegiatan literasi sekolah sejak pertama kali program dibentuk.',
          'Menggunakan metode eksperimen karena peneliti wajib memberikan perlakuan yang sama kepada seluruh siswa sebelum mengumpulkan informasi.',
          'Menggunakan metode gabungan karena data kehadiran dan kuesioner dapat dipadukan dengan wawancara untuk memperoleh penjelasan yang lebih utuh.',
        ],
        correctIndices: [4],
        explanation:
          'Metode gabungan sesuai ketika penelitian membutuhkan pengukuran numerik dan pemahaman mendalam atas alasan atau pengalaman responden. (Sumber rujukan: Bab 2 – Metode Gabungan (Mixed Methods)).',
      },
      {
        id: 'x2-pg-22',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 & Bab 2 – Objek, Fungsi & Penelitian Sosiologi',
        stimulus:
          'Sebuah desa mengembangkan kawasan wisata yang mengubah mata pencaharian sebagian penduduk. Warga yang sebelumnya bekerja sebagai petani mulai membuka usaha makanan, jasa transportasi, dan penginapan sederhana. Perubahan pekerjaan memengaruhi hubungan antarkeluarga, pola kerja sama, serta pembagian waktu dalam kehidupan sehari-hari. Pemerintah desa ingin memahami dampak sosial sebelum menetapkan program lanjutan.',
        prompt:
          'Langkah penerapan sosiologi yang paling tepat untuk membantu pemerintah memahami perubahan tersebut adalah ....',
        options: [
          'Menganalisis hubungan sosial dan perubahan pola kehidupan warga melalui penelitian, kemudian menggunakan hasilnya sebagai dasar kebijakan.',
          'Menghitung jumlah bangunan wisata saja karena perubahan fisik kawasan sudah cukup menjelaskan seluruh dinamika sosial masyarakat.',
          'Menetapkan bahwa semua penduduk harus bekerja pada sektor wisata agar perubahan ekonomi berlangsung seragam dan mudah dikendalikan.',
          'Mengabaikan pengalaman penduduk lama karena perubahan mata pencaharian merupakan urusan ekonomi yang tidak berkaitan dengan hubungan sosial.',
          'Menggunakan pendapat satu kelompok usaha sebagai dasar kebijakan tanpa membandingkan kondisi kelompok warga lainnya.',
        ],
        correctIndices: [0],
        explanation:
          'Sosiologi membantu mengkaji perubahan hubungan dan pola kehidupan masyarakat, lalu menyediakan informasi untuk perencanaan sosial. (Sumber rujukan: Bab 1 – Objek dan Fungsi Sosiologi; Bab 2 – Penelitian Sosial).',
      },
      {
        id: 'x2-pg-23',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Rancangan Penelitian Sosial',
        stimulus:
          'Sebuah kelompok siswa menyusun penelitian mengenai hubungan kegiatan organisasi dengan kemampuan bekerja sama. Mereka menentukan masalah, tujuan, populasi, sampel, instrumen, dan cara analisis sebelum turun ke lapangan. Setelah data terkumpul, mereka membandingkan hasil angket dengan keterangan wawancara. Seluruh tahapan disusun agar kegiatan penelitian berjalan terarah dan dapat dipertanggungjawabkan.',
        prompt:
          'Bagian yang menunjukkan fungsi rancangan penelitian sebagai pedoman kegiatan ilmiah adalah ....',
        options: [
          'Menentukan kesimpulan sebelum data diperoleh sehingga peneliti dapat mengarahkan jawaban responden sesuai tujuan yang telah ditetapkan.',
          'Menghindari penentuan sampel karena semua penelitian sosial harus melibatkan seluruh anggota masyarakat tanpa mempertimbangkan keterbatasan waktu.',
          'Menyusun langkah penelitian mulai dari masalah, tujuan, subjek, metode, instrumen, hingga analisis agar proses berjalan sistematis.',
          'Mengganti analisis data dengan pendapat ketua kelompok agar laporan lebih cepat diselesaikan dan tidak memerlukan pembahasan hasil.',
          'Menggunakan satu metode yang sama untuk seluruh masalah penelitian tanpa memperhatikan jenis data dan tujuan yang ingin dicapai.',
        ],
        correctIndices: [2],
        explanation:
          'Rancangan penelitian menjadi pedoman sistematis yang mengarahkan tahapan penelitian dari penentuan masalah hingga analisis data. (Sumber rujukan: Bab 2 – Rancangan Penelitian Sosial).',
      },
      {
        id: 'x2-pg-24',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Dalam penelitian sosial, seorang siswa mengumpulkan informasi dari wawancara langsung dengan ketua RT, catatan kegiatan warga, dan artikel yang telah diterbitkan lembaga terkait. Ia kemudian membandingkan informasi tersebut untuk mengetahui apakah penjelasan mengenai kegiatan gotong royong konsisten. Ketika menemukan perbedaan, ia melakukan konfirmasi kepada pihak yang relevan. Langkah tersebut dilakukan sebelum menarik kesimpulan akhir.',
        prompt:
          'Praktik yang paling tepat dalam penggunaan sumber penelitian pada kasus tersebut adalah ....',
        options: [
          'Menganggap semua informasi sama kuat karena setiap sumber dapat digunakan tanpa perlu memeriksa asal dan konteks pembuatannya.',
          'Mengutamakan artikel terbitan lembaga dan menghapus hasil wawancara apabila kedua sumber memberikan keterangan yang berbeda.',
          'Menggunakan wawancara sebagai sumber sekunder dan artikel sebagai sumber primer karena artikel lebih mudah ditemukan oleh peneliti.',
          'Mengelompokkan sumber berdasarkan asalnya serta membandingkan informasi untuk memeriksa konsistensi dan memperjelas perbedaan data.',
          'Menghindari konfirmasi karena perbedaan keterangan merupakan bukti bahwa salah satu sumber tidak dapat digunakan dalam penelitian.',
        ],
        correctIndices: [3],
        explanation:
          'Sumber perlu diklasifikasikan berdasarkan asalnya dan dapat dibandingkan untuk memeriksa konsistensi informasi. (Sumber rujukan: Bab 2 – Sumber Penelitian Sosial).',
      },
      {
        id: 'x2-pg-25',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Penelitian mengenai kebiasaan konsumsi remaja meminta responden menyampaikan informasi tentang uang saku dan pengeluaran pribadi. Peneliti menjelaskan tujuan penelitian, meminta persetujuan, serta memberi kebebasan kepada responden untuk tidak menjawab pertanyaan tertentu. Dalam laporan, identitas responden disamarkan dan hasil disajikan sesuai data yang diperoleh. Peneliti tidak mengubah angka agar hasil terlihat lebih menarik.',
        prompt:
          'Prinsip etika yang tampak dalam kegiatan tersebut mencakup ....',
        options: [
          'Persetujuan sukarela, perlindungan kerahasiaan, penghormatan terhadap hak responden, dan penyajian data secara jujur sesuai hasil penelitian.',
          'Publikasi tanpa batas, kewajiban menjawab semua pertanyaan, dan penyebaran identitas agar pembaca dapat memeriksa kehidupan pribadi responden.',
          'Pengubahan data, pemilihan jawaban yang disukai peneliti, serta penghapusan keterangan yang tidak sesuai dengan tujuan penelitian.',
          'Pemaksaan partisipasi, pengungkapan rekaman, dan penggunaan informasi pribadi tanpa mempertimbangkan kenyamanan responden penelitian.',
          'Penggantian pendapat responden dengan penilaian peneliti agar hasil penelitian lebih mudah diterima oleh pihak yang membacanya.',
        ],
        correctIndices: [0],
        explanation:
          'Etika penelitian meliputi persetujuan sukarela, kerahasiaan, penghormatan hak responden, dan kejujuran dalam menyajikan data. (Sumber rujukan: Bab 2 – Etika Penelitian Sosial).',
      },
      {
        id: 'x2-pg-26',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 & Bab 2 – Kajian Sosiologi dan Penelitian Sosial',
        stimulus:
          'Sosiologi mempelajari masyarakat melalui berbagai fenomena, mulai dari interaksi individu hingga hubungan antarkelompok. Penelitian sosial dapat digunakan untuk memahami pola tersebut dengan pendekatan yang sesuai. Data hasil penelitian dapat membantu perencanaan program, pelaksanaan pembangunan, dan penanganan masalah sosial. Karena melibatkan manusia, proses penelitian juga perlu memperhatikan sumber informasi dan etika.',
        prompt:
          'Kesimpulan yang paling tepat mengenai hubungan antara kajian sosiologi dan penelitian sosial adalah ....',
        options: [
          'Sosiologi hanya mempelajari teori abstrak sehingga penelitian lapangan tidak diperlukan untuk memahami perubahan kehidupan masyarakat.',
          'Penelitian sosial membantu memperoleh data mengenai masyarakat, sedangkan sosiologi menyediakan konsep untuk memahami hubungan dan fenomena sosial.',
          'Etika penelitian hanya diperlukan ketika peneliti menggunakan metode kuantitatif karena metode kualitatif tidak melibatkan data pribadi informan.',
          'Fungsi sosiologi terbatas pada pemberian sanksi terhadap perilaku menyimpang tanpa perlu memahami faktor penyebab dalam kehidupan sosial.',
          'Metode penelitian dapat dipilih secara acak karena semua pendekatan menghasilkan jenis informasi dan kesimpulan yang sama.',
        ],
        correctIndices: [1],
        explanation:
          'Penelitian sosial menghasilkan informasi sistematis, sedangkan konsep sosiologi membantu memahami fenomena dan hubungan sosial. (Sumber rujukan: Bab 1 – Kajian Ilmu Sosiologi; Bab 2 – Penelitian Sosial).',
      },
      {
        id: 'x2-pg-27',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Cabang-Cabang Ilmu Sosiologi',
        stimulus:
          'Sebuah penelitian mengkaji perubahan hubungan antargenerasi dalam keluarga setelah penggunaan teknologi komunikasi semakin luas. Peneliti mengumpulkan cerita dari orang tua dan remaja mengenai kebiasaan berbincang, berbagi informasi, dan mengambil keputusan keluarga. Ia juga mencatat situasi komunikasi ketika anggota keluarga berkumpul di rumah. Data tersebut digunakan untuk memahami bagaimana teknologi memengaruhi hubungan sosial dalam keluarga.',
        prompt:
          'Jika kajian tersebut diarahkan secara khusus pada hubungan antaranggota keluarga, pembagian peran, dan perubahan komunikasi di lingkungan rumah tangga, cabang sosiologi yang paling sesuai adalah ....',
        options: [
          'Sosiologi pendidikan, karena fokus utamanya adalah hubungan guru dan peserta didik serta proses pembelajaran dalam lembaga pendidikan formal.',
          'Sosiologi industri, karena kajiannya terutama membahas hubungan pekerja, pembagian tugas, dan organisasi produksi dalam lingkungan perusahaan.',
          'Sosiologi hukum, karena pembahasannya berpusat pada pembentukan aturan, lembaga peradilan, dan penerapan sanksi dalam kehidupan masyarakat.',
          'Sosiologi agama, karena kajiannya terutama menelaah keyakinan, praktik keagamaan, dan hubungan sosial antarumat dalam kehidupan bersama.',
          'Sosiologi keluarga, karena kajiannya membahas hubungan antaranggota keluarga, pembagian peran, pengasuhan, dan perubahan kehidupan rumah tangga.',
        ],
        correctIndices: [4],
        explanation:
          'Sosiologi keluarga mengkaji hubungan antaranggota keluarga, pembagian peran, pengasuhan, dan perubahan pola kehidupan rumah tangga. (Sumber rujukan: Bab 1 – Cabang-Cabang Ilmu Sosiologi).',
      },
      // --- PGK 5 Soal ---
      {
        id: 'x2-pgk-1',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Di sebuah kawasan pesisir, peneliti mengamati kegiatan kerja sama warga ketika membersihkan lingkungan pantai. Ia mencatat bentuk interaksi, membandingkan hasilnya dengan penelitian terdahulu, dan menyusun penjelasan mengenai solidaritas sosial. Peneliti juga menghindari penilaian pribadi terhadap kelompok yang diamati. Kesimpulan dibuat berdasarkan fakta dan hubungan antarfakta yang ditemukan.',
        prompt:
          'Karakteristik ilmu sosiologi yang dapat dikenali dari proses penelitian tersebut meliputi ....',
        options: [
          'Empiris, karena peneliti menggunakan pengamatan langsung untuk memperoleh fakta mengenai kegiatan sosial warga di lingkungan pesisir.',
          'Teoretis, karena peneliti menyusun penjelasan yang menghubungkan fakta dan konsep untuk memahami pola solidaritas sosial masyarakat.',
          'Nonetis, karena peneliti berusaha menjelaskan fenomena tanpa menetapkan penilaian moral terhadap kelompok yang sedang diamati.',
          'Kumulatif, karena peneliti membandingkan hasil kajian dengan penelitian terdahulu untuk mengembangkan pemahaman yang telah tersedia.',
          'Spekulatif, karena peneliti mengutamakan perkiraan pribadi dan menghindari penggunaan bukti dari kegiatan warga.',
        ],
        correctIndices: [0, 1, 2, 3],
        explanation:
          'A benar karena menggunakan fakta pengamatan. B benar karena menyusun hubungan antarfakta. C benar karena tidak menghakimi kelompok. D benar karena mempertimbangkan penelitian terdahulu. E salah karena sosiologi tidak didasarkan pada spekulasi tanpa bukti.',
      },
      {
        id: 'x2-pgk-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Mengkaji Masyarakat',
        stimulus:
          'Pemerintah kecamatan ingin memperbaiki layanan kesehatan masyarakat. Sebelum menyusun program, petugas mengumpulkan informasi mengenai kebutuhan warga, akses fasilitas, dan hambatan sosial. Hasil kajian digunakan untuk menentukan prioritas pembangunan serta kegiatan penyuluhan. Setelah program berjalan, pemerintah menilai perubahan kondisi masyarakat dan mengidentifikasi persoalan yang masih perlu ditangani.',
        prompt:
          'Fungsi sosiologi yang sesuai dengan kegiatan pemerintah tersebut adalah ....',
        options: [
          'Perencanaan sosial, karena informasi kebutuhan warga digunakan untuk menentukan prioritas dan rancangan program layanan kesehatan.',
          'Pembangunan sosial, karena pemahaman kondisi masyarakat membantu pelaksanaan program yang bertujuan meningkatkan kesejahteraan warga.',
          'Pemecahan masalah sosial, karena hasil kajian digunakan untuk mengenali hambatan dan menentukan langkah penanganan yang sesuai.',
          'Penelitian sosial, karena data dikumpulkan dan dianalisis untuk memahami kondisi serta mengevaluasi perubahan setelah program dilaksanakan.',
          'Penghakiman sosial, karena sosiologi bertugas menetapkan kelompok warga yang harus disalahkan atas seluruh persoalan layanan kesehatan.',
        ],
        correctIndices: [0, 1, 2, 3],
        explanation:
          'A benar karena data digunakan untuk perencanaan. B benar karena mendukung pembangunan. C benar karena membantu menangani masalah. D benar karena kegiatan penelitian mengumpulkan dan mengevaluasi data. E salah karena sosiologi bukan alat untuk menghakimi kelompok.',
      },
      {
        id: 'x2-pgk-3',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Penelitian Sosial',
        stimulus:
          'Sebuah penelitian mengkaji pengalaman siswa yang mengikuti program bimbingan belajar. Peneliti menyebarkan kuesioner untuk mengetahui frekuensi keikutsertaan dan nilai evaluasi peserta. Ia juga mewawancarai beberapa siswa untuk mengetahui alasan mereka mengikuti program serta pengalaman selama belajar. Kedua data dianalisis bersama agar hasil penelitian memberikan gambaran yang lebih utuh.',
        prompt:
          'Pernyataan yang tepat mengenai metode penelitian dalam kegiatan tersebut adalah ....',
        options: [
          'Data kuesioner dapat dianalisis secara kuantitatif apabila jawaban menghasilkan angka atau kategori yang dapat dihitung.',
          'Wawancara dapat menghasilkan data kualitatif berupa pengalaman, pendapat, dan alasan siswa mengikuti kegiatan bimbingan belajar.',
          'Penggunaan dua jenis data yang dianalisis bersama menunjukkan penerapan metode gabungan dalam penelitian sosial.',
          'Metode kuantitatif tidak boleh digunakan dalam penelitian pendidikan karena seluruh pengalaman belajar hanya dapat dijelaskan melalui cerita.',
          'Metode kualitatif selalu mengharuskan peneliti mengubah semua jawaban informan menjadi nilai statistik sebelum menarik kesimpulan.',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'A benar karena kuesioner dapat menghasilkan data numerik. B benar karena wawancara mendalam menghasilkan data deskriptif. C benar karena kedua pendekatan diintegrasikan. D dan E salah karena membatasi karakteristik metode secara keliru.',
      },
      {
        id: 'x2-pgk-4',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber dan Etika Penelitian Sosial',
        stimulus:
          'Seorang siswa meneliti perubahan kegiatan karang taruna di lingkungannya. Ia mewawancarai pengurus yang masih aktif, mengamati kegiatan rapat, dan membaca laporan tahunan yang telah disimpan organisasi. Ia memeriksa asal dokumen serta membandingkan keterangan dari beberapa pihak. Ketika menyajikan hasil, siswa tidak menuliskan nama informan yang meminta identitasnya dirahasiakan.',
        prompt:
          'Pernyataan yang benar mengenai sumber dan etika penelitian pada kasus tersebut adalah ....',
        options: [
          'Wawancara langsung dengan pengurus dapat menjadi sumber primer karena informasi diperoleh dari informan yang terlibat dalam kegiatan.',
          'Pengamatan langsung terhadap rapat dapat menjadi sumber primer karena peneliti menyaksikan fenomena yang sedang dikaji.',
          'Laporan tahunan yang sudah tersedia dapat menjadi sumber sekunder karena dokumen tersebut dibuat sebelum penelitian dilakukan.',
          'Identitas informan yang meminta kerahasiaan boleh disebarkan apabila laporan penelitian dianggap bermanfaat bagi lingkungan.',
          'Membandingkan keterangan beberapa pihak dapat membantu peneliti memeriksa konsistensi informasi sebelum menyusun kesimpulan.',
        ],
        correctIndices: [0, 1, 2, 4],
        explanation:
          'A dan B benar karena wawancara serta pengamatan langsung merupakan sumber primer. C benar karena laporan terdahulu dapat menjadi sumber sekunder. D salah karena melanggar privasi. E benar karena perbandingan informasi membantu pemeriksaan konsistensi.',
      },
      {
        id: 'x2-pgk-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Peneliti ingin mengkaji pengalaman keluarga yang mengalami perubahan pola komunikasi setelah anggota keluarganya bekerja di luar kota. Sebelum wawancara, peneliti menjelaskan tujuan dan penggunaan informasi. Informan dapat menolak menjawab pertanyaan yang dianggap terlalu pribadi. Peneliti menggunakan kode pada catatan dan menyajikan temuan berdasarkan keterangan yang diperoleh tanpa mengubah isi jawaban.',
        prompt:
          'Tindakan yang mencerminkan etika penelitian sosial dalam kasus tersebut adalah ....',
        options: [
          'Meminta persetujuan informan setelah memberikan penjelasan yang cukup mengenai tujuan dan proses penelitian yang akan dilakukan.',
          'Menjaga kerahasiaan identitas dengan menggunakan kode atau nama samaran sesuai kebutuhan dan persetujuan informan.',
          'Menghormati hak informan untuk menolak menjawab pertanyaan yang membuat mereka merasa tidak nyaman selama wawancara.',
          'Menyebarkan rekaman dan catatan pribadi tanpa izin karena semua informasi yang telah disampaikan otomatis menjadi milik peneliti.',
          'Menyajikan hasil sesuai data yang diperoleh dan tidak mengubah jawaban demi menyesuaikan kesimpulan dengan dugaan awal.',
        ],
        correctIndices: [0, 1, 2, 4],
        explanation:
          'A benar karena persetujuan harus didahului penjelasan. B benar karena identitas perlu dilindungi. C benar karena hak informan dihormati. D salah karena melanggar privasi. E benar karena peneliti harus jujur dan objektif.',
      },
      // --- Benar/Salah 5 Soal ---
      {
        id: 'x2-bs-1',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kelahiran dan Karakteristik Sosiologi',
        stimulus:
          'Perubahan sosial di Eropa pada abad ke-18 dan ke-19 mendorong munculnya perhatian ilmiah terhadap kehidupan masyarakat. Revolusi Industri mengubah pekerjaan dan pola permukiman, sedangkan Revolusi Prancis memengaruhi kehidupan politik serta hubungan sosial. Berbagai perubahan tersebut menimbulkan persoalan baru yang membutuhkan penjelasan sistematis. Perkembangan sosiologi kemudian menjadi salah satu cara ilmiah untuk memahami masyarakat.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Lahirnya sosiologi berkaitan dengan kebutuhan memahami perubahan dan persoalan masyarakat melalui kajian yang bersifat ilmiah.',
          'Auguste Comte dikenal sebagai tokoh yang memperkenalkan istilah sosiologi dan mengembangkan pendekatan positivisme.',
          'Sifat empiris dalam sosiologi berarti peneliti boleh membuat kesimpulan tanpa mengumpulkan fakta atau melakukan pengamatan.',
          'Sifat kumulatif menunjukkan bahwa pengetahuan sosiologi dapat berkembang dengan memperbaiki dan melanjutkan teori sebelumnya.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena perubahan masyarakat mendorong kajian ilmiah. 2 benar karena Auguste Comte memperkenalkan istilah sosiologi dan positivisme. 3 salah karena empiris memerlukan fakta dan pengamatan. 4 benar karena teori berkembang secara kumulatif.',
      },
      {
        id: 'x2-bs-2',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Objek dan Fungsi Sosiologi',
        stimulus:
          'Di lingkungan sekolah, siswa berinteraksi melalui kegiatan belajar, organisasi, olahraga, dan pergaulan sehari-hari. Interaksi tersebut dapat menghasilkan kerja sama, persaingan, maupun konflik. Guru menggunakan kajian sosial untuk memahami penyebab perselisihan dan memperbaiki komunikasi antarsiswa. Informasi mengenai kebutuhan siswa juga dapat digunakan sekolah ketika merencanakan program pembinaan.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Hubungan sosial dan interaksi antarsiswa merupakan bagian dari objek kajian sosiologi dalam kehidupan masyarakat.',
          'Fungsi perencanaan sosial dapat membantu sekolah menyusun program berdasarkan informasi mengenai kebutuhan dan kondisi siswa.',
          'Fungsi pemecahan masalah sosial hanya dilakukan dengan memberikan hukuman tanpa perlu memahami penyebab konflik antarsiswa.',
          'Fungsi penelitian sosial dapat digunakan untuk mengumpulkan serta menganalisis informasi mengenai pola hubungan siswa.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena interaksi sosial menjadi objek kajian sosiologi. 2 benar karena perencanaan menggunakan data kebutuhan. 3 salah karena pemecahan masalah harus memahami penyebab dan solusi. 4 benar karena penelitian sosial mengkaji pola hubungan masyarakat.',
      },
      {
        id: 'x2-bs-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Penelitian Sosial',
        stimulus:
          'Penelitian sosial membutuhkan rancangan yang sesuai dengan tujuan dan jenis informasi yang hendak diperoleh. Peneliti dapat menggunakan pendekatan kuantitatif untuk mengolah data angka, pendekatan kualitatif untuk memahami pengalaman, atau metode gabungan untuk mengintegrasikan keduanya. Pemilihan metode perlu mempertimbangkan masalah penelitian dan karakteristik responden. Setiap pendekatan memiliki cara pengumpulan serta analisis data yang berbeda.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Metode kuantitatif dapat digunakan untuk mengolah data numerik melalui penghitungan atau analisis statistik.',
          'Metode kualitatif dapat digunakan untuk memahami pengalaman dan makna melalui data deskriptif yang diperoleh dari informan.',
          'Metode gabungan hanya menggunakan data kualitatif karena pengolahan angka tidak dapat dipadukan dengan wawancara.',
          'Pemilihan metode penelitian perlu disesuaikan dengan tujuan dan jenis informasi yang dibutuhkan dalam penelitian.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena kuantitatif mengolah data angka. 2 benar karena kualitatif memahami makna dan pengalaman. 3 salah karena metode gabungan mengintegrasikan data kuantitatif dan kualitatif. 4 benar karena metode dipilih sesuai tujuan penelitian.',
      },
      {
        id: 'x2-bs-4',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Peneliti dapat memperoleh informasi melalui wawancara, pengamatan, angket, dokumen, dan publikasi yang telah tersedia. Sumber yang diperoleh langsung dari lapangan dapat menjadi sumber primer, sedangkan dokumen yang sudah dibuat sebelumnya dapat menjadi sumber sekunder. Peneliti perlu memeriksa asal dan kesesuaian informasi sebelum menggunakannya. Perbandingan beberapa sumber juga dapat membantu memeriksa konsistensi data.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Wawancara langsung dengan informan dapat menjadi sumber primer karena informasi diperoleh secara langsung dari pihak yang diteliti.',
          'Laporan atau buku yang telah tersedia sebelum penelitian dapat digunakan sebagai sumber sekunder.',
          'Semua informasi dari internet otomatis termasuk sumber primer tanpa memperhatikan siapa pembuat dan asal datanya.',
          'Peneliti perlu memeriksa kesesuaian dan asal sumber agar informasi yang digunakan mendukung tujuan penelitian.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          '1 benar karena wawancara langsung dapat menjadi sumber primer. 2 benar karena dokumen terdahulu dapat menjadi sumber sekunder. 3 salah karena sumber internet bisa primer atau sekunder. 4 benar karena sumber harus relevan dan dapat dipertanggungjawabkan.',
      },
      {
        id: 'x2-bs-5',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Penelitian sosial melibatkan informan yang memiliki hak atas informasi pribadi dan keputusan untuk berpartisipasi. Peneliti perlu menjelaskan tujuan penelitian sebelum meminta persetujuan. Informan juga harus diberi kesempatan untuk menolak pertanyaan atau menghentikan keikutsertaan sesuai ketentuan yang dijelaskan. Data yang dikumpulkan harus disimpan dan disajikan secara bertanggung jawab.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Persetujuan informan sebaiknya diperoleh setelah peneliti menjelaskan tujuan dan prosedur penelitian dengan bahasa yang dapat dipahami.',
          'Peneliti boleh menyebarkan identitas informan tanpa izin apabila informasi tersebut dianggap menarik untuk dibaca masyarakat.',
          'Peneliti perlu menjaga kerahasiaan data pribadi dan menghormati hak informan selama proses penelitian berlangsung.',
          'Peneliti harus menyajikan hasil sesuai data yang diperoleh tanpa mengubah informasi untuk memenuhi kepentingan pribadi.',
        ],
        correctIndices: [1, 0, 1, 1],
        explanation:
          '1 benar karena persetujuan harus didasarkan pada penjelasan yang cukup. 2 salah karena identitas informan perlu dilindungi. 3 benar karena privasi dan hak informan harus dihormati. 4 benar karena data harus disajikan secara jujur.',
      },
      // --- Uraian 1-3 dikonversi ke Pilihan Ganda Analitis 5 Opsi (1+ paragraf per opsi) ---
      {
        id: 'x2-pg-38',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Kelahiran & Karakteristik Ilmu Sosiologi (Analitis)',
        stimulus:
          'Perubahan masyarakat dapat terlihat melalui perkembangan teknologi, perubahan jenis pekerjaan, pertumbuhan wilayah perkotaan, dan pergeseran pola hubungan antarkelompok. Perubahan tersebut sering menimbulkan persoalan baru yang tidak selalu dapat dijelaskan hanya melalui pendapat pribadi. Sosiologi berkembang sebagai ilmu yang mempelajari masyarakat dengan menggunakan cara berpikir ilmiah. Kajian tersebut membantu manusia memahami pola hubungan dan perubahan yang berlangsung dalam kehidupan bersama.',
        prompt:
          'Berdasarkan stimulus tersebut, analisis manakah yang paling tepat menguraikan latar belakang kelahiran sosiologi, empat karakteristik ilmu sosiologi, serta contoh penerapannya untuk mengkaji perubahan pola interaksi masyarakat akibat teknologi komunikasi?',
        options: [
          'Sosiologi lahir pada era modern hanya untuk mengajarkan etika bermedia sosial bagi pekerja perkotaan agar meninggalkan kebiasaan komunikasi tradisional. Dalam kajiannya, sosiologi memanfaatkan sifat empiris yang bersumber dari perkiraan peneliti tanpa observasi, sifat teoretis yang mengharuskan penolakan terhadap teori lama, sifat kumulatif yang membatasi topik hanya pada sejarah Eropa, serta sifat nonetis untuk menentukan kelompok pengguna aplikasi komunikasi yang layak diberi sanksi sosial.',
          'Kelahiran sosiologi didorong oleh perubahan sosial besar seperti Revolusi Industri dan Revolusi Prancis yang menuntut pemahaman ilmiah terhadap keteraturan dan persoalan masyarakat, bukan sekadar dugaan pribadi. Ilmu ini bekerja dengan empat karakteristik utama dalam mengkaji perubahan interaksi akibat teknologi komunikasi: empiris dengan mencatat data nyata perubahan frekuensi tatap muka warga; teoretis dengan menyusun hubungan logis antara pemakaian aplikasi pesan dan pergeseran pola interaksi keluarga; kumulatif dengan mengembangkan riset berlandaskan kajian terdahulu; serta nonetis dengan menelaah fenomena secara objektif tanpa menghakimi baik-buruknya kelompok masyarakat yang diteliti.',
          'Latar belakang lahirnya sosiologi berasal dari perkembangan teknologi aplikasi komunikasi di kota besar yang menggantikan seluruh interaksi antarkelompok. Ketika meneliti perubahan pola hubungan masyarakat, peneliti memprioritaskan sifat empiris dengan menyusun teori abstrak tanpa turun ke lapangan, menjadikan sifat teoretis sebagai alat menilai kesalahan generasi muda, memakai sifat kumulatif untuk menghapus hasil penelitian terdahulu yang bertentangan dengan opini publik, dan menerapkan sifat nonetis dengan mewajibkan seluruh warga kembali ke komunikasi konvensional.',
          'Sosiologi berkembang sebagai bagian dari ilmu ekonomi industri untuk mengendalikan pertumbuhan kota dan membatasi perpindahan pekerjaan penduduk desa ke kota. Penerapan empat karakteristiknya dalam menganalisis teknologi komunikasi meliputi pengamatan perangkat teknologi secara mekanis (empiris), penyusunan aturan hukum penggunaan internet (teoretis), peniruan mentah-mentah teori abad ke-19 tanpa pembaruan konteks (kumulatif), serta pemberian label moral negatif bagi warga yang gemar berkomunikasi daring (nonetis).',
          'Ilmu sosiologi muncul semata-mata untuk mendokumentasikan tradisi masyarakat praindustri agar tidak tersentuh oleh pertumbuhan teknologi komunikasi modern. Dalam studi pola interaksi digital, sifat empiris dimaknai sebagai kemampuan menyimpulkan perilaku warga dari rumor lingkungan, sifat teoretis dianggap tidak penting selama angka penjualan gawai tercatat, sifat kumulatif melarang peneliti membandingkan temuan baru dengan teori sebelumnya, dan sifat nonetis berfokus pada penghakiman budaya antarpekerja.',
        ],
        correctIndices: [1],
        explanation:
          'Sosiologi lahir akibat perubahan struktural Revolusi Industri dan Revolusi Prancis yang menuntut penjelasan ilmiah. Empat karakteristiknya—empiris (observasi frekuensi komunikasi nyata), teoretis (abstraksi hubungan aplikasi komunikasi dan pola keluarga), kumulatif (membangun di atas kajian terdahulu), dan nonetis (tidak menghakimi moral)—diterapkan secara sistematis dalam riset interaksi digital.',
      },
      {
        id: 'x2-pg-39',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Penanganan Partisipasi Warga (Analitis)',
        stimulus:
          'Sebuah kelurahan menghadapi masalah rendahnya partisipasi warga dalam kegiatan kebersihan lingkungan. Sebagian warga menganggap jadwal kerja bakti tidak sesuai dengan waktu kerja, sementara warga lain merasa fasilitas kebersihan belum memadai. Pemerintah kelurahan ingin mengumpulkan informasi dari berbagai kelompok sebelum menetapkan program baru. Hasil kajian diharapkan membantu meningkatkan partisipasi dan memperbaiki kondisi lingkungan.',
        prompt:
          'Analisislah penerapan terpadu empat fungsi sosiologi—perencanaan sosial, pembangunan sosial, pemecahan masalah sosial, dan penelitian sosial—yang paling tepat untuk menangani persoalan rendahnya partisipasi warga kelurahan tersebut!',
        options: [
          'Pemerintah kelurahan cukup mewajibkan denda uang bagi warga yang absen kerja bakti melalui fungsi pemecahan masalah sosial tanpa perlu membahas jadwal maupun ketersediaan fasilitas kebersihan. Sementara itu, fungsi perencanaan sosial hanya menetapkan tanggal pelaksanaan secara sepihak, fungsi pembangunan sosial mengabaikan keterlibatan warga dengan menyewa petugas luar kelurahan seluruhnya, dan fungsi penelitian sosial dianggap tidak perlu karena keluhan warga sudah terdengar secara lisan.',
          'Dalam kasus tersebut, fungsi penelitian sosial hanya dilaksanakan untuk mencatat daftar warga yang rajin hadir saja, sedangkan kelompok yang sibuk bekerja dikeluarkan dari pendataan. Fungsi perencanaan sosial langsung membelanjakan anggaran fasilitas tanpa survei kebutuhan, fungsi pembangunan sosial memaksa warga menyeragamkan jam kerja pribadi, dan fungsi pemecahan masalah sosial dilaksanakan dengan menghapus seluruh kegiatan kerja bakti lingkungan.',
          'Fungsi perencanaan sosial dan pembangunan sosial dapat berjalan efektif apabila kelurahan langsung menyalin program kebersihan dari daerah lain tanpa menyesuaikan kondisi lokal warga setempat. Selanjutnya, fungsi pemecahan masalah sosial berfokus menyalahkan pengurus RT atas minimnya partisipasi, dan fungsi penelitian sosial cukup mengandalkan laporan kebersihan lima tahun lalu tanpa mengumpulkan tanggapan warga saat ini.',
          'Keempat fungsi sosiologi bekerja secara sistematis dan berkesinambungan: fungsi penelitian sosial mengumpulkan, mengolah, dan mengevaluasi informasi mengenai hambatan partisipasi sekaligus mengukur perubahan setelah program berjalan; fungsi perencanaan sosial memanfaatkan data waktu luang, kebutuhan alat kebersihan, dan aspirasi warga untuk merancang jadwal kerja bakti yang tepat; fungsi pembangunan sosial memaksimalkan potensi dan karakteristik sosial warga dalam pemberdayaan lingkungan; serta fungsi pemecahan masalah sosial mengidentifikasi akar kendala benturan jam kerja dan fasilitas untuk merumuskan solusi kolaboratif antarwarga.',
          'Penerapan ilmu sosiologi sebaiknya dibatasi pada fungsi pembangunan sosial dengan membangun tempat sampah permanen tanpa mengajak warga berdiskusi. Fungsi penelitian sosial ditiadakan guna menghemat waktu kelurahan, fungsi perencanaan sosial ditentukan berdasarkan pendapat satu tokoh masyarakat, dan fungsi pemecahan masalah sosial menyerahkan seluruh kebersihan lingkungan kepada kesadaran individu masing-masing tanpa fasilitasi jadwal bersama.',
        ],
        correctIndices: [3],
        explanation:
          'Penanganan partisipasi warga membutuhkan penelitian sosial (mengumpulkan & mengevaluasi data), perencanaan sosial (menyusun jadwal & pengadaan fasilitas berbasis aspirasi warga), pembangunan sosial (pemberdayaan sesuai potensi lokal), dan pemecahan masalah sosial (solusi atas benturan jam kerja & kurangnya sarana).',
      },
      {
        id: 'x2-pg-40',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Bab 2 – Metode, Sumber & Etika Penelitian Konseling Sekolah (Analitis)',
        stimulus:
          'Sebuah tim siswa meneliti pengalaman peserta didik dalam menggunakan layanan konseling sekolah. Mereka menyebarkan angket untuk mengetahui tingkat pemanfaatan layanan, lalu mewawancarai beberapa siswa untuk memahami alasan mereka datang atau tidak datang ke ruang konseling. Tim juga membaca pedoman layanan dan laporan kegiatan yang telah tersedia. Sebelum wawancara, siswa diberi penjelasan mengenai tujuan penelitian dan identitas mereka akan dirahasiakan.',
        prompt:
          'Uraikan metode penelitian yang paling sesuai, klasifikasi sumber informasi yang digunakan, serta prinsip etika yang wajib diterapkan tim siswa dalam melaksanakan penelitian tersebut!',
        options: [
          'Tim siswa menjalankan metode kuantitatif murni karena tingkat pemanfaatan layanan konseling diukur lewat angket numerik, sedangkan wawancara hanya berfungsi sebagai catatan informal di luar analisis. Dalam klasifikasi sumbernya, pedoman layanan dan laporan kegiatan terdahulu termasuk sumber primer karena bersifat resmi dari sekolah, sementara angket dan wawancara masuk sumber sekunder; etika penelitian cukup dipenuhi dengan menyimpan berkas di ruang guru tanpa meminta persetujuan sukarela siswa.',
          'Penelitian ini menerapkan metode kualitatif karena membahas pengalaman dan motivasi pribadi siswa mendatangi ruang konseling. Jawaban angket dikelompokkan menjadi sumber sekunder karena berupa pilihan angka tertutup, sedangkan laporan kegiatan lama menjadi sumber primer; etika penelitian membolehkan penyebutan nama siswa dalam rapat guru agar konselor dapat langsung menangani keluhan pribadi responden tanpa perlu menjaga kerahasiaan identitas.',
          'Tim siswa menerapkan metode gabungan (Mixed Methods) dengan memadukan data kuantitatif dari angket pemanfaatan layanan konseling dan data kualitatif dari wawancara alasan serta pengalaman peserta didik secara terpadu. Jawaban angket dan hasil wawancara langsung dengan siswa merupakan sumber primer, sedangkan pedoman layanan serta laporan kegiatan yang telah tersedia menjadi sumber sekunder; seluruh proses wajib menegakkan etika penelitian berupa penjelasan tujuan secara jelas, persetujuan sukarela (informed consent), perlindungan kerahasiaan identitas responden, penghormatan hak menolak pertanyaan sensitif, serta penyajian data yang jujur dan objektif.',
          'Rancangan tersebut termasuk studi historis karena memanfaatkan laporan kegiatan konseling tahun-tahun sebelumnya untuk meramalkan perilaku siswa masa depan. Seluruh sumber baik angket, wawancara, maupun pedoman layanan dikategorikan setara sebagai sumber sekunder tanpa perlu memeriksa kesesuaiannya, dan etika penelitian hanya mewajibkan kerahasiaan apabila informasi yang disampaikan responden berhubungan dengan pelanggaran tata tertib sekolah.',
          'Tim siswa menggunakan metode gabungan dengan memprioritaskan laporan kegiatan lama sebagai bukti utama untuk mengoreksi jawaban wawancara siswa yang dianggap kurang akurat. Hasil wawancara dijadikan sumber sekunder yang boleh diubah redaksinya sesuai harapan peneliti, sedangkan angket menjadi satu-satunya sumber primer; prinsip etika cukup diterapkan dengan tidak mencetak foto responden meskipun nama lengkap mereka tetap ditulis di lampiran laporan.',
        ],
        correctIndices: [2],
        explanation:
          'Penggabungan angket (kuantitatif) dan wawancara mendalam (kualitatif) merupakan metode gabungan (Mixed Methods). Angket dan wawancara langsung berstatus sumber primer, pedoman dan laporan sebelumnya berstatus sumber sekunder, serta tim wajib menjaga informed consent, kerahasiaan identitas, hak menolak pertanyaan, dan kejujuran data.',
      },
    ],
  },

  // ========================== PAKET 3 ==========================
  {
    id: 'pkg-x-3',
    code: 'PKT-X-3',
    title: 'PSAS IPS Sosiologi Kelas X — Paket 3',
    targetGrade: 'X',
    active: true,
    shuffleOptions: true,
    questionsPerSession: 40,
    questions: [
      {
        id: 'x3-pg-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Perencanaan Sosial',
        stimulus:
          'Di sebuah kota, pembangunan pusat perbelanjaan mengubah kegiatan ekonomi warga sekitar. Sebagian penduduk beralih pekerjaan, sementara hubungan antarwarga ikut berubah karena ruang berkumpul semakin terbatas. Pemerintah ingin memahami dampak perubahan tersebut sebelum menyusun kebijakan lingkungan.',
        prompt:
          'Fungsi sosiologi yang paling tepat ketika hasil kajian digunakan untuk menentukan prioritas dan rancangan kebijakan sebelum pembangunan dilaksanakan adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Perencanaan sosial menggunakan informasi kebutuhan masyarakat untuk menentukan prioritas dan rancangan program. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [2],
        explanation:
          'Perencanaan sosial menggunakan informasi kebutuhan masyarakat untuk menentukan prioritas dan rancangan program. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-2',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kelahiran dan Tokoh Sosiologi',
        stimulus:
          'Seorang pemikir mengamati bahwa masyarakat mengalami perubahan dan dapat dipelajari menggunakan cara ilmiah. Ia mengembangkan gagasan bahwa pengetahuan perlu didasarkan pada pengamatan terhadap kenyataan, bukan semata-mata spekulasi atau kepercayaan pribadi.',
        prompt:
          'Tokoh yang dikenal memperkenalkan istilah sosiologi dan mengembangkan pendekatan positivisme dalam mempelajari masyarakat adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Auguste Comte memperkenalkan istilah sosiologi dan mengembangkan positivisme. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [1],
        explanation:
          'Auguste Comte memperkenalkan istilah sosiologi dan mengembangkan positivisme. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-3',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi (Empiris)',
        stimulus:
          'Tim siswa mengamati kebiasaan antre di kantin selama satu minggu. Mereka mencatat waktu kedatangan, lama menunggu, dan pola interaksi antarsiswa, kemudian membandingkan catatan dari beberapa hari untuk menemukan pola yang berulang.',
        prompt:
          'Karakteristik ilmu sosiologi yang paling jelas terlihat ketika kesimpulan disusun berdasarkan catatan pengamatan terhadap kejadian nyata adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Empiris berarti penjelasan didasarkan pada fakta yang diperoleh melalui pengamatan. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [3],
        explanation:
          'Empiris berarti penjelasan didasarkan pada fakta yang diperoleh melalui pengamatan. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-4',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi (Teoretis)',
        stimulus:
          'Penelitian tentang penggunaan ruang publik menemukan bahwa taman menjadi tempat olahraga pada pagi hari dan tempat berkumpul keluarga pada sore hari. Peneliti menyusun penjelasan tentang hubungan waktu, kebutuhan warga, dan pola penggunaan fasilitas.',
        prompt:
          'Karakteristik sosiologi yang tampak ketika peneliti menyusun hubungan logis antarfakta untuk menerangkan pola penggunaan taman disebut ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Teoretis berarti menyusun abstraksi dan hubungan logis antarfakta. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [2],
        explanation:
          'Teoretis berarti menyusun abstraksi dan hubungan logis antarfakta. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-5',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Objek Kajian Sosiologi',
        stimulus:
          'Di sebuah lingkungan, warga memiliki latar belakang pekerjaan dan usia berbeda. Mereka tetap berinteraksi ketika menyelenggarakan kegiatan bersama, membagi tugas, dan menyelesaikan perselisihan mengenai penggunaan fasilitas umum.',
        prompt:
          'Fenomena yang menjadi fokus utama sosiologi dalam peristiwa tersebut adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Sosiologi mengkaji interaksi, kerja sama, persaingan, dan konflik dalam kehidupan bersama. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
        ],
        correctIndices: [4],
        explanation:
          'Sosiologi mengkaji interaksi, kerja sama, persaingan, dan konflik dalam kehidupan bersama. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-6',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Cabang Sosiologi (Sosiologi Pendidikan)',
        stimulus:
          'Sekolah mengkaji hubungan antara aturan berpakaian, identitas kelompok, dan interaksi siswa. Peneliti mengamati kegiatan sekolah serta mewawancarai siswa dan guru untuk memahami pengaruh aturan terhadap kehidupan sosial di lingkungan pendidikan.',
        prompt:
          'Cabang sosiologi yang paling sesuai untuk mengkaji hubungan aturan sekolah dengan perilaku dan interaksi warga sekolah adalah ....',
        options: [
          'Sosiologi pendidikan mengkaji hubungan sosial dalam lembaga pendidikan. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [0],
        explanation:
          'Sosiologi pendidikan mengkaji hubungan sosial dalam lembaga pendidikan. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-7',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Perencanaan Sosial',
        stimulus:
          'Pemerintah desa hendak membangun balai warga. Sebelum menetapkan lokasi, petugas mengumpulkan informasi mengenai jumlah penduduk, akses jalan, kebutuhan kelompok usia, dan kebiasaan warga menggunakan ruang pertemuan.',
        prompt:
          'Fungsi sosiologi yang terutama diterapkan sebelum pemerintah menentukan lokasi dan bentuk fasilitas berdasarkan kebutuhan warga adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Perencanaan sosial didasarkan pada informasi kebutuhan dan kondisi warga. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [1],
        explanation:
          'Perencanaan sosial didasarkan pada informasi kebutuhan dan kondisi warga. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-8',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Pembangunan Sosial',
        stimulus:
          'Program pelatihan usaha kecil disusun setelah pemerintah memetakan keterampilan, sumber daya, dan kebiasaan ekonomi penduduk. Pelaksanaan program melibatkan warga agar kegiatan sesuai dengan potensi serta kondisi sosial setempat.',
        prompt:
          'Pemanfaatan pemetaan potensi dan keterlibatan warga dalam pelatihan usaha paling tepat menunjukkan fungsi sosiologi dalam ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Pembangunan sosial mempertimbangkan potensi serta karakteristik masyarakat. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [3],
        explanation:
          'Pembangunan sosial mempertimbangkan potensi serta karakteristik masyarakat. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-9',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Pemecahan Masalah Sosial',
        stimulus:
          'Di sebuah kawasan, konflik muncul karena jadwal penggunaan lapangan tidak disepakati oleh kelompok pemuda dan warga lanjut usia. Pengurus lingkungan mengumpulkan keterangan semua pihak sebelum merancang penyelesaian yang dapat diterima bersama.',
        prompt:
          'Peran kajian sosiologi yang paling tepat untuk membantu pengurus memahami penyebab dan merumuskan solusi konflik tersebut adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Pemecahan masalah sosial memerlukan identifikasi penyebab dan penyusunan solusi. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [2],
        explanation:
          'Pemecahan masalah sosial memerlukan identifikasi penyebab dan penyusunan solusi. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-10',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Penelitian Sosial',
        stimulus:
          'Seorang siswa meneliti alasan warga jarang menghadiri pertemuan RT. Ia menyusun pertanyaan, memilih informan, melakukan wawancara, dan mengelompokkan jawaban untuk mengetahui pola alasan yang paling sering disampaikan.',
        prompt:
          'Kegiatan siswa yang dilakukan secara terencana untuk mengumpulkan dan menganalisis informasi mengenai fenomena masyarakat menunjukkan fungsi ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Penelitian sosial mengumpulkan, mengolah, dan menganalisis informasi secara sistematis. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
        ],
        correctIndices: [4],
        explanation:
          'Penelitian sosial mengumpulkan, mengolah, dan menganalisis informasi secara sistematis. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-11',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kuantitatif',
        stimulus:
          'Peneliti menyebarkan angket kepada 150 siswa untuk mengetahui frekuensi penggunaan perpustakaan. Jawaban dihitung dalam bentuk jumlah dan persentase, lalu ditampilkan dalam tabel agar kecenderungan penggunaan mudah dibandingkan.',
        prompt:
          'Pendekatan penelitian yang paling sesuai dengan tujuan penghitungan frekuensi dan persentase penggunaan perpustakaan adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Kuantitatif menggunakan data numerik yang dapat dihitung atau dianalisis secara statistik. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [1],
        explanation:
          'Kuantitatif menggunakan data numerik yang dapat dihitung atau dianalisis secara statistik. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-12',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kualitatif',
        stimulus:
          'Peneliti ingin memahami pengalaman siswa yang merasa kurang diterima dalam kelompok pertemanan. Ia melakukan wawancara terbuka dan meminta informan menceritakan pengalaman, perasaan, serta makna peristiwa yang dialami.',
        prompt:
          'Pendekatan penelitian yang paling sesuai untuk memahami pengalaman dan makna yang dirasakan informan adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Kualitatif memahami pengalaman dan makna melalui data deskriptif. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [3],
        explanation:
          'Kualitatif memahami pengalaman dan makna melalui data deskriptif. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-13',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Gabungan (Mixed Methods)',
        stimulus:
          'Survei kepuasan layanan sekolah menghasilkan skor penilaian. Peneliti kemudian mewawancarai beberapa siswa untuk memahami alasan di balik skor tersebut dan menggabungkan kedua hasil ketika menyusun kesimpulan.',
        prompt:
          'Rancangan penelitian yang menggabungkan skor survei dengan wawancara untuk memperoleh penjelasan lebih lengkap disebut ....',
        options: [
          'Metode gabungan mengintegrasikan data kuantitatif dan kualitatif. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [0],
        explanation:
          'Metode gabungan mengintegrasikan data kuantitatif dan kualitatif. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-14',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Penelitian mengenai kegiatan posyandu menggunakan wawancara dengan kader, pengamatan kegiatan, dan laporan bulanan yang sudah disimpan. Peneliti mencatat asal informasi agar dapat membedakan data lapangan dan dokumen terdahulu.',
        prompt:
          'Pengelompokan sumber informasi yang paling tepat untuk wawancara, pengamatan, dan laporan terdahulu adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Wawancara dan pengamatan langsung merupakan sumber primer; laporan terdahulu dapat menjadi sumber sekunder. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [2],
        explanation:
          'Wawancara dan pengamatan langsung merupakan sumber primer; laporan terdahulu dapat menjadi sumber sekunder. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-15',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Sumber Penelitian Sosial (Kredibilitas)',
        stimulus:
          'Seorang peneliti memakai artikel dan laporan lembaga untuk memahami perubahan pola migrasi. Ia memeriksa penulis, tahun terbit, metode pengumpulan data, dan kesesuaian isi dengan pertanyaan penelitiannya.',
        prompt:
          'Pertimbangan yang paling tepat ketika menilai kelayakan artikel dan laporan sebagai referensi penelitian adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Sumber perlu diperiksa kredibilitas, relevansi, penulis, dan waktu penerbitannya. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
        ],
        correctIndices: [4],
        explanation:
          'Sumber perlu diperiksa kredibilitas, relevansi, penulis, dan waktu penerbitannya. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-16',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Etika Penelitian (Informed Consent)',
        stimulus:
          'Informan penelitian menjelaskan pengalaman keluarga yang bersifat pribadi. Peneliti menerangkan tujuan wawancara, meminta persetujuan, dan menjelaskan bahwa identitas informan tidak akan dicantumkan dalam laporan.',
        prompt:
          'Prinsip etika penelitian yang diterapkan melalui penjelasan tujuan dan persetujuan sebelum wawancara disebut ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Informed consent adalah persetujuan sukarela setelah penjelasan penelitian diberikan. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [1],
        explanation:
          'Informed consent adalah persetujuan sukarela setelah penjelasan penelitian diberikan. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-17',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian (Objektivitas)',
        stimulus:
          'Seorang siswa memperoleh hasil wawancara yang berbeda dari dugaan awalnya. Ia tetap mencatat keterangan tersebut, memeriksa konteksnya, dan tidak mengubah data agar sesuai dengan pendapat pribadi.',
        prompt:
          'Sikap peneliti yang tetap menyajikan keterangan berbeda dari dugaan awal mencerminkan prinsip ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Objektivitas menuntut peneliti menyajikan data sesuai bukti, bukan dugaan pribadi. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [3],
        explanation:
          'Objektivitas menuntut peneliti menyajikan data sesuai bukti, bukan dugaan pribadi. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-18',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Rancangan Penelitian Sosial',
        stimulus:
          'Penelitian tentang kebiasaan membaca dilakukan dengan memilih responden dari beberapa kelas. Peneliti menentukan jumlah sampel, menyusun instrumen, dan menjelaskan prosedur pengumpulan data sebelum kegiatan dimulai.',
        prompt:
          'Penentuan jumlah responden, instrumen, dan prosedur sebelum pengumpulan data merupakan bagian dari ....',
        options: [
          'Rancangan penelitian memuat subjek, sampel, instrumen, dan prosedur. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [0],
        explanation:
          'Rancangan penelitian memuat subjek, sampel, instrumen, dan prosedur. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-19',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Triangulasi Sumber Data',
        stimulus:
          'Tim peneliti membandingkan hasil pengamatan dengan wawancara dan dokumen kegiatan. Ketika terdapat perbedaan informasi, mereka menelusuri sumbernya dan mengonfirmasi keterangan kepada pihak yang mengetahui peristiwa.',
        prompt:
          'Perbandingan berbagai sumber dan konfirmasi ketika ditemukan perbedaan informasi merupakan upaya ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Triangulasi membandingkan beberapa sumber atau teknik untuk memeriksa konsistensi informasi. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [2],
        explanation:
          'Triangulasi membandingkan beberapa sumber atau teknik untuk memeriksa konsistensi informasi. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-20',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Objek Kajian Sosiologi',
        stimulus:
          'Perubahan penggunaan transportasi umum berdampak pada kebiasaan warga bertemu di perjalanan. Peneliti ingin memahami bagaimana perubahan sarana transportasi memengaruhi pola interaksi dan hubungan antarpenduduk.',
        prompt:
          'Topik yang paling sesuai dengan objek kajian sosiologi pada fenomena transportasi dan pertemuan warga adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Sosiologi mengkaji perubahan pola interaksi dan hubungan sosial dalam masyarakat. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
        ],
        correctIndices: [4],
        explanation:
          'Sosiologi mengkaji perubahan pola interaksi dan hubungan sosial dalam masyarakat. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-21',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Kuantitatif',
        stimulus:
          'Kelompok peneliti ingin mengetahui hubungan antara lama penggunaan gawai dan frekuensi membaca buku. Mereka merumuskan variabel, menentukan indikator, dan mengumpulkan jawaban dalam bentuk data yang dapat dihitung.',
        prompt:
          'Pendekatan penelitian yang paling sesuai untuk menguji hubungan dua variabel melalui data terukur adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Kuantitatif sesuai untuk mengukur hubungan variabel menggunakan data numerik. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [1],
        explanation:
          'Kuantitatif sesuai untuk mengukur hubungan variabel menggunakan data numerik. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-22',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Teknik Pengumpulan Data (Wawancara Mendalam)',
        stimulus:
          'Penelitian tentang pengalaman pedagang pasar menghadapi perubahan lokasi berjualan memerlukan penjelasan mendalam. Peneliti memilih pedagang dengan pengalaman berbeda agar dapat memahami variasi cerita dan strategi mereka.',
        prompt:
          'Teknik yang paling sesuai untuk menggali cerita dan strategi pedagang secara mendalam adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Wawancara mendalam dapat menggali pengalaman dan strategi informan. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [3],
        explanation:
          'Wawancara mendalam dapat menggali pengalaman dan strategi informan. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-23',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Sekunder',
        stimulus:
          'Suatu penelitian memanfaatkan hasil sensus penduduk yang diterbitkan lembaga pemerintah beberapa tahun sebelumnya. Peneliti menggunakan data tersebut untuk membandingkan perubahan jumlah penduduk antarwilayah.',
        prompt:
          'Data sensus yang telah diterbitkan sebelum penelitian umumnya dikategorikan sebagai ....',
        options: [
          'Dokumen yang telah tersedia sebelum penelitian dapat menjadi sumber sekunder. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [0],
        explanation:
          'Dokumen yang telah tersedia sebelum penelitian dapat menjadi sumber sekunder. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-24',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Peneliti mengundang warga untuk mengikuti wawancara tentang pengalaman menerima bantuan sosial. Mereka diberi informasi mengenai tujuan, kerahasiaan data, dan hak untuk menghentikan partisipasi tanpa paksaan.',
        prompt:
          'Prinsip yang paling tepat ketika informan diberi hak menghentikan partisipasi dan mengetahui perlindungan data adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Etika penelitian menghormati persetujuan, privasi, dan hak informan. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [2],
        explanation:
          'Etika penelitian menghormati persetujuan, privasi, dan hak informan. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-25',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Fungsi Perencanaan Sosial',
        stimulus:
          'Di sebuah sekolah, hasil kajian menunjukkan siswa kesulitan mengikuti kegiatan ekstrakurikuler karena jadwal bertabrakan dengan kegiatan akademik. Sekolah menggunakan hasil tersebut untuk merancang ulang jadwal dan mekanisme pendaftaran.',
        prompt:
          'Pemanfaatan hasil kajian untuk memperbaiki jadwal dan akses kegiatan sekolah menunjukkan penerapan fungsi ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Perencanaan sosial menggunakan hasil kajian untuk merancang program yang lebih sesuai. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
        ],
        correctIndices: [4],
        explanation:
          'Perencanaan sosial menggunakan hasil kajian untuk merancang program yang lebih sesuai. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-26',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Kajian Perubahan Pola Komunikasi',
        stimulus:
          'Penelitian menemukan bahwa sebagian warga memanfaatkan grup pesan untuk mengatur kegiatan lingkungan. Peneliti membandingkan pola komunikasi digital dengan pertemuan langsung untuk menjelaskan perubahan koordinasi warga.',
        prompt:
          'Fokus kajian yang paling tepat ketika peneliti membandingkan komunikasi digital dan pertemuan langsung warga adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Sosiologi mengkaji perubahan pola komunikasi dan interaksi masyarakat. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Mengumpulkan informasi hanya untuk kepentingan arsip tanpa menghubungkannya dengan pemahaman fenomena atau penyusunan keputusan sosial.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [1],
        explanation:
          'Sosiologi mengkaji perubahan pola komunikasi dan interaksi masyarakat. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      {
        id: 'x3-pg-27',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Cabang Sosiologi (Sosiologi Keluarga)',
        stimulus:
          'Sebuah tim mengkaji perubahan hubungan antargenerasi setelah sebagian anggota keluarga bekerja di luar daerah. Mereka mengumpulkan cerita dari orang tua dan remaja serta mengamati cara keluarga menjaga komunikasi.',
        prompt:
          'Cabang sosiologi yang paling sesuai untuk menelaah hubungan antaranggota rumah tangga dan perubahan komunikasi keluarga adalah ....',
        options: [
          'Menggunakan data dan penjelasan sosial untuk memahami kebutuhan masyarakat serta menyusun tindakan yang sesuai dengan keadaan kelompok terkait.',
          'Mengutamakan pendapat pribadi sebagai dasar keputusan tanpa memeriksa fakta, pengalaman, dan kondisi sosial kelompok yang sedang dikaji.',
          'Menetapkan aturan yang sama bagi seluruh warga tanpa mempertimbangkan perbedaan kebutuhan, latar belakang, dan situasi kehidupan masyarakat.',
          'Sosiologi keluarga membahas hubungan, peran, pengasuhan, dan komunikasi rumah tangga. Penjelasan tersebut sesuai dengan fokus dan tujuan kajian yang disajikan dalam kasus.',
          'Memberikan penilaian moral terhadap kelompok tertentu sebelum menelusuri penyebab dan konteks perilaku sosial yang sedang berlangsung.',
        ],
        correctIndices: [3],
        explanation:
          'Sosiologi keluarga membahas hubungan, peran, pengasuhan, dan komunikasi rumah tangga. (Sumber rujukan: Bab 1 Kajian Ilmu Sosiologi / Bab 2 Penelitian Sosial dalam Perspektif Sosiologi).',
      },
      // --- PGK 5 Soal ---
      {
        id: 'x3-pgk-1',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Dalam mengkaji perubahan penggunaan ruang publik, peneliti melakukan pengamatan, membaca penelitian terdahulu, dan menyusun penjelasan tanpa memberi cap baik atau buruk kepada warga. Kesimpulan disusun berdasarkan pola yang ditemukan selama penelitian berlangsung.',
        prompt:
          'Karakteristik ilmu sosiologi yang sesuai dengan kegiatan tersebut meliputi ....',
        options: [
          'Empiris, karena penjelasan berangkat dari pengamatan terhadap kenyataan sosial yang ditemukan di lapangan.',
          'Teoretis, karena peneliti menyusun hubungan antarfakta untuk menjelaskan pola fenomena sosial yang dikaji.',
          'Kumulatif, karena peneliti menggunakan kajian terdahulu sebagai dasar pengembangan pemahaman yang lebih lanjut.',
          'Nonetis, karena peneliti berusaha menjelaskan fenomena tanpa menghakimi kelompok yang diamati.',
          'Spekulatif, karena peneliti mengutamakan dugaan pribadi dibandingkan bukti dan informasi yang dapat diperiksa.',
        ],
        correctIndices: [0, 1, 2, 3],
        explanation:
          'Empiris, teoretis, kumulatif, dan nonetis merupakan karakteristik sosiologi. Spekulatif tanpa bukti bukan karakteristik ilmiah.',
      },
      {
        id: 'x3-pgk-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi dalam Mengkaji Masyarakat',
        stimulus:
          'Pemerintah daerah mengkaji masalah anak putus sekolah melalui data pendidikan, wawancara keluarga, dan diskusi dengan sekolah. Hasilnya dipakai untuk merancang bantuan, melaksanakan pendampingan, dan menilai perubahan setelah program berjalan.',
        prompt:
          'Fungsi sosiologi yang dapat diterapkan dalam kegiatan tersebut adalah ....',
        options: [
          'Penelitian sosial untuk mengumpulkan dan menganalisis informasi tentang penyebab anak putus sekolah.',
          'Perencanaan sosial untuk menyusun program berdasarkan kebutuhan dan kondisi keluarga serta peserta didik.',
          'Pembangunan sosial untuk mendukung pelaksanaan program yang meningkatkan kesempatan dan kesejahteraan masyarakat.',
          'Pemecahan masalah sosial untuk mengenali hambatan dan merumuskan langkah penanganan yang sesuai.',
          'Penghakiman sosial untuk menetapkan bahwa seluruh keluarga harus disalahkan tanpa memeriksa kondisi yang dialami.',
        ],
        correctIndices: [0, 1, 2, 3],
        explanation:
          'Keempat fungsi tersebut mendukung pemahaman, perencanaan, pelaksanaan, dan penanganan persoalan. Penghakiman bukan fungsi sosiologi.',
      },
      {
        id: 'x3-pgk-3',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Rancangan dan Metode Penelitian Sosial',
        stimulus:
          'Peneliti mengukur kebiasaan membaca siswa melalui kuesioner, kemudian mewawancarai sebagian siswa untuk memahami alasan memilih bacaan. Hasil angka dan cerita dibandingkan agar kesimpulan tidak hanya menunjukkan jumlah, tetapi juga pengalaman siswa.',
        prompt:
          'Pernyataan yang tepat tentang rancangan penelitian tersebut adalah ....',
        options: [
          'Kuesioner dapat menghasilkan data kuantitatif apabila jawaban diolah menjadi angka atau kategori terukur.',
          'Wawancara dapat menghasilkan data kualitatif berupa pengalaman, pendapat, dan alasan siswa.',
          'Penggabungan kedua jenis data dapat disebut metode gabungan atau mixed methods.',
          'Metode gabungan mengharuskan peneliti mengabaikan salah satu jenis data ketika hasil keduanya berbeda.',
          'Pemilihan metode perlu mempertimbangkan tujuan penelitian dan informasi yang ingin diperoleh.',
        ],
        correctIndices: [0, 1, 2, 4],
        explanation:
          'Kuesioner terukur, wawancara deskriptif, dan integrasi keduanya menunjukkan mixed methods serta kesesuaian pemilihan metode terhadap tujuan penelitian. Data yang berbeda perlu dianalisis, bukan diabaikan.',
      },
      {
        id: 'x3-pgk-4',
        type: 'PGK',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber dan Etika Penelitian Sosial',
        stimulus:
          'Penelitian tentang kegiatan warga menggunakan wawancara ketua lingkungan, pengamatan kerja bakti, serta laporan kegiatan tahun sebelumnya. Peneliti membandingkan informasi dan tidak menampilkan nama informan yang meminta identitasnya dilindungi.',
        prompt:
          'Pernyataan yang benar mengenai sumber dan etika penelitian tersebut adalah ....',
        options: [
          'Wawancara langsung dapat menjadi sumber primer karena informasi diperoleh dari informan yang terlibat.',
          'Pengamatan kegiatan secara langsung dapat menjadi sumber primer dalam penelitian sosial.',
          'Laporan kegiatan terdahulu dapat menjadi sumber sekunder karena telah tersedia sebelum penelitian.',
          'Identitas informan boleh dipublikasikan tanpa izin apabila laporan disusun untuk kepentingan pendidikan.',
          'Membandingkan sumber dapat membantu memeriksa konsistensi informasi sebelum kesimpulan dibuat.',
        ],
        correctIndices: [0, 1, 2, 4],
        explanation:
          'Wawancara dan pengamatan langsung merupakan sumber primer; laporan terdahulu sumber sekunder. Identitas harus dilindungi dan sumber dapat dibandingkan.',
      },
      {
        id: 'x3-pgk-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Informan diminta menceritakan pengalaman menerima layanan publik. Peneliti menjelaskan tujuan, meminta persetujuan, memberi kesempatan menolak pertanyaan tertentu, menyamarkan identitas, dan menyajikan jawaban sesuai data.',
        prompt:
          'Prinsip etika penelitian yang tercermin dalam kegiatan tersebut meliputi ....',
        options: [
          'Persetujuan sukarela setelah informan menerima penjelasan yang cukup mengenai penelitian.',
          'Perlindungan kerahasiaan identitas dan informasi pribadi informan sesuai kesepakatan.',
          'Penghormatan terhadap hak informan untuk menolak pertanyaan atau menghentikan partisipasi.',
          'Pengubahan jawaban informan agar hasil penelitian sesuai dengan harapan peneliti.',
          'Kejujuran dalam menyajikan data tanpa merekayasa isi jawaban yang telah diperoleh.',
        ],
        correctIndices: [0, 1, 2, 4],
        explanation:
          'Etika penelitian meliputi persetujuan, kerahasiaan, penghormatan hak, dan kejujuran. Mengubah jawaban merupakan pelanggaran.',
      },
      // --- Benar/Salah 5 Soal ---
      {
        id: 'x3-bs-1',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Karakteristik Ilmu Sosiologi',
        stimulus:
          'Perubahan sosial dapat memengaruhi pekerjaan, hubungan, dan pola kehidupan masyarakat. Sosiologi berkembang untuk memahami perubahan tersebut secara ilmiah. Kajian sosiologi menggunakan fakta, konsep, dan penjelasan yang dapat diperiksa. Pemahaman mengenai karakteristik ilmu membantu peneliti menyusun kesimpulan secara bertanggung jawab.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Sosiologi berkembang sebagai ilmu untuk memahami perubahan dan persoalan masyarakat secara sistematis.',
          'Karakteristik empiris mengharuskan penjelasan didasarkan pada fakta yang dapat diamati.',
          'Karakteristik nonetis berarti peneliti harus memberikan penilaian moral terhadap kelompok yang sedang dikaji.',
          'Karakteristik kumulatif menunjukkan bahwa teori dapat dikembangkan dengan mempertimbangkan kajian terdahulu.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          'Pernyataan ketiga salah karena nonetis berarti tidak menghakimi fenomena; tiga pernyataan lain sesuai konsep.',
      },
      {
        id: 'x3-bs-2',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 1 – Objek dan Fungsi Sosiologi',
        stimulus:
          'Kajian sosiologi dapat digunakan untuk memahami hubungan sosial dalam berbagai lingkungan. Hasil kajian juga dapat membantu lembaga menyusun program sesuai kebutuhan masyarakat. Sebelum mengambil keputusan, data mengenai kondisi dan potensi kelompok perlu diperiksa. Langkah tersebut membantu kebijakan menjadi lebih tepat sasaran.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Interaksi dan hubungan antarkelompok merupakan bagian dari objek kajian sosiologi.',
          'Perencanaan sosial menggunakan informasi kebutuhan masyarakat untuk menyusun program.',
          'Pembangunan sosial sebaiknya mengabaikan potensi warga agar keputusan dapat dibuat lebih cepat.',
          'Pemecahan masalah sosial perlu mengidentifikasi penyebab sebelum menentukan langkah penanganan.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          'Pernyataan ketiga salah karena pembangunan perlu mempertimbangkan potensi masyarakat; lainnya benar.',
      },
      {
        id: 'x3-bs-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Metode Penelitian Sosial',
        stimulus:
          'Penelitian sosial membutuhkan pendekatan yang sesuai dengan tujuan. Data angka dapat digunakan untuk mengukur kecenderungan, sedangkan uraian pengalaman membantu memahami makna. Peneliti juga dapat menggabungkan keduanya dalam satu rancangan. Setiap pendekatan memerlukan pengumpulan dan analisis data yang terencana.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Metode kuantitatif dapat menggunakan data angka yang dianalisis melalui perhitungan.',
          'Metode kualitatif dapat menggali pengalaman dan pandangan informan secara mendalam.',
          'Metode gabungan hanya menggunakan data angka dan tidak dapat melibatkan wawancara.',
          'Tujuan penelitian menjadi salah satu pertimbangan penting dalam memilih metode.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          'Pernyataan ketiga salah karena metode gabungan mengintegrasikan data kuantitatif dan kualitatif.',
      },
      {
        id: 'x3-bs-4',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Bab 2 – Sumber Penelitian Sosial',
        stimulus:
          'Informasi penelitian dapat diperoleh langsung dari lapangan atau melalui dokumen yang telah tersedia. Peneliti perlu mencatat asal informasi dan memeriksa relevansinya. Beberapa sumber dapat dibandingkan untuk melihat kesesuaian keterangan. Penggunaan sumber yang tepat mendukung kualitas kesimpulan.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Wawancara langsung dapat menjadi sumber primer dalam penelitian sosial.',
          'Dokumen yang telah diterbitkan sebelum penelitian dapat menjadi sumber sekunder.',
          'Semua informasi dari internet otomatis merupakan sumber primer tanpa melihat asalnya.',
          'Perbandingan sumber dapat membantu peneliti memeriksa konsistensi informasi.',
        ],
        correctIndices: [1, 1, 0, 1],
        explanation:
          'Pernyataan ketiga salah karena sumber internet dapat berupa primer atau sekunder bergantung asal dan sifat informasinya.',
      },
      {
        id: 'x3-bs-5',
        type: 'BS',
        cognitiveLevel: 'C5',
        topic: 'Bab 2 – Etika Penelitian Sosial',
        stimulus:
          'Penelitian yang melibatkan manusia perlu memperhatikan hak dan kenyamanan informan. Peneliti menjelaskan tujuan dan proses sebelum meminta persetujuan. Informasi pribadi perlu dilindungi sesuai kesepakatan. Hasil penelitian disajikan berdasarkan data yang diperoleh tanpa rekayasa.',
        prompt: 'Tentukan Benar atau Salah untuk setiap pernyataan berikut.',
        options: [
          'Persetujuan informan sebaiknya diperoleh setelah penjelasan tujuan dan prosedur penelitian.',
          'Identitas informan boleh disebarkan tanpa izin jika hasil penelitian dianggap menarik.',
          'Peneliti perlu menjaga kerahasiaan informasi pribadi yang diberikan informan.',
          'Peneliti harus menyajikan hasil sesuai data dan tidak merekayasa jawaban.',
        ],
        correctIndices: [1, 0, 1, 1],
        explanation:
          'Pernyataan kedua salah karena identitas dan data pribadi harus dilindungi sesuai persetujuan.',
      },
      // --- Uraian 1-3 dikonversi ke Pilihan Ganda Analitis 5 Opsi (1+ paragraf per opsi) ---
      {
        id: 'x3-pg-38',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Analisis Kebutuhan & Karakteristik Sosiologi (Analitis)',
        stimulus:
          'Perubahan teknologi, pertumbuhan kota, dan pergeseran pekerjaan dapat mengubah cara masyarakat berhubungan. Fenomena tersebut tidak selalu memiliki dampak yang sama bagi setiap kelompok. Sosiologi menyediakan cara ilmiah untuk memahami perubahan dan hubungan sosial yang menyertainya. Kajian tersebut perlu didasarkan pada bukti dan penjelasan yang sistematis.',
        prompt:
          'Analisislah mengapa sosiologi diperlukan untuk memahami perubahan masyarakat modern, kemudian jelaskan empat karakteristik sosiologi beserta contoh penerapannya dalam mengkaji perubahan interaksi warga akibat teknologi digital!',
        options: [
          'Sosiologi diperlukan agar seluruh kelompok masyarakat perkotaan mengikuti cara berkomunikasi yang seragam tanpa memedulikan perbedaan latar belakang pekerjaan. Dalam mengkaji perubahan interaksi akibat teknologi digital, peneliti menerapkan empat karakteristik berupa sifat spekulatif untuk menduga perilaku warganet, sifat normatif guna melarang penggunaan gawai di ruang publik, sifat statis yang menolak pembaruan teori dari kajian terdahulu, serta sifat etis agar dapat menegur kelompok warga yang kurang bersosialisasi langsung.',
          'Sosiologi diperlukan untuk memahami perubahan pola hubungan, perbedaan dampak antarkelompok, dan persoalan sosial masyarakat modern secara ilmiah dan sistematis, bukan sekadar dugaan pribadi. Dalam mengkaji perubahan interaksi warga akibat teknologi digital, keempat karakteristik sosiologi diterapkan secara utuh: empiris melalui pengamatan nyata dan pengumpulan data lapangan frekuensi interaksi warga; teoretis dengan menyusun hubungan logis antarfakta antara penggunaan aplikasi digital dan perubahan koordinasi sosial; kumulatif dengan mengembangkan pemahaman berdasarkan teori serta riset terdahulu; serta nonetis dengan menjelaskan perubahan sosial secara objektif tanpa menghakimi baik-buruknya kelompok yang diteliti.',
          'Keberadaan sosiologi dalam masyarakat modern bertujuan menggantikan peran lembaga teknologi dalam merancang jaringan komunikasi antarkota. Ketika diterapkan pada isu digitalisasi, karakteristik empiris cukup mengandalkan cerita populer tanpa pencatatan sistematis, karakteristik teoretis menetapkan aturan hukum bagi pengguna internet, karakteristik kumulatif membuang seluruh referensi sebelum tahun 2020, dan karakteristik nonetis membebaskan peneliti menyusun kesimpulan tanpa bukti lapangan.',
          'Sosiologi dibutuhkan semata-mata untuk menghitung keuntungan ekonomi perusahaan penyedia layanan digital seiring pertumbuhan kota dan pergeseran pekerjaan. Penerapan karakteristiknya memosisikan empiris sebagai pengumpulan data penjualan perangkat saja, teoretis sebagai penentuan harga layanan komunikasi, kumulatif sebagai penggabungan data tanpa konsep ilmiah, dan nonetis sebagai pembelaan mutlak terhadap dampak negatif media sosial.',
          'Ilmu sosiologi berperan menghambat pertumbuhan wilayah perkotaan agar pergeseran pekerjaan tidak mengganggu interaksi tradisional warga. Dalam studinya terhadap teknologi digital, karakteristik empiris diartikan sebagai penilaian subjektif tokoh setempat, karakteristik teoretis dijalankan tanpa menghubungkan data lapangan dengan konsep interaksi, karakteristik kumulatif melarang pengujian ulang terhadap penelitian lama, dan karakteristik nonetis mengarahkan peneliti menghakimi kelompok usia tertentu.',
        ],
        correctIndices: [1],
        explanation:
          'Sosiologi diperlukan untuk mengkaji perubahan dan dampak diferensial masyarakat modern secara ilmiah melalui empat karakteristik utama: empiris (data lapangan), teoretis (hubungan logis antarfakta), kumulatif (pengembangan dari teori terdahulu), dan nonetis (penjelasan objektif tanpa menghakimi moral).',
      },
      {
        id: 'x3-pg-39',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Bab 1 – Fungsi Sosiologi pada Program Penanganan Pengangguran (Analitis)',
        stimulus:
          'Sebuah wilayah mengalami peningkatan jumlah keluarga yang kesulitan memperoleh pekerjaan tetap. Pemerintah memiliki rencana pelatihan keterampilan, tetapi belum mengetahui kebutuhan dan kemampuan setiap kelompok warga. Sebagian penduduk memiliki keterampilan usaha, sementara sebagian lain membutuhkan pelatihan dasar. Pemerintah ingin merancang program yang sesuai dan mengevaluasi hasilnya.',
        prompt:
          'Analisislah bagaimana fungsi perencanaan sosial, pembangunan sosial, pemecahan masalah sosial, dan penelitian sosial dapat diterapkan secara terpadu untuk merancang serta mengevaluasi program penanganan pengangguran di wilayah tersebut!',
        options: [
          'Pemerintah wilayah dapat langsung menjalankan fungsi pembangunan sosial dengan memberikan jenis pelatihan yang sama kepada seluruh penduduk tanpa memilah antara warga yang sudah punya keterampilan usaha dan yang butuh pelatihan dasar. Fungsi penelitian sosial dan perencanaan sosial cukup dilewati agar anggaran segera cair, sementara fungsi pemecahan masalah sosial dijalankan hanya dengan mencatat keluhan keluarga tanpa menindaklanjuti dengan pendampingan kerja.',
          'Dalam kasus pengangguran tersebut, fungsi penelitian sosial terbatas pada penghitungan jumlah warga yang berhasil membuka usaha saja setelah program berakhir. Fungsi perencanaan sosial menyusun program berdasarkan perkiraan pejabat setempat tanpa survei kebutuhan warga, fungsi pembangunan sosial menyerahkan pengelolaan pelatihan sepenuhnya kepada pihak luar tanpa memanfaatkan potensi lokal, dan fungsi pemecahan masalah sosial menyalahkan rendahnya motivasi warga sebagai penyebab tunggal.',
          'Penerapan ilmu sosiologi sebaiknya mengandalkan fungsi pemecahan masalah sosial berupa penyaluran bantuan tunai jangka pendek agar keluarga terdampak tidak lagi mengeluhkan ketiadaan pekerjaan tetap. Fungsi perencanaan sosial kemudian hanya menetapkan kuota peserta secara acak, fungsi pembangunan sosial meniadakan pelatihan keterampilan dasar karena dianggap lambat, dan fungsi penelitian sosial hanya menggunakan data sensus lama tanpa evaluasi pascaprogram.',
          'Keempat fungsi sosiologi saling melengkapi dalam merancang hingga mengevaluasi program: melalui penelitian sosial, pemerintah mengumpulkan dan menganalisis data awal kondisi warga sekaligus mengevaluasi capaian program setelah berjalan; melalui perencanaan sosial, data jumlah pengangguran, tingkat pendidikan, dan pemetaan keterampilan warga digunakan untuk merancang pelatihan berjenjang (dasar dan pengembangan usaha); melalui pembangunan sosial, potensi warga yang telah memiliki bakat usaha maupun membutuhkan pendampingan diberdayakan secara tepat; serta melalui pemecahan masalah sosial, hambatan lapangan diidentifikasi untuk menyusun solusi kerja yang sesuai kondisi riil masyarakat.',
          'Keempat fungsi sosiologi difokuskan terutama untuk memindahkan seluruh warga yang tidak memiliki pekerjaan tetap ke wilayah lain agar angka pengangguran daerah turun cepat. Fungsi penelitian sosial dan perencanaan sosial hanya mencatat daftar nama penerima bantuan, fungsi pembangunan sosial diarahkan pada proyek infrastruktur tanpa pelatihan tenaga kerja, dan fungsi pemecahan masalah sosial mengabaikan perbedaan keterampilan antara dua kelompok warga tersebut.',
        ],
        correctIndices: [3],
        explanation:
          'Penelitian sosial menyediakan data dasar dan evaluasi program; perencanaan sosial menyusun program sesuai variasi keterampilan warga; pembangunan sosial memberdayakan potensi ekonomi masyarakat; dan pemecahan masalah sosial mengidentifikasi akar hambatan serta solusinya.',
      },
      {
        id: 'x3-pg-40',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Bab 2 – Metode, Sumber & Etika Penelitian Perpustakaan Sekolah (Analitis)',
        stimulus:
          'Tim siswa meneliti penggunaan layanan perpustakaan sekolah. Mereka mengumpulkan angket mengenai frekuensi kunjungan, mewawancarai beberapa siswa tentang pengalaman membaca, dan memeriksa laporan kunjungan yang telah tersedia. Sebelum wawancara, siswa diberi penjelasan mengenai tujuan penelitian. Tim berencana menyamarkan identitas informan dan menyampaikan hasil sesuai data.',
        prompt:
          'Uraikan rancangan analitis yang paling tepat mengenai metode penelitian, klasifikasi sumber informasi, serta prinsip etika yang wajib diterapkan tim siswa dalam penelitian tersebut!',
        options: [
          'Tim siswa menggunakan metode kuantitatif tunggal karena frekuensi kunjungan diukur melalui angket angka, sedangkan pengalaman membaca dari wawancara tidak dimasukkan ke dalam analisis laporan. Dalam klasifikasi sumber, laporan kunjungan tahun sebelumnya menjadi sumber primer karena tersimpan resmi di perpustakaan, sementara jawaban angket dan wawancara dikategorikan sumber sekunder; prinsip etika cukup dipenuhi dengan menulis nama panggilan siswa tanpa meminta persetujuan sukarela.',
          'Penelitian ini menerapkan metode gabungan (Mixed Methods) karena memadukan data kuantitatif berupa frekuensi kunjungan dari angket dengan data kualitatif mengenai pengalaman membaca siswa dari wawancara sehingga hasilnya saling melengkapi. Jawaban angket dan hasil wawancara langsung merupakan sumber primer dari responden, sedangkan laporan kunjungan perpustakaan yang sudah tersedia sebelumnya diklasifikasikan sebagai sumber sekunder; dalam pelaksanaannya, tim siswa wajib menerapkan etika penelitian berupa penjelasan tujuan sebelum pengumpulan data, perolehan persetujuan sukarela (informed consent), penyamaran identitas informan, penghormatan hak menolak pertanyaan, serta penyajian laporan secara jujur sesuai data lapangan.',
          'Tim siswa menerapkan metode kualitatif penuh karena fokus utamanya membaca laporan kunjungan perpustakaan dan berdiskusi santai dengan pengunjung. Data angket diperlakukan sebagai sumber sekunder yang dapat diabaikan apabila berbeda dengan isi wawancara, sedangkan laporan kunjungan dianggap sumber primer; etika penelitian membolehkan tim mempublikasikan identitas siswa yang jarang berkunjung ke perpustakaan sebagai bahan evaluasi kedisiplinan kelas.',
          'Rancangan tim siswa termasuk penelitian historis karena memanfaatkan catatan kunjungan lama untuk membandingkan peraturan perpustakaan antarperiode. Seluruh informasi dari angket, wawancara, maupun laporan terdahulu digabungkan sebagai sumber primer tanpa membedakan asalnya, dan prinsip etika penelitian hanya menuntut tim menyamarkan nama guru pengelola tanpa perlu menjelaskan tujuan penelitian kepada siswa responden.',
          'Tim siswa menggunakan metode gabungan dengan mewajibkan hasil wawancara diubah agar sejalan dengan angka frekuensi kunjungan pada laporan lama. Angket ditetapkan sebagai sumber sekunder karena hanya memuat pilihan tertutup, wawancara dihentikan jika informan enggan menjawab seluruh pertanyaan, dan laporan akhir boleh menyesuaikan data tertentu demi menjaga citra positif layanan perpustakaan sekolah.',
        ],
        correctIndices: [1],
        explanation:
          'Menggabungkan angket frekuensi kunjungan (kuantitatif) dan wawancara pengalaman membaca (kualitatif) adalah metode gabungan (Mixed Methods). Angket dan wawancara merupakan sumber primer, laporan kunjungan terdahulu adalah sumber sekunder, dan etika penelitian mencakup penjelasan tujuan, informed consent, kerahasiaan identitas, penghormatan hak informan, serta kejujuran penyajian data.',
      },
    ],
  },
];
