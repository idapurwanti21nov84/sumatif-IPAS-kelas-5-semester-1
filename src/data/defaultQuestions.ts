import { Question } from '../types';
import imgSiklusAir from '../assets/images/siklus_air_diagram_1796187169957.jpg';
import imgHutanLebatGundul from '../assets/images/hutan_lebat_gundul_1796187170948.jpg';
import imgPenjernihanAir from '../assets/images/penjernihan_air_sederhana_1796187171013.jpg';
import imgBioporiPanenHujan from '../assets/images/biopori_panen_hujan_1796187173086.jpg';
import imgRantaiMakanan from '../assets/images/ekosistem_rantai_makanan_1796187173313.jpg';
import imgPeranManusia from '../assets/images/peran_manusia_ekosistem_1796187173352.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // PILIHAN GANDA (30 SOAL: No. 1 - 30)
  // =========================================================================

  // --- LINGKUP MATERI 1: SIKLUS AIR SERTA FAKTOR-FAKTOR YANG MEMPENGARUHI (No. 1 - 10) ---
  {
    id: 1,
    type: 'pg',
    topic: 'Siklus Air (Tahapan Proses)',
    difficulty: 'Mudah',
    imageUrl: imgSiklusAir,
    imageCaption: 'Gambar 1. Diagram proses siklus air di alam (Evaporasi, Transpirasi, Kondensasi, Presipitasi, dan Infiltrasi).',
    text: 'Perhatikan gambar diagram siklus air di atas! Proses perubahan wujud uap air di atmosfer menjadi titik-titik air yang berkumpul membentuk awan ditunjukkan oleh tahap...',
    options: [
      { id: 'A', text: 'Evaporasi' },
      { id: 'B', text: 'Transpirasi' },
      { id: 'C', text: 'Kondensasi' },
      { id: 'D', text: 'Infiltrasi' },
    ],
    correctAnswer: 'C',
    explanation:
      'Berdasarkan diagram siklus air:\n• Evaporasi: penguapan air dari laut/danau akibat panas matahari.\n• Transpirasi: penguapan air melalui daun tumbuhan.\n• Kondensasi: pendinginan uap air di atmosfer menjadi titik air pembentuk awan.\n• Presipitasi: turunnya air hujan ke bumi.\n• Infiltrasi: meresapnya air hujan ke dalam pori-pori tanah.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Siklus Air (Evaporasi & Transpirasi)',
    difficulty: 'Mudah',
    text: 'Pada siang hari yang terik, air dari permukaan sungai, danau, dan laut mengalami penguapan menuju udara. Sumber energi utama yang menggerakkan proses penguapan dalam siklus air tersebut adalah...',
    options: [
      { id: 'A', text: 'Gaya tarik bulan' },
      { id: 'B', text: 'Panas matahari' },
      { id: 'C', text: 'Rotasi bumi' },
      { id: 'D', text: 'Gelombang laut' },
    ],
    correctAnswer: 'B',
    explanation:
      'Energi panas matahari memanaskan air di permukaan bumi (laut, sungai, danau) serta memicu penguapan dari tumbuhan (transpirasi), sehingga siklus air dapat terus berputar sepanjang waktu.',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Siklus Air (Presipitasi)',
    difficulty: 'Mudah',
    text: 'Ketika butiran air di dalam awan sudah semakin berat dan tidak mampu lagi ditahan oleh udara, butiran tersebut akan jatuh ke permukaan bumi sebagai hujan. Peristiwa ini dalam siklus air dikenal dengan istilah...',
    options: [
      { id: 'A', text: 'Presipitasi' },
      { id: 'B', text: 'Evaporasi' },
      { id: 'C', text: 'Infiltrasi' },
      { id: 'D', text: 'Kondensasi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Presipitasi adalah proses jatuhnya titik-titik air (atau es/salju di daerah dingin) dari awan menuju permukaan bumi karena gaya gravitasi ketika awan sudah jenuh.',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Siklus Air (Infiltrasi & Air Tanah)',
    difficulty: 'Sedang',
    text: 'Air hujan yang jatuh ke permukaan tanah tidak semuanya mengalir di permukaan menuju sungai, sebagian akan masuk ke dalam celah dan pori-pori tanah menjadi cadangan air tanah. Proses penyerapan air ke dalam tanah tersebut disebut...',
    options: [
      { id: 'A', text: 'Limpasan permukaan' },
      { id: 'B', text: 'Transpirasi' },
      { id: 'C', text: 'Infiltrasi' },
      { id: 'D', text: 'Sublimasi' },
    ],
    correctAnswer: 'C',
    explanation:
      'Infiltrasi adalah proses meresapnya air hujan ke dalam tanah melalui pori-pori tanah dan akar tumbuhan, sehingga membentuk cadangan air tanah (akuifer) yang mengisi sumur dan mata air.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Faktor yang Mempengaruhi Siklus Air (Tutupan Hutan)',
    difficulty: 'Sedang',
    imageUrl: imgHutanLebatGundul,
    imageCaption: 'Gambar 2. Perbandingan kondisi hutan lebat (kiri) dan lereng gundul akibat penebangan (kanan) saat turun hujan.',
    text: 'Amati kedua kondisi lingkungan pada gambar di atas! Jika hutan di daerah perbukitan ditebang secara liar seperti pada gambar bagian kanan, dampak utama yang terjadi pada siklus air adalah...',
    options: [
      { id: 'A', text: 'Proses infiltrasi meningkat sehingga cadangan air tanah bertambah' },
      { id: 'B', text: 'Daya serap tanah berkurang sehingga memicu banjir saat hujan dan kekeringan saat kemarau' },
      { id: 'C', text: 'Proses transpirasi dari pepohonan meningkat drastis membentuk lebih banyak hujan' },
      { id: 'D', text: 'Air hujan langsung berubah menjadi uap sebelum menyentuh tanah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Akar pepohonan membantu menahan dan meresapkan air hujan ke dalam tanah (infiltrasi). Jika hutan gundul, air hujan tidak terserap, langsung mengalir deras di permukaan (limpasan) membawa tanah sehingga memicu banjir/longsor saat hujan dan kekurangan air tanah saat kemarau.',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Faktor yang Mempengaruhi Siklus Air (Pembangunan & Betonisasi)',
    difficulty: 'Sedang',
    text: 'Di kawasan perkotaan yang padat, banyak lahan tanah terbuka ditutup dengan aspal dan beton untuk jalan serta bangunan. Bagaimana pengaruh penutupan permukaan tanah dengan beton terhadap siklus air?',
    options: [
      { id: 'A', text: 'Mempercepat proses infiltrasi air hujan menuju sumur warga' },
      { id: 'B', text: 'Menghambat peresapan air hujan ke dalam tanah sehingga genangan meningkat' },
      { id: 'C', text: 'Menambah jumlah uap air yang dihasilkan oleh transpirasi tumbuhan' },
      { id: 'D', text: 'Menghentikan proses penguapan air dari permukaan laut' },
    ],
    correctAnswer: 'B',
    explanation:
      'Aspal dan beton bersifat kedap air sehingga menutup pori-pori tanah. Akibatnya, air hujan sulit meresap (infiltrasi terhambat), menyebabkan genangan atau banjir di permukaan dan berkurangnya cadangan air tanah.',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Faktor yang Mempengaruhi Siklus Air (Suhu & Angin)',
    difficulty: 'Sukar',
    text: 'Pada musim kemarau panjang, suhu udara menjadi lebih panas dan angin bertiup kencang di atas wilayah waduk. Faktor cuaca tersebut akan memengaruhi siklus air lokal dengan cara...',
    options: [
      { id: 'A', text: 'Memperlambat penguapan sehingga air waduk selalu penuh' },
      { id: 'B', text: 'Mempercepat laju evaporasi sehingga volume air permukaan cepat menyusut' },
      { id: 'C', text: 'Mengubah seluruh air waduk langsung menjadi tanah liat' },
      { id: 'D', text: 'Meningkatkan proses infiltrasi tanpa adanya hujan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Suhu udara yang tinggi dan hembusan angin yang kencang mempercepat penguapan (evaporasi) dari permukaan air terbuka seperti waduk dan sungai. Jika tidak diimbangi hujan, persediaan air waduk cepat menyusut.',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Siklus Air (Peran Transpirasi Tumbuhan)',
    difficulty: 'Mudah',
    text: 'Selain penguapan dari laut dan sungai, tumbuhan hijau juga melepaskan uap air ke udara melalui stomata (mulut daun) pada siang hari. Peran penting proses transpirasi tersebut bagi siklus air adalah...',
    options: [
      { id: 'A', text: 'Menambah pasokan uap air di atmosfer untuk pembentukan awan hujan' },
      { id: 'B', text: 'Menahan seluruh air hujan di awan agar tidak pernah turun ke bumi' },
      { id: 'C', text: 'Mengubah air tawar di sungai menjadi air asin seperti di lautan' },
      { id: 'D', text: 'Menghentikan aliran air tanah menuju akar tumbuhan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Transpirasi dari pepohonan dan tumbuhan hijau turut menyumbangkan uap air ke udara sehingga menjaga kelembapan atmosfer dan membantu terbentuknya awan hujan.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Faktor yang Mempengaruhi Siklus Air (Terasering Lahan Miring)',
    difficulty: 'Sedang',
    text: 'Petani di daerah perbukitan membuat lahan pertanian bertingkat-tingkat yang disebut terasering (sengkedan). Tujuan utama pembuatan terasering berkaitan dengan siklus air adalah...',
    options: [
      { id: 'A', text: 'Mempercepat aliran air hujan supaya segera membawa lumpur ke sungai' },
      { id: 'B', text: 'Memperlambat aliran permukaan sehingga air hujan lebih banyak meresap ke tanah dan mencegah erosi' },
      { id: 'C', text: 'Menghalangi cahaya matahari mengenai daun tanaman padi di lereng bukit' },
      { id: 'D', text: 'Mencegah terjadinya proses kondensasi di daerah pegunungan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Terasering menahan kecepatan aliran air hujan di lereng yang curam sehingga air sempat meresap ke dalam tanah (meningkatkan infiltrasi) dan mengurangi pengikisan tanah (erosi).',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Faktor yang Mempengaruhi Siklus Air (Perubahan Iklim)',
    difficulty: 'Sukar',
    text: 'Peningkatan suhu rata-rata bumi akibat pemanasan global dapat memengaruhi keseimbangan siklus air dunia. Salah satu dampak yang sering dirasakan masyarakat akibat perubahan pola siklus air tersebut adalah...',
    options: [
      { id: 'A', text: 'Curah hujan menjadi tidak menentu, memicu kekeringan ekstrem di satu waktu dan hujan lebat pemicu banjir di waktu lain' },
      { id: 'B', text: 'Air laut berhenti menguap selamanya karena udara terlalu panas' },
      { id: 'C', text: 'Seluruh gurun pasir berubah menjadi danau es sepanjang tahun' },
      { id: 'D', text: 'Jumlah total air di bumi bertambah dua kali lipat dari luar angkasa' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pemanasan global mempercepat penguapan sekaligus mengubah pola angin dan uap air atmosfer, sehingga memicu cuaca ekstrem berupa kemarau panjang di sebagian wilayah dan hujan sangat deras yang memicu banjir di wilayah lain.',
  },

  // --- LINGKUP MATERI 2: SOLUSI PERMASALAHAN KETERSEDIAAN AIR BERSIH (No. 11 - 19) ---
  {
    id: 11,
    type: 'pg',
    topic: 'Syarat Kualitas Air Bersih',
    difficulty: 'Mudah',
    text: 'Air sumur di rumah Siti tampak jernih, tetapi setelah diperiksa ternyata berbau menyengat seperti karat dan rasanya pahit. Berdasarkan syarat fisik air bersih, air tersebut...',
    options: [
      { id: 'A', text: 'Layak diminum langsung karena warnanya sudah jernih' },
      { id: 'B', text: 'Tidak memenuhi syarat air bersih karena berbau dan berasa' },
      { id: 'C', text: 'Aman digunakan untuk memasak tanpa perlu pengolahan' },
      { id: 'D', text: 'Sangat baik untuk menyiram tanaman hias setiap hari tanpa batas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Secara fisik, air bersih yang layak harus tidak berwarna (jernih), tidak berbau, dan tidak berasa. Air yang berbau dan berasa menunjukkan adanya kandungan zat terlarut atau pencemar sehingga perlu diolah terlebih dahulu.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Solusi Ketersediaan Air Bersih (Penjernihan Air Sederhana)',
    difficulty: 'Sedang',
    imageUrl: imgPenjernihanAir,
    imageCaption: 'Gambar 3. Rangkaian alat penyaringan air sederhana berlapis menggunakan botol bekas.',
    text: 'Siswa kelas 5 SDN 2 Cupel membuat alat penjernih air sederhana seperti gambar di atas untuk mengatasi air keruh saat musim hujan. Dalam susunan bahan penyaring tersebut, fungsi utama lapisan arang aktif (activated charcoal) adalah...',
    options: [
      { id: 'A', text: 'Menahan sampah plastik dan daun berukuran sangat besar saja' },
      { id: 'B', text: 'Menyerap bau tidak sedap, warna keruh, dan zat pencemar kimia ringan' },
      { id: 'C', text: 'Memberikan warna gelap pada air hasil saringan agar terlihat pekat' },
      { id: 'D', text: 'Mempercepat aliran air kotor supaya langsung keluar tanpa tersaring' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada alat penjernih air berlapis:\n• Kerikil & pasir menyaring partikel lumpur/kotoran berukuran besar hingga halus.\n• Arang aktif memiliki pori-pori halus yang efektif menyerap bau, warna, dan zat pencemar terlarut.\n• Ijuk/kapas menahan butiran pasir atau serbuk arang agar tidak lolos ke air bersih.',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Solusi Menghemat Air Bersih di Rumah & Sekolah',
    difficulty: 'Mudah',
    text: 'Saat musim kemarau, debit air sumur di desa mulai berkurang. Tindakan sederhana yang paling tepat dilakukan siswa setiap hari untuk menjaga ketersediaan air bersih di sekolah adalah...',
    options: [
      { id: 'A', text: 'Membiarkan keran air tetap terbuka saat menyabuni tangan' },
      { id: 'B', text: 'Menutup keran air dengan rapat setelah selesai mencuci tangan' },
      { id: 'C', text: 'Bermain semprotan air selang di halaman sekolah saat istirahat' },
      { id: 'D', text: 'Membuang sisa air minum kemasan ke tempat sampah tanpa dimanfaatkan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menutup keran air rapat-rapat setelah digunakan dan tidak membiarkan air mengalir percuma saat menyabuni tangan adalah kebiasaan hemat air yang efektif menjaga cadangan air bersih.',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Solusi Ketersediaan Air (Sumur Resapan & Biopori)',
    difficulty: 'Sedang',
    text: 'Warga di lingkungan padat penduduk sering mengalami kekeringan sumur saat kemarau, padahal saat musim hujan halaman rumah sering tergenang. Solusi jangka panjang yang tepat untuk meningkatkan cadangan air tanah di halaman rumah adalah...',
    options: [
      { id: 'A', text: 'Mengecor seluruh halaman rumah dengan semen agar terlihat bersih' },
      { id: 'B', text: 'Membuat lubang resapan biopori dan sumur resapan di pekarangan' },
      { id: 'C', text: 'Membuang air hujan langsung ke selokan menuju laut secepat mungkin' },
      { id: 'D', text: 'Menebang pohon peneduh agar halaman lebih panas' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lubang resapan biopori dan sumur resapan berfungsi menampung dan mempercepat meresapnya air hujan ke dalam tanah, sehingga mengurangi genangan sekaligus mengisi cadangan air tanah untuk musim kemarau.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Solusi Pemanfaatan Ulang Air (Daur Ulang Air Bekas)',
    difficulty: 'Sedang',
    text: 'Ibu selesai mencuci beras dan sayuran di dapur. Agar penggunaan air bersih lebih efisien di lingkungan rumah, air bekas cucian beras dan sayuran tersebut paling tepat dimanfaatkan kembali untuk...',
    options: [
      { id: 'A', text: 'Diminum langsung oleh anggota keluarga' },
      { id: 'B', text: 'Menyiram tanaman di pekarangan rumah' },
      { id: 'C', text: 'Mencuci pakaian putih agar lebih bersih' },
      { id: 'D', text: 'Mengisi akuarium ikan hias di ruang tamu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Air bekas cucian beras dan sayuran tidak mengandung deterjen kimia berbahaya dan justru mengandung sedikit nutrisi organik yang aman serta bermanfaat untuk menyiram tanaman di kebun/halaman.',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Solusi Perlindungan Sumber Air dari Pencemaran',
    difficulty: 'Sukar',
    text: 'Sebuah desa memiliki sungai kecil yang menjadi sumber air bersih warga, namun akhir-akhir ini airnya keruh dan berbau akibat limbah rumah tangga serta sampah plastik. Langkah solusi terpadu yang paling efektif dilakukan oleh warga desa adalah...',
    options: [
      { id: 'A', text: 'Memindahkan seluruh rumah warga menjauh dari desa tanpa membersihkan sungai' },
      { id: 'B', text: 'Membatasi pembuangan limbah rumah tangga langsung ke sungai, membuat tempat sampah terpilah, serta menanam tanaman penyaring di tepi sungai' },
      { id: 'C', text: 'Menuangkan kaporit dalam jumlah sangat banyak langsung ke aliran sungai setiap pagi' },
      { id: 'D', text: 'Menutup aliran sungai dengan tanah supaya tidak terlihat kotor lagi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Mengatasi pencemaran sumber air harus dimulai dari sumbernya: menghentikan pembuangan sampah/limbah ke sungai, mengelola sampah dengan benar, dan memulihkan daerah sempadan sungai dengan tanaman penahan dan penyaring alami.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Solusi Pengolahan Air Layak Konsumsi',
    difficulty: 'Mudah',
    text: 'Air sungai yang telah disaring dengan alat penjernih sederhana sudah tampak jernih dan tidak berbau. Sebelum air tersebut aman untuk diminum, langkah penting yang wajib dilakukan di rumah adalah...',
    options: [
      { id: 'A', text: 'Menambahkan es batu dan gula pasir secukupnya' },
      { id: 'B', text: 'Merebus air hingga mendidih sempurna untuk membunuh kuman dan bakteri' },
      { id: 'C', text: 'Mengaduk air dengan sendok logam selama satu menit' },
      { id: 'D', text: 'Menyimpan air dalam botol plastik di tempat gelap selama satu jam' },
    ],
    correctAnswer: 'B',
    explanation:
      'Penyaringan fisik dengan kerikil, pasir, dan ijuk hanya menyaring kotoran padat, bau, dan warna, namun tidak membunuh mikroorganisme (kuman/bakteri). Merebus air hingga mendidih memastikan kuman mati sehingga air aman diminum.',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Solusi Menjaga Daerah Tangkapan Mata Air',
    difficulty: 'Sedang',
    text: 'Desa memiliki sebuah mata air alami yang menjadi sumber air bersih utama bagi warga sekitar. Cara terbaik masyarakat untuk menjaga agar debit mata air tersebut tidak kering sepanjang tahun adalah...',
    options: [
      { id: 'A', text: 'Menebang seluruh pohon besar di sekitar mata air agar area terlihat terang' },
      { id: 'B', text: 'Melestarikan pohon berakar kuat seperti beringin di sekitar mata air serta melarang pembuangan limbah di dekatnya' },
      { id: 'C', text: 'Membangun pabrik pencucian kendaraan tepat di atas sumber mata air' },
      { id: 'D', text: 'Menutup lubang keluarnya mata air dengan semen beton tebal' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pepohonan berakar kuat di sekitar mata air menjaga struktur tanah dan menahan air tanah tetap melimpah, sedangkan larangan membuang limbah menjaga mata air tetap bersih dari pencemaran.',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Solusi Efisiensi Penggunaan Air Harian',
    difficulty: 'Mudah',
    text: 'Ketika mencuci sepeda di halaman rumah, perilaku penggunaan air yang paling hemat dan bijaksana dibandingkan menggunakan selang air yang menyala terus-menerus adalah...',
    options: [
      { id: 'A', text: 'Mencuci sepeda menggunakan air yang ditampung di dalam ember dan gayung secukupnya' },
      { id: 'B', text: 'Menyemprotkan air selang dengan tekanan tertinggi selama setengah jam' },
      { id: 'C', text: 'Membiarkan selang air mengalir di tanah sambil mengobrol dengan teman' },
      { id: 'D', text: 'Menggunakan air minum kemasan galon untuk mencuci ban sepeda' },
    ],
    correctAnswer: 'A',
    explanation:
      'Menggunakan ember dan gayung saat mencuci sepeda atau kendaraan membantu mengontrol volume air yang terpakai sehingga jauh lebih hemat dibandingkan menyalakan selang terus-menerus.',
  },

  // --- LINGKUP MATERI 3: BAB 3 HARMONI DALAM EKOSISTEM (No. 20 - 30) ---
  {
    id: 20,
    type: 'pg',
    topic: 'Jenis-Jenis Ekosistem (Ekosistem Alami & Buatan)',
    difficulty: 'Mudah',
    text: 'Berikut ini merupakan kelompok ekosistem buatan yang sengaja dibentuk dan dikelola oleh manusia untuk memenuhi kebutuhan hidupnya adalah...',
    options: [
      { id: 'A', text: 'Hutan hujan tropis, laut dalam, dan gurun pasir' },
      { id: 'B', text: 'Sawah, kolam ikan, dan waduk bendungan' },
      { id: 'C', text: 'Terumbu karang, sungai alami, dan padang sabana' },
      { id: 'D', text: 'Danau vulkanik, rawa bakau alami, dan hutan pegunungan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ekosistem dibedakan menjadi ekosistem alami (terbentuk secara alami seperti hutan hujan, laut, padang sabana, danau alami) dan ekosistem buatan (sengaja dibuat manusia seperti sawah, kolam ikan, akuarium, dan waduk).',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'Jenis-Jenis Ekosistem (Komponen Biotik & Abiotik)',
    difficulty: 'Mudah',
    text: 'Dalam ekosistem terumbu karang di perairan laut Bali, terdapat berbagai komponen yang saling berinteraksi. Manakah pasangan berikut yang seluruhnya termasuk komponen abiotik?',
    options: [
      { id: 'A', text: 'Ikan badut, rumput laut, dan penyu hijau' },
      { id: 'B', text: 'Cahaya matahari, kadar garam air laut, dan pasir dasar laut' },
      { id: 'C', text: 'Bintang laut, suhu air, dan terumbu karang' },
      { id: 'D', text: 'Plankton, kepiting, dan oksigen terlarut' },
    ],
    correctAnswer: 'B',
    explanation:
      'Komponen abiotik adalah benda tak hidup yang memengaruhi kehidupan makhluk hidup, seperti cahaya matahari, air, kadar garam, suhu, oksigen, batu, dan pasir. Ikan, rumput laut, penyu, bintang laut, terumbu karang, plankton, dan kepiting adalah komponen biotik.',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'Interaksi Antar Komponen Ekosistem (Simbiosis Mutualisme)',
    difficulty: 'Sedang',
    text: 'Di kebun sekolah, kupu-kupu hinggap mengisap nektar pada bunga sepatu. Saat mengisap nektar, serbuk sari menempel pada tubuh kupu-kupu dan membantu penyerbukan bunga. Hubungan timbal balik antara kupu-kupu dan bunga tersebut disebut...',
    options: [
      { id: 'A', text: 'Simbiosis parasitisme karena bunga kehilangan nektarnya' },
      { id: 'B', text: 'Simbiosis komensalisme karena hanya kupu-kupu yang diuntungkan' },
      { id: 'C', text: 'Simbiosis mutualisme karena kedua pihak saling menguntungkan' },
      { id: 'D', text: 'Kompetisi karena keduanya berebut tempat tinggal' },
    ],
    correctAnswer: 'C',
    explanation:
      'Simbiosis mutualisme adalah hubungan antara dua makhluk hidup yang saling menguntungkan: kupu-kupu memperoleh makanan berupa nektar, sedangkan tanaman bunga terbantu proses penyerbukannya.',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'Interaksi Komponen Ekosistem (Rantai Makanan)',
    difficulty: 'Sedang',
    imageUrl: imgRantaiMakanan,
    imageCaption: 'Gambar 4. Rantai makanan dan peran komponen penyusun pada ekosistem sawah.',
    text: 'Perhatikan gambar rantai makanan pada ekosistem sawah di atas! Jika populasi katak di sawah menurun drastis akibat perburuan berlebihan oleh manusia, kemungkinan dampak langsung yang terjadi pada rantai makanan tersebut adalah...',
    options: [
      { id: 'A', text: 'Populasi belalang meningkat pesat dan tanaman padi banyak yang rusak' },
      { id: 'B', text: 'Populasi ular sawah langsung melonjak tajam karena banyak makanan' },
      { id: 'C', text: 'Tanaman padi tumbuh semakin subur karena belalang ikut berkurang' },
      { id: 'D', text: 'Jamur pengurai tidak lagi mampu tumbuh di tanah sawah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada rantai makanan sawah: Padi → Belalang → Katak → Ular → Elang.\nJika katak berkurang drastis, pemangsa belalang berkurang sehingga populasi belalang meningkat pesat dan merusak daun padi. Di sisi lain, ular kekurangan makanan.',
  },
  {
    id: 24,
    type: 'pg',
    topic: 'Interaksi Komponen Ekosistem (Peran Pengurai / Dekomposer)',
    difficulty: 'Sedang',
    text: 'Daun-daun kering dan sisa makhluk hidup yang telah mati di lantai hutan akan diuraikan oleh bakteri dan jamur menjadi zat hara yang menyuburkan tanah. Peran bakteri dan jamur dalam ekosistem tersebut adalah sebagai...',
    options: [
      { id: 'A', text: 'Produsen utama' },
      { id: 'B', text: 'Konsumen tingkat I' },
      { id: 'C', text: 'Konsumen puncak' },
      { id: 'D', text: 'Pengurai (dekomposer)' },
    ],
    correctAnswer: 'D',
    explanation:
      'Pengurai (dekomposer) seperti jamur dan bakteri menguraikan sisa-sisa tumbuhan dan hewan yang telah mati menjadi unsur hara/mineral bagi tanah, yang kemudian diserap kembali oleh tumbuhan (produsen).',
  },
  {
    id: 25,
    type: 'pg',
    topic: 'Peran Manusia dalam Ekosistem (Dampak Negatif)',
    difficulty: 'Sedang',
    text: 'Sebagian nelayan tidak bertanggung jawab menggunakan bahan peledak atau pukat harimau untuk menangkap ikan di laut. Kebiasaan tersebut mengancam harmoni ekosistem laut karena...',
    options: [
      { id: 'A', text: 'Membuat terumbu karang cepat bertumbuh lebih besar' },
      { id: 'B', text: 'Merusak habitat terumbu karang dan membunuh ikan-ikan kecil sehingga populasi ikan menurun' },
      { id: 'C', text: 'Menambah kadar oksigen terlarut bagi semua biota laut' },
      { id: 'D', text: 'Menjadikan air laut lebih jernih dan kaya plankton' },
    ],
    correctAnswer: 'B',
    explanation:
      'Penggunaan bahan peledak dan pukat harimau menghancurkan terumbu karang tempat ikan bertelur dan berlindung, serta menangkap ikan kecil yang belum berkembang biak, sehingga mengganggu keseimbangan ekosistem laut.',
  },
  {
    id: 26,
    type: 'pg',
    topic: 'Peran Manusia dalam Ekosistem (Pelestarian & Reboisasi)',
    difficulty: 'Sukar',
    text: 'Di wilayah pesisir Desa Cupel, abrasi air laut mulai mengikis daratan dan mengurangi tempat hidup kepiting serta ikan kecil. Kegiatan nyata manusia yang paling tepat untuk memulihkan keseimbangan ekosistem pesisir sekaligus melindungi daratan adalah...',
    options: [
      { id: 'A', text: 'Menimbun seluruh pantai dengan sampah plastik agar ombak tertahan' },
      { id: 'B', text: 'Melakukan penanaman kembali hutan bakau (mangrove) di sepanjang pantai' },
      { id: 'C', text: 'Mengambil pasir pantai setiap hari untuk bahan bangunan' },
      { id: 'D', text: 'Mengalirkan limbah deterjen ke perairan pantai agar ikan berpindah' },
    ],
    correctAnswer: 'B',
    explanation:
      'Menanam hutan bakau (mangrove) di kawasan pesisir berfungsi menahan gelombang laut dan abrasi, menyaring sedimen, serta menjadi habitat aman bagi ikan kecil, kepiting, dan burung air.',
  },
  {
    id: 27,
    type: 'pg',
    topic: 'Jenis-Jenis Ekosistem (Ekosistem Darat & Adaptasi)',
    difficulty: 'Mudah',
    text: 'Ekosistem gurun memiliki ciri suhu sangat panas pada siang hari, curah hujan sangat rendah, dan tanah berpasir kering. Tumbuhan khas yang mampu bertahan hidup dengan daun berbentuk duri dan batang penyimpan air pada ekosistem tersebut adalah...',
    options: [
      { id: 'A', text: 'Teratai dan eceng gondok' },
      { id: 'B', text: 'Pohon bakau dan nipah' },
      { id: 'C', text: 'Tanaman kaktus' },
      { id: 'D', text: 'Lumut dan pakis hutan hujan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kaktus beradaptasi dengan ekosistem gurun melalui daun berbentuk duri untuk mengurangi penguapan, batang tebal untuk menyimpan air, serta akar panjang untuk mencari air di dalam tanah.',
  },
  {
    id: 28,
    type: 'pg',
    topic: 'Interaksi Antar Komponen Ekosistem (Simbiosis Parasitisme & Komensalisme)',
    difficulty: 'Sedang',
    text: 'Tanaman benalu yang tumbuh menempel pada cabang pohon mangga menyerap air dan zat makanan langsung dari batang pohon mangga sehingga lama-kelamaan pohon mangga menjadi kurus dan layu. Bentuk interaksi tersebut termasuk...',
    options: [
      { id: 'A', text: 'Simbiosis mutualisme karena kedua tanaman saling berbagi makanan' },
      { id: 'B', text: 'Simbiosis komensalisme karena pohon mangga tidak terpengaruh sama sekali' },
      { id: 'C', text: 'Simbiosis parasitisme karena benalu untung sedangkan pohon mangga dirugikan' },
      { id: 'D', text: 'Predasi karena pohon mangga memangsa benalu' },
    ],
    correctAnswer: 'C',
    explanation:
      'Simbiosis parasitisme adalah hubungan antara dua makhluk hidup yang menguntungkan satu pihak (benalu mendapat makanan) dan merugikan pihak lainnya (pohon mangga kehilangan nutrisi dan pertumbuhannya terganggu).',
  },
  {
    id: 29,
    type: 'pg',
    topic: 'Interaksi Komponen Ekosistem (Jaring-Jaring Makanan)',
    difficulty: 'Sukar',
    text: 'Dalam suatu ekosistem hutan terdapat banyak rantai makanan yang saling terhubung membentuk jaring-jaring makanan. Mengapa ekosistem dengan jaring-jaring makanan yang beragam lebih stabil dibandingkan ekosistem dengan satu rantai makanan tunggal?',
    options: [
      { id: 'A', text: 'Karena hewan konsumen memiliki pilihan sumber makanan alternatif apabila salah satu populasi mangsa berkurang' },
      { id: 'B', text: 'Karena tumbuhan produsen tidak membutuhkan cahaya matahari lagi' },
      { id: 'C', text: 'Karena seluruh hewan berubah menjadi pengurai pada musim hujan' },
      { id: 'D', text: 'Karena tidak ada lagi persaingan ruang dan cahaya di dalam hutan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Jaring-jaring makanan yang kompleks membuat konsumen memiliki lebih dari satu jenis makanan. Jika satu populasi menurun, hewan pemangsa masih dapat bertahan hidup dengan memangsa jenis lain sehingga ekosistem tetap seimbang.',
  },
  {
    id: 30,
    type: 'pg',
    topic: 'Peran Manusia dalam Ekosistem (Konservasi & Tebang Pilih)',
    difficulty: 'Sedang',
    text: 'Kebutuhan kayu untuk bangunan terus meningkat, namun hutan harus tetap lestari sebagai penyangga kehidupan. Kebijakan pemanfaatan hutan oleh manusia yang tetap menjaga harmoni ekosistem adalah...',
    options: [
      { id: 'A', text: 'Membakar seluruh kawasan hutan agar cepat berubah menjadi lahan kosong' },
      { id: 'B', text: 'Menerapkan sistem tebang pilih hanya untuk pohon tua yang memenuhi syarat dan menanam kembali bibit baru (reboisasi)' },
      { id: 'C', text: 'Menebang seluruh pohon muda dan pohon induk sekaligus tanpa menyisakan satu pun' },
      { id: 'D', text: 'Memburu seluruh satwa liar di hutan agar tidak memakan tunas pohon' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sistem tebang pilih tanam kembali (TPTI) memastikan hanya pohon berukuran dan berumur cukup yang ditebang sambil menanam bibit pengganti, sehingga hutan tetap berfungsi sebagai habitat satwa dan penjaga siklus air.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS (3 SOAL: No. 31 - 33)
  // Ketentuan: Setiap soal memiliki tepat 3 pilihan jawaban dengan >1 jawaban benar
  // =========================================================================
  {
    id: 31,
    type: 'pgk',
    topic: 'Faktor yang Mempengaruhi Siklus Air',
    difficulty: 'Sedang',
    text: 'Siklus air di suatu daerah dapat mengalami gangguan apabila keseimbangan alam tidak terjaga. Dari tiga aktivitas manusia berikut, pilihlah dua aktivitas yang dapat MENGHAMBAT proses peresapan air hujan (infiltrasi) ke dalam tanah!',
    options: [
      { id: 'A', text: 'Penebangan pohon di hutan daerah hulu sungai secara besar-besaran' },
      { id: 'B', text: 'Penutupan seluruh halaman sekolah dan jalan lingkungan dengan beton kedap air' },
      { id: 'C', text: 'Pembuatan taman kota dan penanaman pohon pelindung di tepi jalan' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A (Benar): Penggundulan hutan menghilangkan akar penahan air sehingga infiltrasi turun.\n• Opsi B (Benar): Permukaan beton kedap air menutup pori tanah sehingga air tidak dapat meresap.\n• Opsi C (Salah): Taman kota dan pohon pelindung justru membantu memperbesar daya serap air tanah.',
  },
  {
    id: 32,
    type: 'pgk',
    topic: 'Solusi Ketersediaan Air Bersih (Biopori & Panen Air Hujan)',
    difficulty: 'Sukar',
    imageUrl: imgBioporiPanenHujan,
    imageCaption: 'Gambar 5. Penerapan bak penampungan air hujan dan lubang resapan biopori di lingkungan sekolah.',
    text: 'Perhatikan gambar upaya konservasi air di lingkungan sekolah di atas! Pilihlah dua manfaat nyata dari penerapan sistem panen air hujan dan lubang biopori seperti pada gambar tersebut!',
    options: [
      { id: 'A', text: 'Menyediakan cadangan air untuk menyiram tanaman dan membersihkan halaman tanpa menguras air sumur' },
      { id: 'B', text: 'Membantu mempercepat peresapan air hujan ke dalam tanah sekaligus mengurangi genangan banjir' },
      { id: 'C', text: 'Mengubah air hujan yang kotor langsung menjadi air siap minum tanpa perlu disaring atau dimasak' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A (Benar): Air hujan yang ditampung di tangki dapat dipakai untuk menyiram tanaman atau mencuci halaman.\n• Opsi B (Benar): Lubang biopori menyerap air genangan permukaan ke lapisan tanah.\n• Opsi C (Salah): Air hujan yang tertampung tetap harus melalui penyaringan dan perebusan sebelum layak diminum.',
  },
  {
    id: 33,
    type: 'pgk',
    topic: 'Bab 3 Harmoni dalam Ekosistem (Interaksi & Peran Manusia)',
    difficulty: 'Sedang',
    text: 'Petani di sawah perlu menjaga harmoni ekosistem agar hasil panen melimpah tanpa merusak lingkungan. Pilihlah dua tindakan bijaksana petani yang mendukung keseimbangan ekosistem sawah!',
    options: [
      { id: 'A', text: 'Melestarikan burung hantu dan ular sawah sebagai pemangsa alami hama tikus' },
      { id: 'B', text: 'Menggunakan pupuk kompos alami dan mengurangi penggunaan pestisida kimia berlebihan' },
      { id: 'C', text: 'Menyemprotkan racun kimia dosis tinggi ke aliran irigasi agar seluruh serangga dan katak mati' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      '• Opsi A (Benar): Burung hantu dan ular menjaga populasi tikus secara alami sesuai rantai makanan.\n• Opsi B (Benar): Kompos menjaga kesuburan tanah dan kehidupan pengurai tanpa meracuni air sawah.\n• Opsi C (Salah): Racun kimia berlebihan membunuh predator alami (katak/capung) dan mencemari ekosistem perairan.',
  },

  // =========================================================================
  // PILIHAN GANDA KOMPLEKS KATEGORI / BENAR-SALAH (2 SOAL: No. 34 - 35)
  // Ketentuan: Setiap soal memiliki tepat 2 deskripsi pernyataan (Benar / Salah)
  // =========================================================================
  {
    id: 34,
    type: 'pgk_kategori',
    topic: 'Solusi Permasalahan Ketersediaan Air Bersih',
    difficulty: 'Sedang',
    text: 'Pada musim kemarau, beberapa sumur warga di sekitar pesisir mulai mengalami penurunan debit air dan terasa agak keruh. Tentukan kebenaran dari dua pernyataan solusi berikut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Menggunakan air bekas bilasan terakhir cucian baju (yang bersih tanpa busa) untuk menyiram jalan berdebu serta menutup keran rapat saat tidak dipakai merupakan cara menghemat air bersih.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Membuang minyak goreng bekas dan sisa sabun deterjen ke selokan yang terhubung ke sungai tidak akan memengaruhi kualitas air tanah maupun ketersediaan air bersih.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Pernyataan 1 (BENAR): Menggunakan kembali air yang masih layak pakai dan menutup keran rapat membantu menghemat persediaan air bersih.\n2. Pernyataan 2 (SALAH): Minyak goreng bekas dan deterjen mengandung zat pencemar yang merusak ekosistem sungai dan dapat merembes mencemari air tanah.',
  },
  {
    id: 35,
    type: 'pgk_kategori',
    topic: 'Bab 3 Peran Manusia dalam Keseimbangan Ekosistem',
    difficulty: 'Sukar',
    imageUrl: imgPeranManusia,
    imageCaption: 'Gambar 6. Perbandingan peran manusia dalam menjaga kelestarian ekosistem (kiri) dan merusak ekosistem sungai (kanan).',
    text: 'Amati gambar perbandingan aktivitas manusia terhadap ekosistem sungai di atas! Tentukan kebenaran dari dua pernyataan berikut berdasarkan ilustrasi tersebut (Pilih Benar atau Salah):',
    statements: [
      {
        id: 's1',
        text: 'Menanam pohon di bantaran sungai seperti pada gambar bagian kiri membantu menjaga kestabilan tanah tepi sungai dan mempertahankan kejernihan air sebagai habitat ikan.',
        correctAnswer: true,
      },
      {
        id: 's2',
        text: 'Membuang sampah plastik dan limbah pabrik ke sungai seperti pada gambar bagian kanan hanya membuat air berubah warna sementara tanpa membahayakan kelangsungan hidup ikan.',
        correctAnswer: false,
      },
    ],
    explanation:
      '1. Pernyataan 1 (BENAR): Penghijauan di bantaran sungai mencegah erosi tanah ke sungai, menjaga suhu air, serta mendukung kehidupan komponen biotik di sungai.\n2. Pernyataan 2 (SALAH): Limbah pabrik dan sampah plastik menurunkan kadar oksigen terlarut dan meracuni ikan sehingga menyebabkan kematian massal biota air.',
  },
];
