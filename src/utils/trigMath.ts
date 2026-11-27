export type TrigSign = 'Positif' | 'Negatif' | 'Nol' | 'Tidak terdefinisi';

export type AnglePosition =
  | 'Kuadran I'
  | 'Kuadran II'
  | 'Kuadran III'
  | 'Kuadran IV'
  | 'Sumbu X positif'
  | 'Sumbu Y positif'
  | 'Sumbu X negatif'
  | 'Sumbu Y negatif';

export interface ExactAngleEntry {
  deg: number;
  cosExact: string;
  sinExact: string;
  tanExact: string | null; // null means Tidak terdefinisi
}

export interface TrigValues {
  deg: number;
  rad: number;
  x: number; // cos(theta)
  y: number; // sin(theta)
  cos: number;
  sin: number;
  tan: number | null; // null when cos === 0 (90°, 270°)
  cosExact: string;
  sinExact: string;
  tanExact: string;
  cosDecimal: string;
  sinDecimal: string;
  tanDecimal: string;
  isExact: boolean;
  isBoundary: boolean;
  position: AnglePosition;
  quadrantNumber: 1 | 2 | 3 | 4 | null;
  sinSign: TrigSign;
  cosSign: TrigSign;
  tanSign: TrigSign;
}

export const SPECIAL_ANGLES: number[] = [
  0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360,
];

export const BOUNDARY_ANGLES: number[] = [0, 90, 180, 270, 360];

const EXACT_ANGLE_MAP: Record<number, ExactAngleEntry> = {
  0: { deg: 0, cosExact: '1', sinExact: '0', tanExact: '0' },
  30: { deg: 30, cosExact: '√3/2', sinExact: '1/2', tanExact: '√3/3' },
  45: { deg: 45, cosExact: '√2/2', sinExact: '√2/2', tanExact: '1' },
  60: { deg: 60, cosExact: '1/2', sinExact: '√3/2', tanExact: '√3' },
  90: { deg: 90, cosExact: '0', sinExact: '1', tanExact: null },
  120: { deg: 120, cosExact: '-1/2', sinExact: '√3/2', tanExact: '-√3' },
  135: { deg: 135, cosExact: '-√2/2', sinExact: '√2/2', tanExact: '-1' },
  150: { deg: 150, cosExact: '-√3/2', sinExact: '1/2', tanExact: '-√3/3' },
  180: { deg: 180, cosExact: '-1', sinExact: '0', tanExact: '0' },
  210: { deg: 210, cosExact: '-√3/2', sinExact: '-1/2', tanExact: '√3/3' },
  225: { deg: 225, cosExact: '-√2/2', sinExact: '-√2/2', tanExact: '1' },
  240: { deg: 240, cosExact: '-1/2', sinExact: '-√3/2', tanExact: '√3' },
  270: { deg: 270, cosExact: '0', sinExact: '-1', tanExact: null },
  300: { deg: 300, cosExact: '1/2', sinExact: '-√3/2', tanExact: '-√3' },
  315: { deg: 315, cosExact: '√2/2', sinExact: '-√2/2', tanExact: '-1' },
  330: { deg: 330, cosExact: '√3/2', sinExact: '-1/2', tanExact: '-√3/3' },
  360: { deg: 360, cosExact: '1', sinExact: '0', tanExact: '0' },
};

const EPSILON = 1e-10;

export function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

/**
 * Normalizes an angle to [0, 360]. Keeps 360 distinct from 0 when explicitly 360
 * or a positive non-zero multiple of 360 (so boundary exploration 0° vs 360° works cleanly).
 */
export function normalizeAngle(deg: number): number {
  if (!Number.isFinite(deg)) return 0;
  if (deg === 360) return 360;
  const mod = ((deg % 360) + 360) % 360;
  if (deg > 0 && mod === 0) return 360;
  return mod;
}

export function cleanZero(val: number): number {
  return Math.abs(val) < EPSILON ? 0 : val;
}

