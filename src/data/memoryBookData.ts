export type PhotoSlotKey =
  | 'childhood'
  | 'birthdayLetter'
  | 'palembangOne'
  | 'palembangTwo'
  | 'loveLetter'
  | 'closingKeepsake';

export interface DrivePhotoItem {
  id: string;
  src: string;
  label: string;
  objectPosition?: string;
}

export const DRIVE_PHOTOS: DrivePhotoItem[] = [
  {
    id: 'photo1',
    src: '/src/assets/photos/photo1.jpg',
    label: 'Foto Masa Kecil Oji',
    objectPosition: '50% 52%',
  },
  {
    id: 'photo7',
    src: '/src/assets/photos/photo7.jpg',
    label: 'Potret Studio Berdua',
    objectPosition: '50% 25%',
  },
  {
    id: 'photo6',
    src: '/src/assets/photos/photo6.jpg',
    label: 'Kenangan Awal di Palembang',
    objectPosition: '50% 42%',
  },
  {
    id: 'photo8',
    src: '/src/assets/photos/photo8.jpg',
    label: 'Jalan-Jalan di Palembang',
    objectPosition: '50% 28%',
  },
  {
    id: 'photo4',
    src: '/src/assets/photos/photo4.jpg',
    label: 'Photobooth Baju Putih',
    objectPosition: '50% 50%',
  },
  {
    id: 'photo2',
    src: '/src/assets/photos/photo2.jpg',
    label: 'Mirror Selfie Pink',
    objectPosition: '50% 38%',
  },
  {
    id: 'photo5',
    src: '/src/assets/photos/photo5.jpg',
    label: 'Oji di Motor (Palembang)',
    objectPosition: '50% 40%',
  },
];

export const DEFAULT_SLOT_PHOTOS: Record<PhotoSlotKey, string> = {
  childhood: '/src/assets/photos/photo1.jpg',
  birthdayLetter: '/src/assets/photos/photo7.jpg',
  palembangOne: '/src/assets/photos/photo6.jpg',
  palembangTwo: '/src/assets/photos/photo8.jpg',
  loveLetter: '/src/assets/photos/photo4.jpg',
  closingKeepsake: '/src/assets/photos/photo2.jpg',
};

export const SLOT_LABELS: Record<PhotoSlotKey, { title: string; pageHint: string }> = {
  childhood: {
    title: 'Foto Masa Kecil (Halaman 20 Tahun)',
    pageHint: 'Halaman 03',
  },
  birthdayLetter: {
    title: 'Foto Kartu Ucapan Utama',
    pageHint: 'Halaman 04',
  },
  palembangOne: {
    title: 'Polaroid Palembang Kiri',
    pageHint: 'Halaman 05',
  },
  palembangTwo: {
    title: 'Polaroid Palembang Kanan',
    pageHint: 'Halaman 05',
  },
  loveLetter: {
    title: 'Polaroid Halaman "I Love U"',
    pageHint: 'Halaman 07',
  },
  closingKeepsake: {
    title: 'Foto Kenangan Penutup',
    pageHint: 'Halaman 09',
  },
};

export const GENERATED_ART = {
  floralBouquet: '/src/assets/images/floral_bouquet_illustration_1797154960858.jpg',
  paperBackdrop: '/src/assets/images/botanical_paper_backdrop_1797154963500.jpg',
};

export const PASSCODE_OPTIONS = [
  '140607',
  '151206',
  '141507',
  '141506',
  '151022',
  '060722',
] as const;

export const CORRECT_PASSCODE = '151022';

export const SPECIAL_REASONS = [
  {
    number: '01',
    title: 'Senyuman',
    description:
      'Senyum dan ketawa kamu selalu jadi penyemangat terbaik pas aku lagi capek.',
  },
  {
    number: '02',
    title: 'Penyayang',
    description:
      'Cara kamu perhatian, nanyain kabar, dan selalu ada untuk mendengar cerita-cerita aku.',
  },
  {
    number: '03',
    title: 'Dukungan',
    description:
      'Kamu selalu percaya dan mendukung semua impianku.',
  },
] as const;

export const BIRTHDAY_WISH_PARAGRAPHS = [
  'Di hari yang spesial ini, aku cuma mau bilang terimakasih banyak karena kamu telah lahir ke dunia ini dan menjadi bagian paling indah dalam hidupku. Terimakasih sudah memilihku untuk berjalan di sampingmu, melewati hari-hari yang menyenangkan maupun yang menantang.',
  'Bersamamu, aku belajar banyak hal tentang arti sabar, tulus, dan berjuang. Aku berharap di usiamu yang baru ini, kamu selalu diberikan kesehatan, kekuatan untuk mengejar semua impianmu, dan kebahagiaan yang nggak pernah putus. Ingat ya, apapun yang terjadi di depan nanti, kamu nggak pernah sendirian, aku akan selalu ada di sini, di barisan paling depan untuk mendukung dan mendoakanmu.',
  'Happy birthday, My Love, I Love u 3000.',
] as const;

export const LONG_ROMANTIC_LETTER = [
  'Sayang, kalau suatu hari kamu lupa seberapa berartinya kamu, buka lagi halaman ini ya. Ada begitu banyak hal kecil tentang kamu yang mungkin nggak pernah kamu sadari, tapi selalu sukses bikin aku jatuh cinta berkali-kali.',
  'Dari caramu menatapku saat aku lagi bercerita panjang lebar, caramu menenangkan aku waktu hariku terasa berat, sampai tawa kecilmu dengan lesung pipi yang selalu bikin suasana jadi hangat lagi. Kamu adalah tempat paling nyaman yang pernah aku temukan—rumah yang bisa aku tuju tanpa harus berpura-pura jadi siapa-siapa.',
  'Di umur 20 tahun ini, dunia mungkin akan membawa lebih banyak tanggung jawab dan mimpi yang lebih besar untuk kamu kejar. Tapi aku mau kamu tahu, langkahmu nggak harus selalu sempurna. Kalau lelah, istirahatlah sebentar di sampingku. Kita nggak perlu terburu-buru, yang penting kita terus berjalan searah, saling jaga, dan saling menggenggam.',
  'Terima kasih sudah hadir, sudah bertahan, dan sudah mencintaiku dengan cara yang begitu hangat. Semoga aku masih bisa merayakan ulang tahunmu yang ke-21, ke-22, dan puluhan tahun setelahnya—tetap jadi orang pertama yang menggenggam tanganmu dan bilang betapa bangganya aku punya kamu.',
] as const;

export const FLOWER_STORY_PARAGRAPHS = [
  'Hubungan kita selalu mengingatkanku pada seikat bunga yang dirawat dengan penuh kesabaran. Ia tidak langsung mekar dalam semalam—butuh cahaya hangat, hujan yang sesekali turun, dan tangan yang mau menjaga akarnya tetap kuat setiap hari.',
  'Seperti kelopak mawar yang lembut tapi tetap tangguh, cinta yang kita bangun tumbuh dari perhatian-perhatian kecil yang tulus. Meski musim berubah dan hari tak selalu cerah, selama kita terus saling menyiram dengan pengertian dan kasih sayang, kita akan selalu punya ruang untuk mekar bersama—lebih indah, lebih tenang, dan lebih dewasa dari sebelumnya.',
] as const;
