const WIKI_DATA = {
  categories: [
    { id: 'proses-pengawasan', label: 'Proses Pengawasan' },
    { id: 'instrumen', label: 'Instrumen & Sistem' },
    { id: 'pelaporan', label: 'Pelaporan' },
    { id: 'glosarium', label: 'Glosarium' }
  ],
  articles: [
    {
      id: 'klaster-tema-pengawasan',
      title: 'Klaster Tema Pengawasan',
      category: 'proses-pengawasan',
      summary: 'Tema pengawasan dibagi atas tematik, mandatory, dan current issue.',
      content: `<h2>Klaster Tema Pengawasan</h2>
<p>Klaster tema pengawasan dalam perencanaan pengawasan dibagi atas tematik, mandatory, dan current issue dengan penjelasan sebagai berikut:</p>
<h3>Tematik</h3>
<p>Merupakan tema pengawasan dengan prioritas berdasarkan arahan pimpinan dan penilaian risiko atas pegawai, proses bisnis, dan TIK. Tema pengawasan tematik memiliki tiga metodologi, yakni:</p>
<ul>
  <li><strong>Terintegrasi</strong>: tema pengawasan dilaksanakan secara kolaboratif antara Itjen dan UKI/SPI BLU.</li>
  <li><strong>Combined Assurance</strong>: tema pengawasan dilaksanakan secara kolaboratif antara Inspektorat dan Inspektorat lainnya.</li>
  <li><strong>Mandiri</strong>: tema pengawasan dilaksanakan sendiri oleh Itjen.</li>
</ul>
<h3>Mandatory</h3>
<p>Merupakan tema pengawasan yang wajib dilakukan berdasarkan amanat peraturan perundang-undangan.</p>
<h3>Current Issue</h3>
<p>Merupakan tema pengawasan yang belum spesifik ditentukan pada tahap perencanaan pengawasan tahunan untuk mengantisipasi tema pengawasan yang baru muncul pada tahun berjalan berdasarkan arahan pimpinan, permintaan pimpinan Unit Eselon I/Lembaga National Single Window (LNSW), dan/atau isu yang berkembang di masyarakat.</p>`,
      tags: ['tematik', 'mandatory', 'current issue', 'perencanaan'],
      related: ['identifikasi-tema-pengawasan', 'pkpt']
    },
    {
      id: 'identifikasi-tema-pengawasan',
      title: 'Identifikasi Area dan Tema Pengawasan',
      category: 'proses-pengawasan',
      summary: 'Tahapan identifikasi tema pengawasan berdasarkan penilaian risiko pegawai, probis, dan TIK.',
      content: `<h2>Identifikasi Area dan Tema Pengawasan</h2>
<p>Itjen mengidentifikasi risiko pegawai, proses bisnis, dan TIK yang akan menjadi tema pengawasan tematik, dengan mengacu pada:</p>
<ul>
  <li><strong>Arahan Pimpinan</strong>: Sumber arahan pimpinan antara lain DAMS, Rapim DKRO, Rapim ALCo.</li>
  <li><strong>Penilaian Risiko</strong>:
    <ul>
      <li><em>Risiko Pegawai</em>: Data historis pelanggaran, data potensi pelanggaran, WISE, LHKPN, dan profil pegawai.</li>
      <li><em>Risiko Proses Bisnis</em>: Profil risiko, RCM, dan anomali CMCA.</li>
      <li><em>Risiko TIK</em>: Peta rencana TIK, proyek strategis TIK, dan TIK yang terkait probis.</li>
    </ul>
  </li>
  <li><strong>Tema Pengawasan Mandatory</strong>: Mengacu pada amanat peraturan perundang-undangan.</li>
  <li><strong>Tema Pengawasan Current Issue</strong>: Berdasarkan isu yang berkembang.</li>
</ul>
<p>Tahapan identifikasi menggunakan AIS:</p>
<ol>
  <li>Login ke AIS untuk memperoleh rekomendasi tema pengawasan.</li>
  <li>Analisis kesesuaian proses bisnis output aplikasi oleh Koordinator.</li>
  <li>Dalam hal terdapat rekomendasi yang tidak dijadikan tema, lakukan analisis penyebab.</li>
  <li>Tuangkan hasil ke dalam Kertas Kerja Perencanaan.</li>
</ol>`,
      tags: ['AIS', 'risiko', 'identifikasi', 'perencanaan'],
      related: ['ais-perencanaan', 'klaster-tema-pengawasan']
    },
    {
      id: 'ais-perencanaan',
      title: 'Logic Model Assurance Intelligence System (AIS)',
      category: 'instrumen',
      summary: 'Alur proses penentuan tema pengawasan menggunakan AIS melalui tahapan Input, Proses, dan Output.',
      content: `<h2>Logic Model Assurance Intelligence System (AIS)</h2>
<p>Alur proses penentuan tema pengawasan yang dilakukan secara sistematis dan berbasis risiko di lingkungan Kementerian Keuangan mencakup tiga tahap utama:</p>
<h3>Tahap Input</h3>
<p>Memasukkan sumber data dan informasi (faktor risiko):</p>
<ul>
  <li>Arahan Pimpinan (Menteri/Wamen).</li>
  <li>Risiko Enterprise Risk Management (ERM).</li>
  <li>Rencana Strategis (Renstra).</li>
  <li>Modus Fraud dari investigasi sebelumnya.</li>
  <li>Hasil Pemeriksaan/Pengawasan eksternal (BPK, BPKP).</li>
  <li>Pengawasan sebelumnya (hasil evaluasi).</li>
  <li>Isu atau pemberitaan media massa/sosial.</li>
</ul>
<h3>Tahap Proses</h3>
<p>Penentuan tema menggunakan AIS, meliputi:</p>
<ul>
  <li><strong>Tagging Probis</strong>: Penandaan otomatis terhadap proses bisnis berdasarkan faktor risiko.</li>
  <li><strong>Kuantifikasi Data</strong>: Konversi data kualitatif menjadi data numerik.</li>
  <li><strong>Agregasi Skor Probis</strong>: Penggabungan skor risiko untuk menghasilkan nilai total risiko.</li>
</ul>
<h3>Tahap Output</h3>
<p>Sistem menghasilkan ranking dan deskripsi risiko proses bisnis pada setiap unit eselon I untuk dipertimbangkan sebagai usulan tema pengawasan.</p>`,
      tags: ['AIS', 'sistem', 'risiko', 'logic model'],
      related: ['identifikasi-tema-pengawasan', 'ais']
    },
    {
      id: 'koordinasi-tema-pengawasan',
      title: 'Koordinasi Area dan Tema Pengawasan',
      category: 'proses-pengawasan',
      summary: 'Penyelarasan prioritas, ruang lingkup, dan metodologi pengawasan antar Inspektorat.',
      content: `<h2>Koordinasi Area dan Tema Pengawasan</h2>
<p>Itjen menyelenggarakan koordinasi atas hasil identifikasi tema pengawasan antara Inspektorat dengan Inspektorat lainnya serta manajemen operasional dan UKI tingkat I/SPI BLU untuk menyelaraskan:</p>
<ul>
  <li>Prioritas atas risiko pegawai, proses bisnis, dan TIK.</li>
  <li>Tujuan dan ruang lingkup atas tema pengawasan.</li>
  <li>Metodologi pengawasan, meliputi pengawasan bersama dan pengawasan mandiri.</li>
  <li>Tema pengawasan yang dapat memanfaatkan data analytics.</li>
  <li>Timeline pengawasan, target output, dan target waktu pelaporan.</li>
</ul>
<h3>Langkah-langkah</h3>
<ol>
  <li><strong>Penyelarasan Prioritas</strong>: Koordinasikan prioritas risiko yang akan menjadi tema pengawasan.</li>
  <li><strong>Penentuan Detail Penugasan</strong>: Sepakati tujuan dan ruang lingkup setiap tema.</li>
  <li><strong>Kesepakatan Metodologi</strong>: Tentukan metodologi (combined assurance atau mandiri) dan data analytics.</li>
  <li><strong>Penetapan Target dan Waktu</strong>: Tetapkan timeline dan target output yang diharapkan.</li>
</ol>`,
      tags: ['koordinasi', 'combined assurance', 'terintegrasi'],
      related: ['proposal-pengawasan', 'klaster-tema-pengawasan']
    },
    {
      id: 'proposal-pengawasan',
      title: 'Penyusunan Proposal Pengawasan',
      category: 'proses-pengawasan',
      summary: 'Penyusunan 22 materi wajib dalam proposal pengawasan sebelum disepakati.',
      content: `<h2>Penyusunan Proposal Pengawasan</h2>
<p>Itjen menyusun proposal pengawasan dengan memanfaatkan modul Audit Management System (AMS). Usulan proposal ditelaah dan disetujui oleh Inspektur yang bersangkutan dan/atau pimpinan UKI/SPI BLU.</p>
<h3>Materi Wajib Proposal (22 Materi)</h3>
<ol>
  <li>Program (probis level 0) Kemenkeu dan Penguatan Integritas</li>
  <li>Area Pengawasan</li>
  <li>Klaster pengawasan (tematik/mandatory/current issue)</li>
  <li>Tema pengawasan</li>
  <li>Latar belakang pemilihan tema (arahan pimpinan, resume risiko, dll)</li>
  <li>Hipotesis tema pengawasan</li>
  <li>Tujuan pengawasan</li>
  <li>Ruang lingkup</li>
  <li>Klien pengawasan</li>
  <li>Unit pengusul tema</li>
  <li>Unit pengawas lainnya</li>
  <li>Tipe pengawasan (terintegrasi/combined assurance/mandiri)</li>
  <li>Metodologi pengawasan (CMCA/Non-CMCA)</li>
  <li>Jenis pengawasan (asurans/konsultansi/penguatan integritas/koordinasi)</li>
  <li>Rincian kegiatan</li>
  <li>Timeline pelaksanaan</li>
  <li>Target waktu pelaporan (per triwulan)</li>
  <li>Output</li>
  <li>Outcome</li>
  <li>Sistem informasi yang digunakan pada area pengawasan</li>
  <li>Kompetensi yang dibutuhkan</li>
  <li>Usulan pengembangan kompetensi</li>
</ol>`,
      tags: ['proposal', 'AMS', 'perencanaan'],
      related: ['pkpt', 'ams']
    },
    {
      id: 'kebijakan-pengawasan',
      title: 'Kebijakan Pengawasan',
      category: 'proses-pengawasan',
      summary: 'Penyusunan dan penetapan kebijakan pengawasan dalam bentuk KMK.',
      content: `<h2>Penyusunan dan Penetapan Kebijakan Pengawasan</h2>
<p>Penyusunan Kebijakan Pengawasan dengan memanfaatkan modul Audit Management System (AMS) bertujuan untuk menetapkan arah dan strategi pengawasan yang akan menjadi pedoman bagi Itjen dan UKI tingkat I/SPI BLU dalam menyusun PKPT.</p>
<h3>Langkah-langkah</h3>
<ol>
  <li><strong>Penyusunan Konten</strong>: Itjen menyusun kebijakan pengawasan yang berisi Arah Pengawasan, Strategi Pengawasan, Area Pengawasan, dan Amanat penyusunan PKPT.</li>
  <li><strong>Koordinasi Konten</strong>: Koordinasikan penyusunan Kebijakan Pengawasan dengan pimpinan UKI tingkat I/SPI BLU.</li>
  <li><strong>Penetapan</strong>: Kebijakan pengawasan ditetapkan dalam Keputusan Menteri Keuangan (KMK). Kebijakan disusun setiap tahun dan menjadi pedoman penyusunan PKPT.</li>
</ol>`,
      tags: ['kebijakan', 'KMK', 'AMS'],
      related: ['pkpt', 'proposal-pengawasan']
    },
    {
      id: 'pkpt',
      title: 'Program Kerja Pengawasan Tahunan (PKPT)',
      category: 'proses-pengawasan',
      summary: 'Penyusunan, substansi, alokasi SDM, dan pemutakhiran PKPT.',
      content: `<h2>Program Kerja Pengawasan Tahunan (PKPT)</h2>
<p>Penyusunan PKPT bertujuan untuk menyusun rencana operasional yang rinci dengan memanfaatkan modul Audit Management System (AMS), untuk melaksanakan pengawasan berdasarkan Kebijakan Pengawasan.</p>
<h3>Substansi PKPT</h3>
<p>PKPT sekurang-kurangnya berisi:</p>
<ul>
  <li>Klaster pengawasan (tematik/mandatory/current issue)</li>
  <li>Tipe pengawasan (terintegrasi/combined assurance/mandiri)</li>
  <li>Nama tema pengawasan dan unit pelaksana</li>
  <li>Tujuan, timeline, waktu pelaporan, dan target output</li>
  <li>Rincian kegiatan (objek, waktu, target, kebutuhan SDM dan anggaran)</li>
</ul>
<h3>Alokasi Sumber Daya</h3>
<p>Alokasikan sumber daya dengan proporsi: <strong>70%-80%</strong> untuk tema tematik dan mandatory, dan <strong>20%-30%</strong> untuk current issue. Alokasi SDM juga memperhitungkan waktu peningkatan kompetensi.</p>
<h3>Penetapan dan Pemutakhiran</h3>
<ul>
  <li>PKPT Itjen ditetapkan oleh Irjen.</li>
  <li>PKPT bersifat dinamis dan dapat dimutakhirkan berdasarkan arahan pimpinan, perubahan risiko, atau alokasi sumber daya.</li>
  <li>Pemutakhiran dilakukan melalui pembahasan dengan Inspektorat VII dan disetujui Irjen.</li>
</ul>`,
      tags: ['PKPT', 'anggaran', 'SDM', 'AMS'],
      related: ['kebijakan-pengawasan', 'proposal-pengawasan']
    },
    {
      id: 'perencanaan-penugasan',
      title: 'Perencanaan Penugasan',
      category: 'proses-pengawasan',
      summary: 'Langkah persiapan awal, penetapan tujuan, dan ruang lingkup penugasan.',
      content: `<h2>Perencanaan Penugasan</h2>
<p>Perencanaan penugasan dilakukan setelah PKPT dan proposal pengawasan ditetapkan.</p>
<h3>Persiapan Awal</h3>
<ol>
  <li>Dapatkan PKPT dan proposal pengawasan yang telah ditetapkan.</li>
  <li>Pilih tema pengawasan, jenis pengawasan, dan rincian kegiatan.</li>
  <li>Tuangkan rincian kegiatan dari tema yang akan disusun perencanaannya.</li>
</ol>
<h3>Penetapan Tujuan dan Ruang Lingkup Penugasan</h3>
<ul>
  <li><strong>Tujuan</strong>: Menetapkan tujuan umum yang ingin dicapai sesuai dengan jenis asurans yang dituangkan dalam PKPT.</li>
  <li><strong>Ruang Lingkup</strong>: Pembatasan ruang lingkup yang mencakup proses bisnis, lokasi, sampel, dan periode waktu yang diawasi. Periode waktu penugasan tematik adalah minimal satu tahun sampai akhir bulan sebelum penerbitan Surat Tugas.</li>
</ul>
<p>Tujuan umum dan ruang lingkup didokumentasikan dalam modul Audit Management System (AMS). Pengendali Teknis/Mutu melakukan reviu untuk memastikan relevansi dan dampaknya.</p>`,
      tags: ['penugasan', 'ruang lingkup', 'AMS'],
      related: ['pemahaman-proses-bisnis', 'program-kerja-asurans']
    },
    {
      id: 'pemahaman-proses-bisnis',
      title: 'Pemahaman Proses Bisnis',
      category: 'proses-pengawasan',
      summary: 'Pemahaman terhadap aspek People, Process, dan Technology (PPT) klien pengawasan.',
      content: `<h2>Pemahaman Proses Bisnis</h2>
<p>Tujuan langkah ini adalah untuk memahami program/proses bisnis/unit kerja yang menjadi klien pengawasan, meliputi aspek <strong>People</strong>, <strong>Process</strong>, dan <strong>Technology</strong>.</p>
<h3>Aspek People</h3>
<ul>
  <li>Data profiling pegawai terkait proses bisnis dan kantor.</li>
  <li>Data kompetensi pegawai dan kegiatan penguatan integritas.</li>
  <li>Data pengaduan dan hasil AI.</li>
</ul>
<h3>Aspek Process</h3>
<ul>
  <li>Kebijakan, SOP, regulasi utama terkait.</li>
  <li>Profil risiko dan tujuan organisasi/proses bisnis.</li>
  <li>Indikator kinerja dan hasil pengawasan intern/eksternal sebelumnya.</li>
  <li>Modus fraud.</li>
</ul>
<h3>Aspek Technology</h3>
<ul>
  <li>Dokumentasi grand design pengembangan aplikasi dan interkoneksi.</li>
  <li>Keamanan sistem informasi, daftar user, dan infrastruktur pemulihan.</li>
  <li>Hasil Audit Analytics / CMCA.</li>
</ul>
<p>Tim dapat memanfaatkan Artificial Intelligence (AI) sebagai alat bantu pengumpulan data, namun <strong>dilarang</strong> menganalisis data pengawasan dengan AI atau menggunakan hasil AI sebagai output pengawasan.</p>`,
      tags: ['PPT', 'people', 'process', 'technology', 'AI'],
      related: ['risk-control-matrix', 'analisis-akar-masalah']
    },
    {
      id: 'risk-control-matrix',
      title: 'Risk Control Matrix (RCM)',
      category: 'proses-pengawasan',
      summary: 'Matriks risiko dan pengendalian yang memetakan risiko probis dan peran Tiga Lini.',
      content: `<h2>Risk Control Matrix (RCM) / Pemetaan Risiko Proses Bisnis dan Pengendalian (PRPP)</h2>
<p>RCM adalah matriks yang berisi sekumpulan risiko berikut level dan pengendaliannya atas suatu proses bisnis. RCM bertujuan untuk memastikan risiko selaras dengan sasaran strategis Kemenkeu.</p>
<h3>Peran Tiga Lini</h3>
<ul>
  <li><strong>Lini Pertama</strong>: Menyusun RCM dan memperkuat pengendalian via Risk Control Self Assessment (RCSA).</li>
  <li><strong>Lini Kedua</strong>: Mengevaluasi dan memantau berdasarkan RCM.</li>
  <li><strong>Lini Ketiga (Auditor)</strong>: Melakukan pengawasan berbasis RCM dan memberikan update profil risiko.</li>
</ul>
<h3>Tahapan Penyusunan</h3>
<ol>
  <li><strong>Penyelarasan</strong>: Menyelaraskan tema pengawasan dengan peta strategi dan profil risiko.</li>
  <li><strong>Identifikasi Risiko</strong>: Mengidentifikasi kejadian, penyebab, dan jenis risiko (Pegawai, Proses Bisnis, TIK).</li>
  <li><strong>Identifikasi Pengendalian</strong>: Memetakan aktivitas pengendalian yang ada di SOP/regulasi.</li>
  <li><strong>Analisis Risiko</strong>: Menentukan level kemungkinan dan level dampak untuk mendapatkan Besaran Risiko (menggunakan Matriks Analisis Risiko).</li>
</ol>`,
      tags: ['RCM', 'risiko', 'PRPP', 'tiga lini'],
      related: ['program-kerja-asurans', 'pemutakhiran-risiko']
    },
    {
      id: 'program-kerja-asurans',
      title: 'Program Kerja Asurans',
      category: 'proses-pengawasan',
      summary: 'Penyusunan tujuan spesifik, kriteria, dan prosedur pengujian berdasarkan RCM.',
      content: `<h2>Penyusunan Program Kerja Asurans</h2>
<p>Bertujuan untuk menyusun langkah kerja/prosedur pengawasan yang terstruktur untuk menguji keterjadian risiko dalam RCM.</p>
<h3>Langkah-langkah</h3>
<ol>
  <li><strong>Prioritasi Risiko</strong>: Pilih risiko dengan besaran risiko tinggi dari RCM.</li>
  <li><strong>Tujuan Spesifik</strong>: Rumuskan tujuan spesifik untuk membuktikan keterjadian risiko dan memperoleh bukti relevan.</li>
  <li><strong>Kriteria Pengawasan</strong>: Tetapkan kriteria (UU, SOP, standar kinerja). Jika entitas tidak punya kriteria, auditor dapat mengembangkannya sendiri atau mencari best practice sejenis.</li>
  <li><strong>Prosedur Pengujian</strong>: Rancang langkah kerja jelas untuk setiap risiko, yang mengakomodasi eksploitasi akar masalah (RCA) dan uji risiko fraud.</li>
</ol>
<p>Program kerja direviu oleh Pengendali Teknis/Mutu dan didokumentasikan di AMS.</p>`,
      tags: ['program kerja', 'asurans', 'PKA', 'pengujian'],
      related: ['risk-control-matrix', 'persiapan-penugasan']
    },
    {
      id: 'persiapan-penugasan',
      title: 'Persiapan Penugasan',
      category: 'proses-pengawasan',
      summary: 'Usulan penugasan, penerbitan surat tugas, dan susunan tim.',
      content: `<h2>Persiapan Penugasan</h2>
<p>Penugasan Asurans dilakukan oleh tim pengawasan. Usulan penugasan minimal memuat latar belakang, jenis kegiatan, susunan tim, jangka waktu, kantor tujuan, jenis perjalanan dinas, dan referensi anggaran.</p>
<ul>
  <li><strong>Susunan Tim</strong>: Terdiri atas Pengendali Mutu, Pengendali Teknis, Ketua Tim, dan Anggota Tim.</li>
  <li><strong>Surat Tugas Eksternal Kemenkeu</strong>: Ditandatangani oleh Irjen atas nama Menkeu.</li>
  <li><strong>Surat Tugas Internal Kemenkeu</strong>: Ditandatangani oleh Irjen atau pejabat yang mendapat mandat.</li>
</ul>
<p>Penerbitan Surat Tugas menjadi dasar pembuatan proyek pengawasan di AMS. Jika waktu tidak cukup, tim dapat mengusulkan perpanjangan surat tugas.</p>`,
      tags: ['surat tugas', 'persiapan', 'AMS'],
      related: ['entry-meeting']
    },
    {
      id: 'entry-meeting',
      title: 'Entry Meeting',
      category: 'proses-pengawasan',
      summary: 'Agenda pertemuan awal, pakta integritas, dan Berita Acara.',
      content: `<h2>Pertemuan Awal (Entry Meeting)</h2>
<p>Entry meeting dihadiri oleh seluruh tim pengawasan dan pimpinan unit Klien Pengawasan beserta pejabat terkait secara luring maupun daring.</p>
<h3>Agenda Pemaparan</h3>
<ul>
  <li>Penyampaian Surat Tugas.</li>
  <li>Latar belakang, tujuan, dan ruang lingkup penugasan.</li>
  <li>Mekanisme dan tahapan pelaksanaan pengawasan.</li>
  <li>Susunan tim.</li>
  <li>Data yang diperlukan dan mekanisme perolehannya.</li>
  <li>Penegasan penerapan integritas dan penandatanganan <strong>Pakta Integritas</strong>.</li>
</ul>
<p>Hasil pertemuan didokumentasikan dalam Berita Acara Entry Meeting.</p>`,
      tags: ['entry meeting', 'pakta integritas', 'BA'],
      related: ['permintaan-data', 'persiapan-penugasan']
    },
    {
      id: 'permintaan-data',
      title: 'Permintaan Data',
      category: 'proses-pengawasan',
      summary: 'Batas waktu penyerahan data, sandbox, dan mekanisme penolakan/pemenuhan.',
      content: `<h2>Permintaan Data</h2>
<p>Tim pengawasan menyusun surat permintaan data kepada pimpinan unit Klien Pengawasan.</p>
<h3>Batas Waktu Penyampaian Data</h3>
<ul>
  <li>Penugasan &ge; 15 hari: <strong>4 hari kalender</strong></li>
  <li>Penugasan 10 - 15 hari: <strong>3 hari kalender</strong></li>
  <li>Penugasan &lt; 10 hari: <strong>2 hari kalender</strong></li>
</ul>
<h3>Ketentuan Khusus</h3>
<ul>
  <li><strong>Sandbox</strong>: Untuk data besar/sensitif, tim dapat meminta akses ke infrastruktur khusus (sandbox) yang memiliki lingkungan akurat seperti data sebenarnya.</li>
  <li><strong>Analisis oleh Klien</strong>: Jika raw data tidak bisa diberikan, tim dapat meminta hasil analisis data oleh klien.</li>
</ul>
<h3>Eskalasi Jika Data Tidak Diberikan</h3>
<p>Tim dapat melakukan eskalasi ke pimpinan, mengeluarkan Peringatan Pertama, atau menyusun BA tidak memberikan data.</p>
<p>Setiap penyerahan didokumentasikan dengan <strong>Berita Acara Pemenuhan Data</strong>.</p>`,
      tags: ['data', 'sandbox', 'BA'],
      related: ['pengujian-substantif']
    },
    {
      id: 'pengujian-substantif',
      title: 'Pelaksanaan Pengujian Substantif',
      category: 'proses-pengawasan',
      summary: 'Pelaksanaan pengujian populasi vs sampel, serta Record of Work Done (RoWD).',
      content: `<h2>Pelaksanaan Pengujian Substantif</h2>
<p>Tim pengawasan melaksanakan prosedur pengujian sesuai pembagian tugas di modul AMS. Setiap pelaksanaan didokumentasikan pada bagian <strong>Record of Work Done (RoWD)</strong> di AMS.</p>
<h3>Populasi vs Sampel</h3>
<ul>
  <li><strong>Pengujian Populasi</strong>: Diutamakan, dengan memanfaatkan platform Continuous Monitoring Continuous Auditing (CMCA) atau jika data sudah realtime di SLDK.</li>
  <li><strong>Pengujian Sampling</strong>: Dilakukan jika populasi tidak memungkinkan. Metode sampling harus dijelaskan (apakah hasilnya bisa diproyeksikan ke populasi atau tidak).</li>
</ul>
<p>Bukti yang dikumpulkan harus cukup (kuantitas) dan berkualitas (relevan, andal, kompeten, ekstensif).</p>`,
      tags: ['pengujian', 'substantif', 'RoWD', 'AMS', 'populasi'],
      related: ['teknik-sampling', 'jenis-bukti']
    },
    {
      id: 'teknik-sampling',
      title: 'Teknik Sampling',
      category: 'proses-pengawasan',
      summary: 'Penggunaan sampel statistik dan non-statistik dalam pengujian.',
      content: `<h2>Teknik Sampling</h2>
<h3>Statistical Sampling</h3>
<p>Ukuran sampel ditentukan objektif dengan rumus matematis, dipilih secara acak, dan diekstrapolasi untuk menarik simpulan populasi.</p>
<ul>
  <li><strong>Random Sampling</strong>: Acak dari populasi (contoh: 250 dari 1,2 juta transaksi).</li>
  <li><strong>Systematic Sampling</strong>: Pengambilan berdasarkan interval (contoh: setiap transaksi ke-300).</li>
  <li><strong>Stratified Sampling</strong>: Membagi populasi ke strata (besar, sedang, kecil) lalu mengambil sampel dari tiap strata.</li>
  <li><strong>Monetary Unit Sampling (MUS) / PPS</strong>: Transaksi bernilai besar memiliki peluang lebih tinggi untuk dipilih.</li>
</ul>
<h3>Non-Statistical Sampling</h3>
<p>Berdasarkan pertimbangan profesional auditor, pengalaman, atau hasil trigger anomali CMCA. Hasil pengujian hanya berlaku untuk item yang diuji dan tidak dapat diekstrapolasi.</p>`,
      tags: ['sampling', 'statistik', 'MUS'],
      related: ['pengujian-substantif']
    },
    {
      id: 'jenis-bukti',
      title: 'Jenis Bukti Pengawasan',
      category: 'proses-pengawasan',
      summary: 'Bukti fisik, dokumen, analisis, dan keterangan.',
      content: `<h2>Jenis Bukti Pengawasan</h2>
<p>Bukti yang dikumpulkan harus relevan, andal, dan cukup. Jenis-jenisnya meliputi:</p>
<ol>
  <li><strong>Bukti Fisik</strong>: Diperoleh dari pengamatan langsung (observasi, inventarisasi, foto).</li>
  <li><strong>Bukti Dokumen</strong>: Fisik atau elektronik. Pengujiannya meliputi verifikasi, cek, footing, cross footing, vouching, trasir, scanning, dan rekonsiliasi.</li>
  <li><strong>Bukti Analisis</strong>: Hasil olah data untuk melihat kecenderungan anomali.</li>
  <li><strong>Bukti Keterangan</strong>: Informasi dari pihak lain (kuesioner, wawancara, konfirmasi).</li>
</ol>
<p>Wawancara dituangkan dalam Berita Acara Permintaan Keterangan (BAPK).</p>`,
      tags: ['bukti', 'fisik', 'dokumen', 'analisis', 'keterangan'],
      related: ['konfirmasi-pihak-ketiga']
    },
    {
      id: 'konfirmasi-pihak-ketiga',
      title: 'Konfirmasi Pihak Ketiga',
      category: 'proses-pengawasan',
      summary: 'Memperkuat bukti melalui konfirmasi data kepada eksternal/pihak ketiga.',
      content: `<h2>Konfirmasi Pihak Ketiga</h2>
<p>Bertujuan menguji keandalan data internal dan mengidentifikasi anomali/penyimpangan.</p>
<h3>Tahapan</h3>
<ol>
  <li>Penyesuaian perencanaan.</li>
  <li>Penetapan tujuan konfirmasi.</li>
  <li>Identifikasi pihak ketiga.</li>
  <li>Penetapan ruang lingkup dan metode.</li>
  <li>Penyusunan instrumen dan pelaksanaan.</li>
</ol>
<h3>Tiga Metode Konfirmasi</h3>
<ul>
  <li><strong>Permintaan Data Dukung</strong>: Meminta data pembanding langsung.</li>
  <li><strong>Kuesioner/Permintaan Keterangan</strong>: Pertanyaan tertulis yang relevan dan netral.</li>
  <li><strong>Kunjungan Lapangan</strong>: Observasi fisik, wawancara langsung, dan perbandingan dengan dokumen internal.</li>
</ul>`,
      tags: ['konfirmasi', 'pihak ketiga', 'bukti'],
      related: ['jenis-bukti']
    },
    {
      id: 'analisis-akar-masalah',
      title: 'Analisis Akar Masalah (Root Cause Analysis)',
      category: 'proses-pengawasan',
      summary: 'Penggunaan 5 Whys dan pendekatan People, Process, Technology (PPT).',
      content: `<h2>Analisis Akar Masalah (Root Cause Analysis / RCA)</h2>
<p>Gap antara kondisi dan kriteria (potensi temuan) harus dianalisis akar masalahnya dengan beralih dari fokus operasional ke strategis.</p>
<h3>Metode 5 Whys</h3>
<p>Menanyakan "mengapa" secara berulang hingga menemukan akar penyebab terdalam, tidak sekadar gejala atau penyebab operasional.</p>
<h3>Pendekatan People, Process, and Technology (PPT)</h3>
<ul>
  <li><strong>People</strong>: Analisis kompetensi, beban kerja, intensi/fraud, budaya kerja. Jika ada indikasi fraud, segera lapor ke IBI.</li>
  <li><strong>Process</strong>: Analisis SOP, kebijakan, koordinasi, pengendalian tidak dijalankan.</li>
  <li><strong>Technology</strong>: Analisis tata kelola data, keamanan sistem, hardware/software, downtime.</li>
</ul>
<h3>Manfaat RCA</h3>
<p>Mencegah temuan berulang, menemukan pengendalian yang hilang, dan menghasilkan rekomendasi yang tepat sasaran secara strategis.</p>`,
      tags: ['RCA', '5 Whys', 'PPT', 'akar masalah'],
      related: ['perumusan-temuan']
    },
    {
      id: 'perumusan-temuan',
      title: 'Perumusan Temuan',
      category: 'proses-pengawasan',
      summary: 'Unsur-unsur temuan (Kondisi, Kriteria, Sebab, Akibat, Rekomendasi) dan kodefikasinya.',
      content: `<h2>Perumusan Temuan</h2>
<p>Tim menyusun temuan bila terdapat ketidaksesuaian signifikan (gap) antara kondisi dengan kriteria. Bisa berupa temuan positif (lebih baik dari kriteria) atau negatif.</p>
<h3>Unsur Temuan</h3>
<ul>
  <li><strong>Kondisi</strong>: Fakta realitas kelemahan yang terjadi (keterjadian risiko).</li>
  <li><strong>Kriteria</strong>: Standar atau harapan yang seharusnya terjadi (UU, SOP).</li>
  <li><strong>Sebab</strong>: Akar permasalahan (PPT) mengapa kondisi menyimpang dari kriteria.</li>
  <li><strong>Akibat</strong>: Dampak finansial, reputasi, atau pidana.</li>
  <li><strong>Rekomendasi</strong>: Usulan tindakan perbaikan yang menyasar 'Sebab' untuk menghilangkan gap.</li>
</ul>
<h3>Kodefikasi</h3>
<p>Setiap temuan, sebab, dan rekomendasi diklasifikasikan dengan kode tertentu (misal: A01 untuk kompetensi pegawai, B01 untuk kelemahan SOP, C02 untuk keamanan TI).</p>`,
      tags: ['temuan', 'unsur temuan', 'kodefikasi'],
      related: ['dts', 'analisis-akar-masalah']
    },
    {
      id: 'dts',
      title: 'Daftar Temuan Sementara (DTS)',
      category: 'proses-pengawasan',
      summary: 'Penuangan potensi temuan beserta unsur temuan ke dalam DTS untuk ditanggapi Klien.',
      content: `<h2>Daftar Temuan Sementara (DTS)</h2>
<p>Tim menyusun DTS yang berisi simpulan pengujian (Kondisi, Kriteria, Sebab, Akibat, Rekomendasi). Jika ada temuan fraud, diteruskan ke Inspektorat Bidang Investigasi (IBI).</p>
<h3>Isi DTS</h3>
<ul>
  <li>Daftar temuan (oleh Auditor).</li>
  <li>Tanggapan Klien Pengawasan.</li>
  <li>Rencana Aksi.</li>
  <li>Timeline/jatuh tempo rencana aksi.</li>
</ul>
<p>DTS disampaikan kepada Klien untuk dimintakan tanggapan tertulis. Tim wajib menilai tanggapan Klien; jika tanggapan Klien valid, auditor dapat memperbaiki simpulan. Manfaatnya agar kedua belah pihak dapat berdiskusi awal menyepakati rencana aksi yang layak.</p>`,
      tags: ['DTS', 'temuan sementara', 'tanggapan'],
      related: ['exit-meeting', 'perumusan-temuan']
    },
    {
      id: 'exit-meeting',
      title: 'Exit Meeting & BAPHP',
      category: 'proses-pengawasan',
      summary: 'Pembahasan akhir, penyusunan BAPHP, dan mekanisme penyelesaian dispute.',
      content: `<h2>Exit Meeting dan BAPHP</h2>
<p>Pertemuan akhir (exit meeting) dihadiri tim pengawasan dan pimpinan Klien Pengawasan untuk membahas hasil pengawasan. Kesepakatan dituangkan dalam <strong>Berita Acara Pembahasan Hasil Pengawasan (BAPHP)</strong>.</p>
<h3>Isi BAPHP</h3>
<ul>
  <li>Temuan (Kondisi, Kriteria, Sebab, Akibat, Rekomendasi).</li>
  <li>Tanggapan klien dan Tanggapan atas Tanggapan (jika ada dispute).</li>
  <li>Daftar data yang diminta vs diperoleh.</li>
  <li>Rekomendasi pemutakhiran profil risiko untuk UPR Klien.</li>
</ul>
<h3>Eskalasi Ketidaksepakatan</h3>
<p>Jika tidak sepakat, BAPHP ditandatangani dengan catatan "tidak disepakati". Jika klien menolak tanda tangan, eskalasi dilakukan ke pimpinan Eselon II/Eselon I, atau Irjen meminta <strong>Komite Audit</strong> untuk melakukan mediasi.</p>`,
      tags: ['exit meeting', 'BAPHP', 'dispute', 'mediasi'],
      related: ['dts', 'laporan-hasil-pengawasan']
    },
    {
      id: 'laporan-hasil-pengawasan',
      title: 'Laporan Hasil Pengawasan (LHP)',
      category: 'pelaporan',
      summary: 'Bentuk LHP (Surat/Bab), batas waktu penyampaian, dan struktur laporan.',
      content: `<h2>Laporan Hasil Pengawasan (LHP)</h2>
<p>LHP disusun berdasarkan BAPHP. Disampaikan kepada Klien paling lambat <strong>10 hari kerja</strong> sejak BAPHP ditandatangani.</p>
<h3>Bentuk Pelaporan</h3>
<ul>
  <li><strong>Surat Hasil Pengawasan (SHP)</strong>: Naskah dinas berisi ikhtisar eksekutif (tujuan, simpulan, temuan material, rekomendasi).</li>
  <li><strong>Bab</strong>: Lampiran SHP yang berisi detail lengkap. Strukturnya meliputi:
    <ul>
      <li>Cover Laporan & Daftar Isi.</li>
      <li>Ikhtisar Eksekutif.</li>
      <li>Dasar Hukum, Tujuan, Ruang Lingkup.</li>
      <li>Metodologi & Gambaran Umum.</li>
      <li>Uraian Hasil Pengawasan (Temuan Positif & Negatif, RCA, dll).</li>
      <li>Apresiasi & Lampiran.</li>
    </ul>
  </li>
</ul>
<p>LHP didistribusikan kepada pihak internal (Klien, Eselon I, UKI) dan eksternal (dengan watermark rahasia).</p>`,
      tags: ['LHP', 'pelaporan', 'SHP'],
      related: ['laporan-temuan-segera', 'exit-meeting']
    },
    {
      id: 'laporan-temuan-segera',
      title: 'Laporan Temuan Segera (LTS)',
      category: 'pelaporan',
      summary: 'Diterbitkan saat pengawasan masih berlangsung untuk isu kritikal.',
      content: `<h2>Laporan Temuan Segera (LTS)</h2>
<p>Tim Pengawasan dapat menyusun LTS tanpa harus menunggu selesainya suatu penugasan jika:</p>
<ul>
  <li>Terdapat isu atau kondisi material/signifikan yang perlu segera ditindaklanjuti Klien.</li>
  <li>Terdapat permintaan khusus dari Pimpinan Kementerian Keuangan.</li>
</ul>
<p>LTS memuat informasi kondisi minimal, akibat/potensi akibat, dan rekomendasi cepat. Penerbitan LTS tidak menghilangkan kewajiban menyusun LHP akhir. Isu di LTS tetap dimasukkan ke dalam LHP beserta status penyelesaiannya.</p>`,
      tags: ['LTS', 'pelaporan', 'isu kritikal'],
      related: ['laporan-hasil-pengawasan']
    },
    {
      id: 'tlrhp',
      title: 'Tindak Lanjut Rekomendasi Hasil Pengawasan (TLRHP)',
      category: 'pelaporan',
      summary: 'Mekanisme penyampaian via SMPI, penilaian auditor, dan 4 status tindak lanjut.',
      content: `<h2>Tindak Lanjut Rekomendasi Hasil Pengawasan (TLRHP)</h2>
<p>Klien wajib menindaklanjuti rekomendasi dan mengunggah dokumen bukti melalui aplikasi <strong>SMPI</strong> (Sistem Manajemen Pengawasan Intern).</p>
<h3>Penilaian oleh Tim</h3>
<p>Auditor menelaah bukti. Jika klien menindaklanjuti dengan cara berbeda namun lebih efektif, tim dapat menerima hal tersebut (tidak kaku pada rekomendasi awal).</p>
<h3>4 Status Tindak Lanjut</h3>
<ol>
  <li><strong>Sesuai Rekomendasi</strong>: Tindak lanjut telah memadai.</li>
  <li><strong>Belum Sesuai</strong>: Masih dalam proses atau belum tuntas sepenuhnya.</li>
  <li><strong>Belum Ditindaklanjuti</strong>: Belum ada progres sama sekali dari klien.</li>
  <li><strong>Rekomendasi Tidak Dapat Ditindaklanjuti (RTDD)</strong>: Dengan alasan sah dan telah dinilai tim penelaah.</li>
</ol>`,
      tags: ['tindak lanjut', 'TLRHP', 'SMPI'],
      related: ['rtdd', 'smpi']
    },
    {
      id: 'rtdd',
      title: 'Rekomendasi Tidak Dapat Ditindaklanjuti (RTDD)',
      category: 'pelaporan',
      summary: '5 kriteria RTDD, mekanisme pengajuan, dan Tim Penelaah.',
      content: `<h2>Rekomendasi Tidak Dapat Ditindaklanjuti (RTDD)</h2>
<p>Rekomendasi dapat diubah statusnya menjadi RTDD jika memenuhi salah satu dari 5 kriteria:</p>
<ol>
  <li>Penanggung jawab sudah tidak aktif (pensiun, meninggal, kabur).</li>
  <li>Nilai temuan kurang material namun penyelesaian berlarut-larut.</li>
  <li><strong>Management Accepts Risk</strong>: Manajemen secara formal bersedia menanggung risiko jika tidak ditindaklanjuti.</li>
  <li>Rekomendasi tidak memadai (salah sasaran, kadaluwarsa, beda kewenangan).</li>
  <li>Pertimbangan lain yang sah (force majeure, proses peradilan, vendor bangkrut).</li>
</ol>
<h3>Mekanisme Penyelesaian</h3>
<p>Klien mengajukan usulan RTDD dengan dokumen pendukung. <strong>Tim Penelaah Itjen</strong> (Auditor Utama, Madya, Bagian Hukum) akan menganalisis. Hasilnya ditetapkan dalam Berita Acara (bisa ditolak atau disetujui menjadi RTDD).</p>`,
      tags: ['RTDD', 'tindak lanjut', 'management accepts risk'],
      related: ['tlrhp']
    },
    {
      id: 'deteksi-fraud',
      title: 'Penguatan Deteksi Fraud',
      category: 'proses-pengawasan',
      summary: 'Perencanaan, pelaksanaan deteksi dengan 5W+1H, dan kata kunci anomali.',
      content: `<h2>Penguatan Deteksi Fraud</h2>
<p>Inspektorat Teknis melakukan identifikasi awal untuk memetakan titik rawan fraud melalui data historis IBI dan analitik CMCA.</p>
<h3>Pelaksanaan Deteksi</h3>
<p>Fokus pada pengumpulan bukti konfirmasi, profiling pegawai, dan penerapan <strong>Analisis 5W+1H</strong> (Who, What, Where, When, Why, How). Jika unsur 5W+1H terpenuhi, kasus dilimpahkan kepada IBI untuk diinvestigasi.</p>
<h3>Kata Kunci Penting Deteksi</h3>
<ul>
  <li><strong>Anomali</strong>: Aneh karena tidak sama dengan kebiasaan. Tidak otomatis salah, namun harus ditelusuri.</li>
  <li><strong>Illogical</strong>: Aneh karena tidak mungkin benar menurut logika atau proses. Kuat mengarah ke kecurangan.</li>
  <li><strong>Unusual</strong>: Aneh karena mencolok dan tidak lazim.</li>
</ul>`,
      tags: ['fraud', 'investigasi', '5W1H', 'anomali'],
      related: ['contoh-kasus-fraud']
    },
    {
      id: 'contoh-kasus-fraud',
      title: 'Contoh Kasus Deteksi Fraud',
      category: 'proses-pengawasan',
      summary: 'Empat contoh deteksi fraud: BTD, Lelang, Penilaian, SP2DK.',
      content: `<h2>Contoh Kasus Deteksi Fraud</h2>
<p>Empat contoh end-to-end pendeteksian indikasi fraud oleh auditor:</p>
<ol>
  <li><strong>Barang Tidak Dikuasai (BTD) Barang Kiriman</strong>: Manipulasi pencacahan barang. Ditemukan dokumentasi di luar jam kerja, tanpa petugas gudang, dan perbedaan jenis/jumlah fisik barang (Misappropriation Asset).</li>
  <li><strong>Penetapan Pemenang Lelang KPKNL</strong>: Pejabat lelang menggunakan nominee (perantara) untuk memenangkan lelang mobil dinas (Conflict of Interest / Bid Rigging). Terlacak dari data Samsat (konfirmasi pihak ketiga).</li>
  <li><strong>Penilaian Aset KPKNL</strong>: Penilai BMN meminta honor ganda (multiple reimbursement) dari Kemenkeu dan satker pemohon. Terlacak dari verifikasi silang Bendahara Entitas.</li>
  <li><strong>Pengawasan Pajak (SP2DK)</strong>: Penurunan nilai potensi pajak secara tidak logis antara potensi awal dan akhir. Ditemukan transaksi pertemuan di luar kantor antara AR dan Wajib Pajak (Korupsi/Gratifikasi).</li>
</ol>`,
      tags: ['kasus fraud', 'BTD', 'lelang', 'pajak', 'BMN'],
      related: ['deteksi-fraud']
    },
    {
      id: 'pemutakhiran-risiko',
      title: 'Pemutakhiran Risiko Hasil Pengawasan',
      category: 'proses-pengawasan',
      summary: 'Peran 3 Lini dalam reassessment profil risiko berdasarkan temuan pengawasan.',
      content: `<h2>Pemutakhiran Risiko Hasil Pengawasan</h2>
<p>Tindak lanjut temuan pengawasan tidak hanya memperbaiki kesalahan finansial, namun wajib memutakhirkan <strong>Profil Risiko</strong> organisasi.</p>
<h3>Peran Tiga Lini</h3>
<ul>
  <li><strong>Lini Ketiga (Auditor)</strong>: Memantau dan mendorong UPR melakukan reassessment sesuai BAPHP.</li>
  <li><strong>Lini Kedua (UKI)</strong>: Asistensi, konsultasi, dan validasi pemutakhiran oleh UPR Klien.</li>
  <li><strong>Lini Pertama (UPR Klien)</strong>: Mengelompokkan temuan dan melakukan reassessment.</li>
</ul>
<h3>Dampak Hasil Pengawasan Terhadap Risiko</h3>
<ol>
  <li><strong>Merubah Besaran Risiko</strong>: Jika temuan terjadi pada risiko yang ada di RCM/Profil, level kemungkinan/dampaknya disesuaikan kembali (naik/turun).</li>
  <li><strong>Penambahan Risiko Baru</strong>: Jika temuan sebelumnya tidak ada di Profil Risiko.</li>
  <li><strong>Mitigasi Baru</strong>: Rekomendasi Itjen dijadikan aktivitas mitigasi baru di piagam risiko.</li>
  <li><strong>Loss Event Database (LED)</strong>: Setiap temuan keterjadian dicatat dalam LED.</li>
</ol>`,
      tags: ['profil risiko', 'UPR', 'LED', 'reassessment'],
      related: ['risk-control-matrix', 'tlrhp']
    },
    {
      id: 'ais',
      title: 'Assurance Intelligence System (AIS)',
      category: 'instrumen',
      summary: 'Sistem kecerdasan buatan untuk identifikasi risiko dan tema pengawasan.',
      content: `<h2>Assurance Intelligence System (AIS)</h2>
<p>AIS merupakan teknologi berbasis AI yang digunakan pada tahap perencanaan pengawasan untuk menghasilkan ranking dan deskripsi risiko probis Kemenkeu.</p>
<h3>Fungsi Utama</h3>
<ul>
  <li><strong>Tagging Probis</strong>: Memetakan regulasi, arahan menteri, laporan masyarakat, dan modus fraud ke proses bisnis terkait secara otomatis.</li>
  <li><strong>Kuantifikasi & Agregasi Skor</strong>: Menghitung nilai total risiko secara numerik dari berbagai input.</li>
  <li><strong>Output Ranking</strong>: Memberikan rekomendasi tema pengawasan berdasarkan prioritas risiko terbesar.</li>
</ul>
<p>Hasil AIS menjadi referensi awal bagi Koordinator Tim Pengawasan dalam menyusun PKPT.</p>`,
      tags: ['AIS', 'AI', 'sistem', 'perencanaan'],
      related: ['ais-perencanaan', 'ams']
    },
    {
      id: 'ams',
      title: 'Audit Management System (AMS)',
      category: 'instrumen',
      summary: 'Platform manajemen seluruh siklus penugasan audit dari awal hingga akhir.',
      content: `<h2>Audit Management System (AMS)</h2>
<p>Sistem utama yang mendokumentasikan seluruh tahapan pengawasan intern (end-to-end), mulai dari perencanaan hingga pelaporan.</p>
<h3>Penggunaan di Setiap Tahap</h3>
<ul>
  <li><strong>Perencanaan</strong>: Input proposal pengawasan, kesepakatan tema, dan PKPT.</li>
  <li><strong>Persiapan</strong>: Dokumentasi tujuan, ruang lingkup, dan penyusunan Program Kerja Asurans (PKA).</li>
  <li><strong>Pelaksanaan</strong>: Auditor mencatat Record of Work Done (RoWD), melampirkan kertas kerja, dan menyusun DTS.</li>
  <li><strong>Pelaporan & Reviu</strong>: Reviu berjenjang dari Ketua Tim, Pengendali Teknis, hingga Pengendali Mutu dilakukan dan tercatat digital dalam sistem.</li>
</ul>`,
      tags: ['AMS', 'manajemen audit', 'kertas kerja'],
      related: ['ais', 'smpi']
    },
    {
      id: 'cmca',
      title: 'Continuous Monitoring Continuous Auditing (CMCA)',
      category: 'instrumen',
      summary: 'Otomatisasi pengujian data realtime populatif untuk mendeteksi anomali.',
      content: `<h2>Continuous Monitoring Continuous Auditing (CMCA)</h2>
<p>Metodologi pengawasan terotomasi yang menguji populasi data secara elektronik, kontinu, dan realtime (mendekati realtime) untuk mendeteksi anomali (warning & event).</p>
<h3>Fungsi CMCA</h3>
<ul>
  <li><strong>Populasi Data</strong>: Bergeser dari sampling ke analisis populasi 100%.</li>
  <li><strong>Deteksi Dini</strong>: Memberikan peringatan dini (warning) sebelum risiko membesar.</li>
  <li><strong>Trigger Audit</strong>: Anomali yang terus muncul atau bernilai tinggi otomatis menjadi pemicu penugasan audit (Non-Statistical Sampling).</li>
</ul>
<p>Hasil CMCA harus ditindaklanjuti oleh Lini Pertama. Jika anomali divalidasi sebagai "True Positive", maka risiko benar terjadi dan dicatat di LED.</p>`,
      tags: ['CMCA', 'data analytics', 'realtime', 'anomali'],
      related: ['teknik-sampling', 'ams']
    },
    {
      id: 'smpi',
      title: 'Sistem Manajemen Pengawasan Intern (SMPI)',
      category: 'instrumen',
      summary: 'Sistem pemantauan tindak lanjut atas rekomendasi hasil pengawasan.',
      content: `<h2>Sistem Manajemen Pengawasan Intern (SMPI)</h2>
<p>Aplikasi yang khusus menjembatani antara Inspektorat dan Klien Pengawasan pasca penerbitan LHP untuk pemantauan tindak lanjut (TLRHP).</p>
<h3>Mekanisme Penggunaan</h3>
<ul>
  <li><strong>Klien Pengawasan</strong>: Mengunggah dokumen/bukti penyelesaian tindak lanjut sesuai rencana aksi.</li>
  <li><strong>Auditor Itjen</strong>: Menelaah bukti yang diunggah dan memberikan status/penilaian (Sesuai, Belum Sesuai, Belum Ditindaklanjuti, atau RTDD).</li>
</ul>
<p>SMPI memastikan seluruh rekomendasi terpantau status penyelesaiannya secara real-time dan transparan.</p>`,
      tags: ['SMPI', 'tindak lanjut', 'TLRHP'],
      related: ['tlrhp', 'rtdd']
    },
    {
      id: 'glosarium',
      title: 'Glosarium Istilah Pengawasan',
      category: 'glosarium',
      summary: 'Kumpulan definisi istilah penting (AIS, AMS, BAPHP, CMCA, RCM, dll).',
      content: `<h2>Glosarium Istilah Pengawasan</h2>
<dl>
  <dt><strong>5 Whys</strong></dt>
  <dd>Teknik RCA untuk menemukan akar masalah dengan bertanya "Mengapa?" lima kali berurutan.</dd>

  <dt><strong>AIS (Assurance Intelligence System)</strong></dt>
  <dd>Sistem AI untuk memetakan dan meranking profil risiko probis Kemenkeu.</dd>

  <dt><strong>AMS (Audit Management System)</strong></dt>
  <dd>Aplikasi tata kelola dokumen audit secara menyeluruh.</dd>

  <dt><strong>BAPHP (Berita Acara Pembahasan Hasil Pengawasan)</strong></dt>
  <dd>Dokumen resmi kesepakatan akhir antara auditor dan auditi (exit meeting).</dd>

  <dt><strong>BTD (Barang Tidak Dikuasai)</strong></dt>
  <dd>Barang impor/ekspor di bawah pengawasan Bea Cukai yang belum diselesaikan kewajibannya.</dd>

  <dt><strong>CMCA (Continuous Monitoring Continuous Auditing)</strong></dt>
  <dd>Analisis data otomatis secara berkala pada populasi penuh untuk mendeteksi anomali.</dd>

  <dt><strong>DTS (Daftar Temuan Sementara)</strong></dt>
  <dd>Draf temuan yang disampaikan auditor untuk diklarifikasi auditi sebelum finalisasi BAPHP.</dd>

  <dt><strong>ERM (Enterprise Risk Management)</strong></dt>
  <dd>Manajemen risiko korporasi/kementerian secara keseluruhan.</dd>

  <dt><strong>LHP (Laporan Hasil Pengawasan)</strong></dt>
  <dd>Laporan akhir formal hasil audit. Terdiri dari Surat (SHP) dan Bab lampiran.</dd>

  <dt><strong>LTS (Laporan Temuan Segera)</strong></dt>
  <dd>Laporan insidental selama audit berlangsung jika ditemukan kondisi yang mendesak.</dd>

  <dt><strong>PKPT (Program Kerja Pengawasan Tahunan)</strong></dt>
  <dd>Rencana induk operasional audit tahunan Itjen.</dd>

  <dt><strong>RCM (Risk Control Matrix)</strong></dt>
  <dd>Matriks yang memetakan risiko, penyebab, dan pengendalian (juga disebut PRPP).</dd>

  <dt><strong>RTDD (Rekomendasi Tidak Dapat Ditindaklanjuti)</strong></dt>
  <dd>Status akhir rekomendasi jika auditi memiliki alasan sah untuk tidak menyelesaikannya.</dd>

  <dt><strong>SMPI (Sistem Manajemen Pengawasan Intern)</strong></dt>
  <dd>Aplikasi untuk memonitor progres penyelesaian tindak lanjut (TLRHP).</dd>

  <dt><strong>TLRHP (Tindak Lanjut Rekomendasi Hasil Pengawasan)</strong></dt>
  <dd>Aksi perbaikan manajemen atas temuan Itjen.</dd>

  <dt><strong>UPR (Unit Pemilik Risiko)</strong></dt>
  <dd>Unit kerja operasional (Lini Pertama) yang memegang kewenangan mengelola risikonya sendiri.</dd>
</dl>`,
      tags: ['glosarium', 'definisi', 'istilah'],
      related: []
    }
  ]
};