export function formatDecimal(val: number, digits = 4): string {
  const cleaned = cleanZero(val);
  if (cleaned === 0) return '0';
  if (Math.abs(cleaned - 1) < EPSILON) return '1';
  if (Math.abs(cleaned + 1) < EPSILON) return '-1';
  if (Math.abs(cleaned - 0.5) < EPSILON) return '0,5';
  if (Math.abs(cleaned + 0.5) < EPSILON) return '-0,5';
  const fixed = cleaned.toFixed(digits);
  if (Number(fixed) === 0) return '0';
  return fixed.replace('.', ',');
}

export function formatCoordDecimal(val: number, digits = 2): string {
  const cleaned = cleanZero(val);
  if (cleaned === 0) return '0';
  if (Math.abs(cleaned - 1) < EPSILON) return '1';
  if (Math.abs(cleaned + 1) < EPSILON) return '-1';
  const fixed = cleaned.toFixed(digits);
  if (Number(fixed) === 0) return '0';
  return fixed.replace('.', ',');
}

export function getAnglePosition(deg: number): {
  position: AnglePosition;
  isBoundary: boolean;
  quadrantNumber: 1 | 2 | 3 | 4 | null;
} {
  const norm = normalizeAngle(deg);
  const mod = norm === 360 ? 0 : norm;

  if (Math.abs(mod - 0) < EPSILON) {
    return { position: 'Sumbu X positif', isBoundary: true, quadrantNumber: null };
  }
  if (Math.abs(mod - 90) < EPSILON) {
    return { position: 'Sumbu Y positif', isBoundary: true, quadrantNumber: null };
  }
  if (Math.abs(mod - 180) < EPSILON) {
    return { position: 'Sumbu X negatif', isBoundary: true, quadrantNumber: null };
  }
  if (Math.abs(mod - 270) < EPSILON) {
    return { position: 'Sumbu Y negatif', isBoundary: true, quadrantNumber: null };
  }

  if (mod > 0 && mod < 90) {
    return { position: 'Kuadran I', isBoundary: false, quadrantNumber: 1 };
  }
  if (mod > 90 && mod < 180) {
    return { position: 'Kuadran II', isBoundary: false, quadrantNumber: 2 };
  }
  if (mod > 180 && mod < 270) {
    return { position: 'Kuadran III', isBoundary: false, quadrantNumber: 3 };
  }
  return { position: 'Kuadran IV', isBoundary: false, quadrantNumber: 4 };
}

export function classifySign(val: number | null): TrigSign {
  if (val === null) return 'Tidak terdefinisi';
  const cleaned = cleanZero(val);
  if (cleaned > 0) return 'Positif';
  if (cleaned < 0) return 'Negatif';
  return 'Nol';
}

export function getTrigValues(rawDeg: number): TrigValues {
  const deg = normalizeAngle(rawDeg);
  const rad = degToRad(deg);

  const cos = cleanZero(Math.cos(rad));
  const sin = cleanZero(Math.sin(rad));
  const tan = Math.abs(cos) < EPSILON ? null : cleanZero(sin / cos);

  const rounded = Math.round(deg);
  const isIntAngle = Math.abs(deg - rounded) < EPSILON;
  const exactEntry = isIntAngle ? EXACT_ANGLE_MAP[rounded] : undefined;

  const cosDecimal = formatDecimal(cos);
  const sinDecimal = formatDecimal(sin);
  const tanDecimal = tan === null ? 'Tidak terdefinisi' : formatDecimal(tan);

  const { position, isBoundary, quadrantNumber } = getAnglePosition(deg);

  return {
    deg,
    rad,
    x: cos,
    y: sin,
    cos,
    sin,
    tan,
    cosExact: exactEntry ? exactEntry.cosExact : cosDecimal,
    sinExact: exactEntry ? exactEntry.sinExact : sinDecimal,
    tanExact: exactEntry
      ? exactEntry.tanExact ?? 'Tidak terdefinisi'
      : tanDecimal,
    cosDecimal,
    sinDecimal,
    tanDecimal,
    isExact: Boolean(exactEntry),
    isBoundary,
    position,
    quadrantNumber,
    sinSign: classifySign(sin),
    cosSign: classifySign(cos),
    tanSign: classifySign(tan),
  };
}

export type RelationType = '180-alpha' | '180+alpha' | '360-alpha';

