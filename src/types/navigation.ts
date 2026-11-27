export type PageId =
  | 'beranda'
  | 'lingkaran'
  | 'kuadran'
  | 'batas'
  | 'tabelgrafik'
  | 'berelasi'
  | 'prediksi'
  | 'rangkuman';

export interface PageMeta {
  id: PageId;
  order: number;
  shortLabel: string;
  title: string;
  discoveryPhase: string;
  durationLabel: string;
}

export const PAGES: PageMeta[] = [
  {
    id: 'beranda',
    order: 1,
    shortLabel: 'Beranda',
    title: 'Beranda',
    discoveryPhase: 'Stimulasi',
    durationLabel: '~5 menit',
  },
  {
    id: 'lingkaran',
    order: 2,
    shortLabel: 'Lingkaran & Nilai',
    title: 'Lingkaran Satuan, Sinus & Kosinus',
    discoveryPhase: 'Identifikasi & Pengumpulan Data',
    durationLabel: '~15 menit',
  },
  {
    id: 'kuadran',
    order: 3,
    shortLabel: 'Tanda Kuadran',
    title: 'Eksplorasi Tanda Sinus & Kosinus',
    discoveryPhase: 'Pengolahan Data',
    durationLabel: '~10 menit',
  },
  {
    id: 'batas',
    order: 4,
    shortLabel: 'Sudut Batas',
    title: 'Sudut Batas pada Sumbu Koordinat',
    discoveryPhase: 'Pengolahan Data',
    durationLabel: '~10 menit',
  },
  {
    id: 'tabelgrafik',
    order: 5,
    shortLabel: 'Tabel & Grafik',
    title: 'Lingkaran Satuan, Tabel & Grafik Sinus–Kosinus',
    discoveryPhase: 'Pembuktian Keterhubungan',
    durationLabel: '~20 menit',
  },
  {
    id: 'berelasi',
    order: 6,
    shortLabel: 'Sudut Berelasi',
    title: 'Sudut Berelasi (> 90° hingga 360°)',
    discoveryPhase: 'Pembuktian Simetri',
    durationLabel: '~15 menit',
  },
  {
    id: 'prediksi',
    order: 7,
    shortLabel: 'Latihan Prediksi',
    title: 'Aktivitas Prediksi dan Alasan Matematis',
    discoveryPhase: 'Generalisasi',
    durationLabel: '~10 menit',
  },
  {
    id: 'rangkuman',
    order: 8,
    shortLabel: 'Rangkuman',
    title: 'Rangkuman & Refleksi 1 Pertemuan',
    discoveryPhase: 'Refleksi',
    durationLabel: '~5 menit',
  },
];
