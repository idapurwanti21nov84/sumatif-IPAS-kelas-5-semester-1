import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas 5) Mata Pelajaran IPAS
 * SDN 2 Cupel
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 35 butir soal Kurikulum Merdeka IPAS Kelas 5
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  // --- SIKLUS AIR SERTA FAKTOR YANG MEMPENGARUHI (No. 1 - 10) ---
  1: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi tahapan proses siklus air yang terjadi di alam beserta perubahan wujud air.',
    indikatorSoal:
      'Disajikan gambar diagram siklus air lengkap, peserta didik dapat menentukan nama tahap pembentukan awan dari uap air (kondensasi).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan sumber energi penggerak utama dalam tahapan penguapan (evaporasi) siklus air.',
    indikatorSoal:
      'Disajikan deskripsi penguapan air permukaan pada siang hari, peserta didik dapat menentukan sumber energi utama penggerak siklus air.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat memahami pengertian dan proses jatuhnya air hujan (presipitasi) ke permukaan bumi.',
    indikatorSoal:
      'Disajikan uraian peristiwa jatuhnya titik-titik air dari awan jenuh ke bumi, peserta didik dapat mengidentifikasi istilah tahapan siklus air yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan proses penyerapan air hujan ke dalam tanah sebagai cadangan air tanah.',
    indikatorSoal:
      'Disajikan penjelasan masuknya air hujan melalui celah dan pori-pori tanah, peserta didik dapat menentukan nama proses infiltrasi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pengaruh kondisi hutan terhadap daya serap air dan keseimbangan siklus air.',
    indikatorSoal:
      'Disajikan gambar perbandingan hutan lebat dan lereng gundul saat hujan, peserta didik dapat menganalisis dampak penebangan hutan terhadap siklus air dan potensi banjir.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pengaruh penutupan lahan dengan beton atau aspal terhadap proses infiltrasi air.',
    indikatorSoal:
      'Disajikan studi kasus kawasan perkotaan berbeton dan beraspal, peserta didik dapat menentukan dampaknya terhadap peresapan air hujan ke dalam tanah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis pengaruh faktor cuaca (suhu udara dan angin) terhadap laju evaporasi di permukaan bumi.',
    indikatorSoal:
      'Disajikan narasi kondisi kemarau bersuhu tinggi dan berangin di wilayah waduk, peserta didik dapat menganalisis pengaruhnya terhadap laju penguapan air.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan peran transpirasi tumbuhan hijau dalam menyumbang uap air pada siklus air.',
    indikatorSoal:
      'Disajikan penjelasan pelepasan uap air melalui mulut daun tumbuhan pada siang hari, peserta didik dapat menentukan perannya dalam siklus air.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis upaya pencegahan erosi dan peningkatan infiltrasi di lahan miring melalui terasering.',
    indikatorSoal:
      'Disajikan narasi pembuatan lahan pertanian bertingkat (terasering) di perbukitan, peserta didik dapat menjelaskan manfaatnya bagi peresapan air dan pencegahan erosi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis dampak perubahan iklim dan pemanasan global terhadap pola siklus air dan cuaca ekstrem.',
    indikatorSoal:
      'Disajikan kasus peningkatan suhu rata-rata bumi, peserta didik dapat menganalisis dampaknya terhadap ketidakseimbangan curah hujan, banjir, dan kekeringan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },

  // --- SOLUSI PERMASALAHAN KETERSEDIAAN AIR BERSIH (No. 11 - 19) ---
  11: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menilai kelayakan air bersih berdasarkan ciri-ciri fisik (tidak berwarna, tidak berbau, tidak berasa).',
    indikatorSoal:
      'Disajikan hasil pengamatan kondisi air sumur yang jernih namun berbau dan berasa, peserta didik dapat menyimpulkan kelayakan air tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat merancang dan menjelaskan fungsi bahan penyusun alat penjernihan air sederhana berlapis.',
    indikatorSoal:
      'Disajikan gambar rancangan alat penyaring air sederhana dari botol bekas, peserta didik dapat menentukan fungsi lapisan arang aktif dalam menjernihkan air.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan perilaku hemat air bersih dalam aktivitas sehari-hari di rumah dan sekolah.',
    indikatorSoal:
      'Disajikan situasi berkurangnya debit air pada musim kemarau, peserta didik dapat memilih tindakan penghematan air yang tepat di sekolah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menemukan solusi konservasi air tanah melalui pembuatan lubang biopori dan sumur resapan.',
    indikatorSoal:
      'Disajikan permasalahan genangan saat hujan dan kekeringan sumur saat kemarau, peserta didik dapat menentukan solusi pembuatan lubang biopori dan sumur resapan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menerapkan pemanfaatan kembali air bekas rumah tangga yang aman guna efisiensi air bersih.',
    indikatorSoal:
      'Disajikan situasi air bekas cucian beras dan sayuran di dapur, peserta didik dapat menentukan pemanfaatan ulang yang paling tepat dan ramah lingkungan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat merumuskan solusi terpadu untuk mengatasi pencemaran sumber air bersih di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan kasus pencemaran sungai desa oleh limbah rumah tangga dan plastik, peserta didik dapat memilih solusi terpadu pencegahan dan pemulihan sumber air.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan tahapan lanjutan pengolahan air hasil penyaringan agar aman untuk dikonsumsi.',
    indikatorSoal:
      'Disajikan kondisi air sungai hasil penyaringan sederhana yang sudah jernih, peserta didik dapat menentukan langkah perebusan untuk membunuh kuman.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat merumuskan cara menjaga kelestarian daerah tangkapan mata air alami di desa.',
    indikatorSoal:
      'Disajikan deskripsi keberadaan mata air desa, peserta didik dapat memilih upaya pelestarian pepohonan berakar kuat dan pencegahan limbah di sekitar mata air.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat memilih cara penggunaan air yang efisien saat mencuci peralatan atau kendaraan di rumah.',
    indikatorSoal:
      'Disajikan aktivitas mencuci sepeda di rumah, peserta didik dapat membandingkan dan memilih penggunaan ember dan gayung sebagai cara hemat air.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },

  // --- BAB 3: HARMONI DALAM EKOSISTEM (No. 20 - 30) ---
  20: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan jenis-jenis ekosistem alami dan ekosistem buatan beserta contohnya.',
    indikatorSoal:
      'Disajikan beberapa daftar lingkungan, peserta didik dapat mengelompokkan contoh ekosistem buatan manusia secara tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi komponen biotik dan abiotik penyusun suatu ekosistem.',
    indikatorSoal:
      'Disajikan konteks ekosistem laut terumbu karang, peserta didik dapat menentukan kelompok komponen abiotik penyusun ekosistem tersebut.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis bentuk interaksi antarmakhluk hidup (simbiosis mutualisme) dalam suatu ekosistem.',
    indikatorSoal:
      'Disajikan peristiwa kupu-kupu mengisap nektar dan membantu penyerbukan bunga, peserta didik dapat menentukan jenis simbiosis beserta alasannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis hubungan rantai makanan dan dampak perubahan populasi salah satu komponen biotik.',
    indikatorSoal:
      'Disajikan gambar rantai makanan ekosistem sawah, peserta didik dapat memprediksi dampak langsung apabila populasi katak menurun drastis.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat menjelaskan peran pengurai (dekomposer) dalam menjaga aliran nutrisi pada ekosistem.',
    indikatorSoal:
      'Disajikan narasi penguraian daun kering dan sisa makhluk hidup oleh jamur dan bakteri, peserta didik dapat mengidentifikasi peran organisme tersebut dalam ekosistem.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi dampak negatif aktivitas manusia yang merusak keseimbangan ekosistem perairan.',
    indikatorSoal:
      'Disajikan kasus penangkapan ikan dengan bahan peledak dan pukat harimau, peserta didik dapat menjelaskan akibatnya terhadap kelestarian ekosistem laut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan upaya manusia dalam memulihkan keseimbangan ekosistem pesisir dan daratan.',
    indikatorSoal:
      'Disajikan permasalahan abrasi pantai dan berkurangnya habitat biota pesisir, peserta didik dapat memilih tindakan pelestarian hutan bakau (mangrove) sebagai solusi tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat mengenali ciri khas jenis ekosistem darat (gurun) dan bentuk adaptasi makhluk hidup di dalamnya.',
    indikatorSoal:
      'Disajikan deskripsi kondisi lingkungan ekosistem gurun, peserta didik dapat menentukan tumbuhan khas yang beradaptasi dengan daun berbentuk duri.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan interaksi simbiosis parasitisme dengan bentuk interaksi lainnya di lingkungan sekitar.',
    indikatorSoal:
      'Disajikan kasus tanaman benalu yang menempel dan menyerap nutrisi pohon mangga hingga merugikan inangnya, peserta didik dapat menentukan jenis interaksinya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis peran keanekaragaman jaring-jaring makanan dalam menjaga kestabilan ekosistem.',
    indikatorSoal:
      'Disajikan perbandingan jaring-jaring makanan kompleks dan rantai makanan tunggal, peserta didik dapat menganalisis alasan ekosistem berjaring-jaring makanan lebih stabil.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan praktik pemanfaatan hutan yang lestari melalui sistem tebang pilih dan reboisasi.',
    indikatorSoal:
      'Disajikan dilema kebutuhan kayu dan kelestarian hutan, peserta didik dapat memilih kebijakan tebang pilih dan penanaman kembali untuk menjaga harmoni ekosistem.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },

  // --- PILIHAN GANDA KOMPLEKS (No. 31 - 33, masing-masing 3 opsi) ---
  31: {
    elemen: 'Pemahaman IPAS (Sains)',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi aktivitas manusia yang memengaruhi lancar atau terhambatnya proses infiltrasi dalam siklus air.',
    indikatorSoal:
      'Disajikan 3 pilihan aktivitas manusia, peserta didik dapat memilih 2 aktivitas yang menghambat peresapan air hujan ke dalam tanah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  32: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis manfaat ganda sistem panen air hujan dan lubang biopori sebagai solusi ketersediaan air bersih.',
    indikatorSoal:
      'Disajikan gambar konservasi air di sekolah serta 3 pernyataan manfaat, peserta didik dapat memilih 2 manfaat yang sesuai dengan prinsip kerja alat tersebut.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  33: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan perilaku manusia yang menjaga keseimbangan jaring-jaring makanan di ekosistem pertanian.',
    indikatorSoal:
      'Disajikan 3 pilihan tindakan petani di sawah, peserta didik dapat memilih 2 tindakan bijaksana yang menjaga harmoni ekosistem sawah.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },

  // --- PILIHAN GANDA KOMPLEKS KATEGORI (No. 34 - 35, masing-masing 2 pernyataan B/S) ---
  34: {
    elemen: 'Keterampilan Proses',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi kebenaran praktik penghematan air serta dampak limbah rumah tangga terhadap kualitas air tanah.',
    indikatorSoal:
      'Disajikan narasi permasalahan air sumur saat kemarau dan 2 deskripsi pernyataan, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  35: {
    elemen: 'Pemahaman IPAS (Ekosistem)',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi dampak positif dan negatif peran manusia terhadap kelestarian ekosistem sungai.',
    indikatorSoal:
      'Disajikan gambar perbandingan perilaku manusia menjaga dan mencemari sungai beserta 2 deskripsi pernyataan, peserta didik dapat menentukan kebenaran (Benar/Salah) masing-masing pernyataan.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

export function getBentukSoalLabel(type: Question['type']): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'PGK Kategori (Benar/Salah)';
    default:
      return 'Pilihan Ganda';
  }
}

export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman)';
    case 'L2':
      return 'L2 (Aplikasi)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} dalam konteks IPAS kelas 5.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus masalah tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('ekosistem') || t.includes('rantai makanan') || t.includes('jaring-jaring') || t.includes('simbiosis') || t.includes('pengurai') || t.includes('peran manusia')) {
    return 'Pemahaman IPAS (Ekosistem)';
  }
  if (t.includes('solusi') || t.includes('penjernihan') || t.includes('biopori') || t.includes('syarat') || t.includes('menghemat') || t.includes('daur ulang') || t.includes('pencemaran')) {
    return 'Keterampilan Proses';
  }
  return 'Pemahaman IPAS (Sains)';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