export interface RelatedAngleInfo {
  alpha: number;
  relationType: RelationType;
  label: string;
  relatedDeg: number;
  baseValues: TrigValues;
  relatedValues: TrigValues;
  reflectionAxis: string;
  sinRelationFormula: string;
  cosRelationFormula: string;
  tanRelationFormula: string;
  coordTransformText: string;
}

export function getRelatedAngleInfo(
  rawAlpha: number,
  relationType: RelationType
): RelatedAngleInfo {
  const alpha = Math.max(1, Math.min(89, Math.round(rawAlpha)));
  const baseValues = getTrigValues(alpha);

  let relatedDeg = 180 - alpha;
  let label = `180° − ${alpha}°`;
  let reflectionAxis = 'Pencerminan terhadap sumbu Y';
  let sinRelationFormula = `sin(180° − α) = +sin α`;
  let cosRelationFormula = `cos(180° − α) = −cos α`;
  let tanRelationFormula = `tan(180° − α) = −tan α`;
  let coordTransformText = `(x, y) → (−x, y)`;

  if (relationType === '180+alpha') {
    relatedDeg = 180 + alpha;
    label = `180° + ${alpha}°`;
    reflectionAxis = 'Pencerminan melalui titik asal (0, 0)';
    sinRelationFormula = `sin(180° + α) = −sin α`;
    cosRelationFormula = `cos(180° + α) = −cos α`;
    tanRelationFormula = `tan(180° + α) = +tan α`;
    coordTransformText = `(x, y) → (−x, −y)`;
  } else if (relationType === '360-alpha') {
    relatedDeg = 360 - alpha;
    label = `360° − ${alpha}°`;
    reflectionAxis = 'Pencerminan terhadap sumbu X';
    sinRelationFormula = `sin(360° − α) = −sin α`;
    cosRelationFormula = `cos(360° − α) = +cos α`;
    tanRelationFormula = `tan(360° − α) = −tan α`;
    coordTransformText = `(x, y) → (x, −y)`;
  }

  return {
    alpha,
    relationType,
    label,
    relatedDeg,
    baseValues,
    relatedValues: getTrigValues(relatedDeg),
    reflectionAxis,
    sinRelationFormula,
    cosRelationFormula,
    tanRelationFormula,
    coordTransformText,
  };
}

export interface PredictionTask {
  id: string;
  objective: 'TP 1' | 'TP 2';
  category: 'sin' | 'cos' | 'batas' | 'grafik' | 'relasi';
  categoryLabel: string;
  angleDeg: number;
  prompt: string;
  options: string[];
  correctOption: string;
  correctFeedback: string;
  scaffoldingHint: string;
  showGraph?: boolean;
  relationInfo?: { alpha: number; type: RelationType };
}

