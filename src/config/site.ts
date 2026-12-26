/**
 * Central site configuration for Impulso Digital.
 * Keep business constants in one place so updates are trivial before deploying to Vercel.
 */

const rawWhatsApp = import.meta.env.VITE_WHATSAPP_NUMBER || '50375901373';

export const siteConfig = {
  brandName: 'Impulso Digital',
  subtitle: 'Academia de Formación Tecnológica',
  tagline: 'Transforma tu impulso en oportunidad',
  secondaryTagline: 'Tecnología que impulsa el aprendizaje',
  founderName: 'Roberto Antonio Alferes Gómez',
  founderRole: 'Fundador e instructor',
  locationShort: 'Tenancingo, Cuscatlán Sur',
  locationFull: 'Tenancingo, Cuscatlán Sur, El Salvador',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'info@impulsodigital.com',
  phoneDisplay: '7590-1373',
  whatsappDigits: rawWhatsApp.replace(/\D/g, ''),
  youtubeChannelUrl: 'https://www.youtube.com/@ImpulsoDigitalTenancingo',
  featuredVideo: {
    id: 'vdCin0v_njE',
    url: 'https://youtu.be/vdCin0v_njE',
    title: 'Presentación de proyectos',
    caption:
      'Estudiantes de Impulso Digital exponiendo los resultados prácticos desarrollados durante el curso.',
  },
  supabaseUrl: (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '',
  supabaseAnonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '',
  navLinks: [
    { label: 'Cursos', href: '#cursos' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Metodología', href: '#metodologia' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Colegios', href: '#colegios' },
    { label: 'Preguntas', href: '#faq' },
  ] as const,
} as const;

export const isSupabaseConfigured = Boolean(
  siteConfig.supabaseUrl &&
    siteConfig.supabaseAnonKey &&
    siteConfig.supabaseUrl.startsWith('http'),
);

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
