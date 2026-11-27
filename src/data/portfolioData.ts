export interface NavItem {
  id: string;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: 'clock' | 'check' | 'film' | 'briefcase';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'film' | 'megaphone' | 'layers' | 'clapperboard';
  contactProjectType: string;
}

export type PortfolioFilter =
  | 'Semua'
  | 'Commercial'
  | 'Cinematic'
  | 'Product Video'
  | 'Creative Content';

export interface VideoSource {
  /**
   * Mendukung sumber video yang dapat dikonfigurasi dengan mudah:
   * - 'mp4': URL file MP4 langsung (contoh: '/videos/showreel.mp4' atau CDN URL)
   * - 'youtube': ID video YouTube atau URL penuh YouTube
   * - 'vimeo': ID video Vimeo atau URL penuh Vimeo
   * - 'preview': Pemutar pratinjau sinematik interaktif berbasis frame beresolusi tinggi
   */
  type: 'mp4' | 'youtube' | 'vimeo' | 'preview';
  url?: string;
}

export interface VideoProject {
  id: string;
  title: string;
  categoryLabel: string;
  filterCategory: Exclude<PortfolioFilter, 'Semua'>;
  description: string;
  client: string;
  year: string;
  durationLabel: string;
  durationSeconds: number;
  aspectRatio: '16:9' | '9:16';
  thumbnail: string;
  aiTools: string[];
  videoSource: VideoSource;
  directorNotes: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface AiToolItem {
  id:
    | 'runway'
    | 'kling'
    | 'veo'
    | 'midjourney'
    | 'sora'
    | 'premiere'
    | 'aftereffects'
    | 'capcut'
    | 'elevenlabs';
  name: string;
  role: string;
}

export const ASSETS = {
  brandLogo: '/assets/aistudio/Visual_Kreasindo_Orbit_Logo_1e56190f.webp',
  heroBackground: '/src/assets/images/hero_mountain_vista_1795573104549.jpg',
  creatorPortrait: '/src/assets/images/creator_portrait_studio_1795573072408.jpg',
  ctaBackground: '/src/assets/images/cta_futuristic_skyline_1795573072699.jpg',
  thumbnails: {
    hypercar: '/src/assets/images/thumb_hypercar_commercial_1795573073169.jpg',
    scifi: '/src/assets/images/thumb_scifi_odyssey_1795573070576.jpg',
    watch: '/src/assets/images/thumb_luxury_watch_1795573073175.jpg',
    fashion: '/src/assets/images/thumb_fashion_editorial_1795573072654.jpg',
    perfume: '/src/assets/images/thumb_artisan_perfume_1795573072378.jpg',
    metropolis: '/src/assets/images/thumb_future_jakarta_1795573073849.jpg',
  },
} as const;

export const PERSONAL_INFO = {
  firstName: 'Visual',
  lastName: 'Kreasindo',
  fullName: 'Visual Kreasindo',
  creatorName: 'Teguh Haryono',
  brandSubtitle: 'AI VIDEO CREATOR',
  heroGreeting: 'Halo, Saya',
  heroRole: 'AI Video Creator & Visual Storyteller',
  heroIntro:
    'Saya membantu brand, bisnis, dan agensi menghadirkan video sinematik, iklan komersial, visualisasi produk, dan penceritaan visual berkelas dunia melalui kecerdasan buatan.',
  trustIndicator:
    'Berbagai karya visual untuk kebutuhan brand, bisnis, dan konten digital.',
  aboutHeading: 'Menghadirkan Ide Kreatif Menjadi Karya Visual.',
  aboutParagraphs: [
    'Saya adalah seorang AI Video Creator dan Visual Storyteller yang berbasis di Jakarta. Berawal dari kecintaan mendalam terhadap sinematografi dan narasi visual, saya memadukan kepekaan penyutradaraan film dengan teknologi kecerdasan buatan generatif terkini.',
    'Setiap proyek saya garap dengan perhatian tinggi terhadap komposisi cahaya, konsistensi karakter, ritme penyuntingan, serta emosi cerita—mengubah konsep abstrak maupun brief komersial menjadi karya video yang memikat dan siap tayang di berbagai platform.',
  ],
  location: 'Jakarta, Indonesia',
  email: 'halo@visualkreasindo.id',
  whatsappDisplay: '+62 812-8840-9210',
  whatsappNumber: '6281288409210',
  specialization: 'Iklan AI, Film Sinematik & Visual Produk',
  languages: 'Bahasa Indonesia, English',
  socials: {
    instagram: 'https://instagram.com/visualkreasindo',
    instagramHandle: '@visualkreasindo',
    youtube: 'https://youtube.com/@visualkreasindo',
    linkedin: 'https://linkedin.com/in/visualkreasindo',
    linkedinHandle: 'linkedin.com/in/visualkreasindo',
    behance: 'https://behance.net/visualkreasindo',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Halo Visual Kreasindo, saya tertarik berkolaborasi untuk produksi video AI bersama Anda. Boleh kita diskusikan detail proyeknya?';
  const encoded = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/${PERSONAL_INFO.whatsappNumber}?text=${encoded}`;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'portofolio', label: 'Portofolio' },
  { id: 'proses', label: 'Proses' },
  { id: 'kontak', label: 'Kontak' },
];

export const HERO_TOOLS: Array<{ id: AiToolItem['id']; name: string }> = [
  { id: 'runway', name: 'Runway' },
  { id: 'kling', name: 'Kling AI' },
  { id: 'veo', name: 'Veo' },
  { id: 'midjourney', name: 'Midjourney' },
  { id: 'aftereffects', name: 'After Effects' },
];

export const ABOUT_STATS: StatItem[] = [
  {
    value: '4+ Tahun',
    label: 'Pengalaman di bidang AI Video',
    icon: 'clock',
  },
  {
    value: '85+ Proyek',
    label: 'Jumlah proyek selesai',
    icon: 'check',
  },
  {
    value: '240+ Video',
    label: 'Jumlah video yang diproduksi',
    icon: 'film',
  },
  {
    value: '40+ Brand',
    label: 'Klien dan brand yang dilayani',
    icon: 'briefcase',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-video-production',
    title: 'AI Video Production',
    description:
      'Memproduksi video berbasis AI secara menyeluruh mulai dari pengembangan konsep, naskah, hingga hasil akhir siap tayang.',
    icon: 'film',
    contactProjectType: 'AI Video Production',
  },
  {
    id: 'ai-commercial',
    title: 'AI Commercial & Advertising',
    description:
      'Merancang video iklan komersial yang memikat dan berdaya jual tinggi untuk kampanye produk, peluncuran brand, dan promosi digital.',
    icon: 'megaphone',
    contactProjectType: 'AI Commercial & Advertising',
  },
  {
    id: 'ai-product-visualization',
    title: 'AI Product Visualization',
    description:
      'Mengubah konsep produk menjadi presentasi visual realistis, sinematik, dan presisi tanpa keterbatasan produksi studio konvensional.',
    icon: 'layers',
    contactProjectType: 'AI Product Visualization',
  },
  {
    id: 'ai-cinematic-storytelling',
    title: 'AI Cinematic Storytelling',
    description:
      'Membangun narasi film pendek, atmosfer visual epik, dan adegan kreatif berestetika sinema menggunakan teknologi video generatif.',
    icon: 'clapperboard',
    contactProjectType: 'AI Cinematic Storytelling',
  },
];

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'Semua',
  'Commercial',
  'Cinematic',
  'Product Video',
  'Creative Content',
];

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'veloce-ev-commercial',
    title: 'Veloce GT — Kampanye Mobil Listrik',
    categoryLabel: 'AI Commercial',
    filterCategory: 'Commercial',
    description:
      'Film iklan komersial 45 detik yang menampilkan kecepatan senyap dan pencahayaan arsitektural malam hari untuk peluncuran mobil listrik konsep.',
    client: 'Veloce Mobility Concept',
    year: '2026',
    durationLabel: '00:45',
    durationSeconds: 45,
    aspectRatio: '16:9',
    thumbnail: ASSETS.thumbnails.hypercar,
    aiTools: ['Google Veo', 'Runway', 'Adobe After Effects'],
    videoSource: {
      type: 'preview',
    },
    directorNotes:
      'Diproduksi dengan pendekatan pencahayaan anamorfik dan kompositing pantulan aspal basah untuk menghadirkan kesan iklan otomotif kelas global.',
  },
  {
    id: 'horizon-zero-odyssey',
    title: 'Cakrawala Beku — Film Pendek Sci-Fi',
    categoryLabel: 'Cinematic Video',
    filterCategory: 'Cinematic',
    description:
      'Narasi visual sinematik tentang penjelajah tunggal melintasi ngarai glasial dan monolit raksasa dengan skala atmosfer epik.',
    client: 'Karya Mandiri / Showreel',
    year: '2026',
    durationLabel: '01:30',
    durationSeconds: 90,
    aspectRatio: '16:9',
    thumbnail: ASSETS.thumbnails.scifi,
    aiTools: ['Kling AI', 'Midjourney', 'ElevenLabs'],
    videoSource: {
      type: 'preview',
    },
    directorNotes:
      'Menggabungkan konsistensi lanskap berbasis Midjourney dengan kontrol kamera lambat Kling AI serta tata suara atmosferik sinematik.',
  },
  {
    id: 'chronos-titanium-macro',
    title: 'Aurelius Titanium — Visualisasi Jam Tangan',
    categoryLabel: 'Product Advertisement',
    filterCategory: 'Product Video',
    description:
      'Presentasi makro jam tangan mekanis berbahan titanium dengan detail tetesan air dan pencahayaan rim biru elektrik yang dramatis.',
    client: 'Aurelius Horology',
    year: '2025',
    durationLabel: '00:35',
    durationSeconds: 35,
    aspectRatio: '16:9',
    thumbnail: ASSETS.thumbnails.watch,
    aiTools: ['Runway', 'Midjourney', 'Adobe Premiere Pro'],
    videoSource: {
      type: 'preview',
    },
    directorNotes:
      'Fokus pada tekstur logam sikat dan pantulan kristal safir tanpa perlu sesi fotografi studio makro berbiaya tinggi.',
  },
  {
    id: 'noir-atelier-fashion',
    title: 'Siluet Malam — AI Fashion Film',
    categoryLabel: 'AI Fashion Film',
    filterCategory: 'Creative Content',
    description:
      'Film mode editorial berformat vertikal untuk kampanye koleksi busana musim dingin di ruang galeri beton minimalis.',
    client: 'Kala Atelier Jakarta',
    year: '2026',
    durationLabel: '00:30',
    durationSeconds: 30,
    aspectRatio: '9:16',
    thumbnail: ASSETS.thumbnails.fashion,
    aiTools: ['Kling AI', 'Midjourney', 'CapCut'],
    videoSource: {
      type: 'preview',
    },
    directorNotes:
      'Dirancang khusus dalam rasio vertikal 9:16 untuk Reels dan TikTok dengan simulasi pergerakan kain sutra yang alami.',
  },
  {
    id: 'obsidian-eau-de-parfum',
    title: 'Obsidian Mist — Iklan Parfum Mewah',
    categoryLabel: 'Product Advertisement',
    filterCategory: 'Product Video',
    description:
      'Visualisasi produk parfum berkelas dengan elemen kabut bercahaya, batu slate melayang, dan refleksi permukaan air gelap.',
    client: 'Soraia Fragrance',
    year: '2025',
    durationLabel: '00:40',
    durationSeconds: 40,
    aspectRatio: '16:9',
    thumbnail: ASSETS.thumbnails.perfume,
    aiTools: ['OpenAI Sora', 'Midjourney', 'Adobe After Effects'],
    videoSource: {
      type: 'preview',
    },
    directorNotes:
      'Eksplorasi fisika kabut dan pencahayaan latar belakang studio untuk menciptakan nuansa elegan yang berkesan kuat.',
  },
  {
    id: 'nusantara-2050-vision',
    title: 'Nusantara 2050 — Visi Kota Masa Depan',
    categoryLabel: 'Creative Storytelling',
    filterCategory: 'Cinematic',
    description:
      'Video presentasi arsitektur dan penceritaan masa depan kota pesisir hijau dengan jembatan langit dan menara botani vertikal.',
    client: 'Forum Desain Urban Asia',
    year: '2026',
    durationLabel: '01:15',
    durationSeconds: 75,
    aspectRatio: '16:9',
    thumbnail: ASSETS.thumbnails.metropolis,
    aiTools: ['Google Veo', 'Runway', 'Adobe Premiere Pro'],
    videoSource: {
      type: 'preview',
    },
    directorNotes:
      'Memadukan bidikan udara sinematik blue hour dengan narasi visual yang optimistis untuk pembukaan konferensi desain.',
  },
];

export const CREATIVE_PROCESS: ProcessStep[] = [
  {
    number: '01',
    title: 'Creative Brief',
    description:
      'Memahami kebutuhan, tujuan, konsep, dan referensi visual dari klien.',
  },
  {
    number: '02',
    title: 'Concept Development',
    description:
      'Menyusun ide, storyboard, visual direction, dan pendekatan kreatif.',
  },
  {
    number: '03',
    title: 'AI Video Production',
    description:
      'Mengembangkan visual, menghasilkan video menggunakan AI tools, dan melakukan proses editing.',
  },
  {
    number: '04',
    title: 'Final Delivery',
    description:
      'Melakukan penyempurnaan, quality control, dan menyerahkan hasil akhir sesuai kebutuhan.',
  },
];

export const AI_TOOLS: AiToolItem[] = [
  { id: 'runway', name: 'Runway', role: 'Generasi Video & Kontrol Gerak' },
  { id: 'kling', name: 'Kling AI', role: 'Sinematografi & Fisika Realistis' },
  { id: 'veo', name: 'Google Veo', role: 'Produksi Adegan Sinematik HD' },
  { id: 'midjourney', name: 'Midjourney', role: 'Konsep Visual & Keyframe Artistik' },
  { id: 'sora', name: 'OpenAI Sora', role: 'Eksplorasi Adegan & Narasi Kreatif' },
  { id: 'premiere', name: 'Adobe Premiere Pro', role: 'Penyuntingan & Pewarnaan Video' },
  { id: 'aftereffects', name: 'Adobe After Effects', role: 'VFX, Kompositing & Motion Graphics' },
  { id: 'capcut', name: 'CapCut', role: 'Optimasi Konten Vertikal & Sosial' },
  { id: 'elevenlabs', name: 'ElevenLabs', role: 'Sulih Suara & Desain Audio AI' },
];

export const PROJECT_TYPES = [
  'AI Video Production',
  'AI Commercial & Advertising',
  'AI Product Visualization',
  'AI Cinematic Storytelling',
  'Konten Media Sosial AI',
  'Lainnya',
] as const;

export const BUDGET_RANGES = [
  'Di bawah Rp 5.000.000',
  'Rp 5.000.000 – Rp 15.000.000',
  'Rp 15.000.000 – Rp 35.000.000',
  'Di atas Rp 35.000.000',
  'Belum Ditentukan (Diskusi Awal)',
] as const;