export const PREDICTION_TASKS: PredictionTask[] = [
  {
    id: 'pred-sin-150',
    objective: 'TP 1',
    category: 'sin',
    categoryLabel: 'Tanda Sinus (> 90°)',
    angleDeg: 150,
    prompt: 'Pada sudut 150° (Kuadran II), bagaimana tanda dan nilai sin 150°?',
    options: [
      'Positif, bernilai 1/2 karena koordinat y berada di atas sumbu x',
      'Negatif, bernilai -1/2 karena sudut sudah melewati 90°',
      'Positif, bernilai √3/2 karena jarak ke sumbu y lebih panjang',
    ],
    correctOption: 'Positif, bernilai 1/2 karena koordinat y berada di atas sumbu x',
    correctFeedback:
      'Prediksimu tepat. Pada sudut 150°, titik P berada di Kuadran II: koordinat x negatif (-√3/2), tetapi koordinat y berada di atas sumbu x sehingga sin 150° = y = 1/2 (positif).',
    scaffoldingHint:
      'Periksa posisi titik P(150°) terhadap sumbu mendatar x. Apakah tinggi y berada di atas atau di bawah sumbu x?',
  },
  {
    id: 'pred-cos-240',
    objective: 'TP 1',
    category: 'cos',
    categoryLabel: 'Tanda Kosinus (> 90°)',
    angleDeg: 240,
    prompt: 'Pada sudut 240° (Kuadran III), bagaimana tanda dan nilai cos 240°?',
    options: [
      'Negatif, bernilai -1/2 karena titik P berada di sebelah kiri sumbu y',
      'Positif, bernilai 1/2 karena sudutnya berada di Kuadran III',
      'Negatif, bernilai -√3/2 karena nilai y-nya lebih panjang daripada x',
    ],
    correctOption: 'Negatif, bernilai -1/2 karena titik P berada di sebelah kiri sumbu y',
    correctFeedback:
      'Prediksimu tepat. Pada sudut 240°, titik P berada di Kuadran III (sebelah kiri sumbu y). Koordinat mendatar x bernilai negatif (-1/2), sehingga cos 240° = x = -1/2.',
    scaffoldingHint:
      'Ingat bahwa cos θ selalu sama dengan koordinat x. Di Kuadran III, titik P berada di sisi kiri atau kanan sumbu y?',
  },
  {
    id: 'pred-batas-270',
    objective: 'TP 1',
    category: 'batas',
    categoryLabel: 'Sudut Batas 270°',
    angleDeg: 270,
    prompt:
      'Sudut 270° berada tepat pada sumbu y negatif dengan koordinat P(0, -1). Berapakah nilai cos 270° dan sin 270°?',
    options: [
      'cos 270° = 0 dan sin 270° = -1',
      'cos 270° = -1 dan sin 270° = 0',
      'cos 270° = 0 dan sin 270° = 1',
    ],
    correctOption: 'cos 270° = 0 dan sin 270° = -1',
    correctFeedback:
      'Prediksimu tepat. Pada 270°, titik P berada tepat di sumbu y negatif (bukan di Kuadran III atau IV) dengan koordinat (x, y) = (0, -1). Karena x = cos θ dan y = sin θ, maka cos 270° = 0 dan sin 270° = -1.',
    scaffoldingHint:
      'Baca pasangan koordinat P(0, -1) secara berurutan: nilai pertama adalah x = cos θ, dan nilai kedua adalah y = sin θ.',
  },
  {
    id: 'pred-grafik-sin-180',
    objective: 'TP 1',
    category: 'grafik',
    categoryLabel: 'Lingkaran & Grafik Sinus',
    angleDeg: 180,
    prompt: 'Ketika sudut θ = 180°, di manakah posisi titik pada grafik y = sin θ?',
    options: [
      'Tepat di sumbu mendatar (nilai sin 180° = 0)',
      'Di puncak tertinggi (nilai sin 180° = 1)',
      'Di lembah terendah (nilai sin 180° = -1)',
    ],
    correctOption: 'Tepat di sumbu mendatar (nilai sin 180° = 0)',
    correctFeedback:
      'Prediksimu tepat. Pada 180°, titik P pada lingkaran satuan berada di (-1, 0). Karena grafik y = sin θ mengikuti koordinat y titik P, maka pada θ = 180° kurva sinus memotong nol (y = 0).',
    scaffoldingHint:
      'Lihat koordinat y pada titik P(-1, 0) saat θ = 180°. Grafik sinus selalu memetakan tinggi koordinat y.',
    showGraph: true,
  },
  {
    id: 'pred-grafik-cos-180',
    objective: 'TP 1',
    category: 'grafik',
    categoryLabel: 'Lingkaran & Grafik Kosinus',
    angleDeg: 180,
    prompt:
      'Pada sudut yang sama yaitu θ = 180°, mengapakah grafik y = cos θ justru berada di titik paling bawah (-1)?',
    options: [
      'Karena koordinat x titik P(180°) adalah -1 di sumbu x negatif',
      'Karena koordinat y titik P(180°) berada paling bawah lingkaran',
      'Karena semua grafik trigonometri bernilai -1 pada sudut 180°',
    ],
    correctOption: 'Karena koordinat x titik P(180°) adalah -1 di sumbu x negatif',
    correctFeedback:
      'Tepat sekali! Grafik y = cos θ memetakan nilai koordinat x titik P. Pada 180°, titik P(-1, 0) berada paling kiri pada lingkaran satuan sehingga x = cos 180° = -1.',
    scaffoldingHint:
      'Bandingkan kurva biru (cos) dan kurva ungu (sin) pada θ = 180°. Nilai mana yang berasal dari koordinat x = -1?',
    showGraph: true,
  },
  {
    id: 'pred-relasi-cos-330',
    objective: 'TP 2',
    category: 'relasi',
    categoryLabel: 'Sudut Berelasi (360° − α)',
    angleDeg: 330,
    prompt:
      'Sudut 330° sama dengan 360° − 30°. Manakah nilai dan alasan yang benar untuk cos 330°?',
    options: [
      'cos 330° = +cos 30° = √3/2 karena pencerminan terhadap sumbu x mempertahankan posisi kanan (x positif)',
      'cos 330° = -cos 30° = -√3/2 karena berada di Kuadran IV',
      'cos 330° = -sin 30° = -1/2 karena titik P berada di bawah sumbu x',
    ],
    correctOption:
      'cos 330° = +cos 30° = √3/2 karena pencerminan terhadap sumbu x mempertahankan posisi kanan (x positif)',
    correctFeedback:
      'Prediksimu tepat. Pencerminan terhadap sumbu x dari P(30°) ke P\'(330°) mengubah (x, y) menjadi (x, -y). Karena koordinat x tetap di sebelah kanan sumbu y, maka cos 330° = +cos 30° = √3/2.',
    scaffoldingHint:
      'Bandingkan titik P(30°) di Kuadran I dan titik P\'(330°) di Kuadran IV. Apakah koordinat x keduanya berada di sisi kanan yang sama?',
    relationInfo: { alpha: 30, type: '360-alpha' },
  },
  {
    id: 'pred-relasi-sin-225',
    objective: 'TP 2',
    category: 'relasi',
    categoryLabel: 'Sudut Berelasi (180° + α)',
    angleDeg: 225,
    prompt:
      'Sudut 225° dapat ditulis sebagai 180° + 45°. Berapakah nilai sin 225° dan apa alasan geometrisnya?',
    options: [
      '-√2/2 karena dicerminkan melalui titik asal ke Kuadran III sehingga koordinat y menjadi negatif (-y)',
      '+√2/2 karena sudut acuannya 45° sehingga tandanya tetap positif',
      '-1/2 karena berada di antara 180° dan 270°',
    ],
    correctOption:
      '-√2/2 karena dicerminkan melalui titik asal ke Kuadran III sehingga koordinat y menjadi negatif (-y)',
    correctFeedback:
      'Benar! Pencerminan melalui titik asal (0, 0) mengubah (x, y) pada 45° menjadi (-x, -y) pada 225°. Karena sin θ = y, maka sin 225° = -sin 45° = -√2/2.',
    scaffoldingHint:
      'Amati bayangan P\'(225°) terhadap titik asal (0, 0) dari P(45°). Berada di atas atau di bawah sumbu x-kah posisi P\'?',
    relationInfo: { alpha: 45, type: '180+alpha' },
  },
  {
    id: 'pred-alasan-sin-210',
    objective: 'TP 2',
    category: 'sin',
    categoryLabel: 'Alasan Matematis (> 90°)',
    angleDeg: 210,
    prompt:
      'Seorang siswa menyebutkan bahwa sin 210° = -1/2. Manakah alasan matematis yang paling tepat berdasarkan lingkaran satuan?',
    options: [
      'Karena 210° = 180° + 30° berada di Kuadran III di bawah sumbu x sehingga koordinat y = -sin 30° = -1/2',
      'Karena semua sudut yang lebih besar dari 90° selalu memiliki nilai sinus negatif',
      'Karena di Kuadran III koordinat x bernilai negatif sehingga sin 210° menjadi negatif',
    ],
    correctOption:
      'Karena 210° = 180° + 30° berada di Kuadran III di bawah sumbu x sehingga koordinat y = -sin 30° = -1/2',
    correctFeedback:
      'Penalaranmu tepat. Pada lingkaran satuan, sin θ ditentukan oleh koordinat y (bukan x, dan tidak semua sudut > 90° bernilai negatif karena di Kuadran II sin masih positif). Di 210°, titik P berada di bawah sumbu x dengan simetri 30°, sehingga sin 210° = -1/2.',
    scaffoldingHint:
      'Ingat dua hal: sin θ bergantung pada koordinat y, dan 210° memiliki sudut acuan 30° dari sumbu x negatif (180° + 30°).',
    relationInfo: { alpha: 30, type: '180+alpha' },
  },
];


