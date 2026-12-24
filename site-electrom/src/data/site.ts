/**
 * Endereço canônico do site. O domínio sem "www" responde com redirecionamento permanente
 * para este, então canonical, sitemap, Open Graph e JSON-LD precisam sempre partir daqui.
 */
export const SITE_URL = 'https://www.electrom.eng.br';

/** Monta uma URL absoluta para um caminho do site, codificando espaços e acentos. */
export function absoluteUrl(path = ''): string {
  return /^https?:\/\//.test(path) ? path : `${SITE_URL}${encodeURI(path)}`;
}

/** Imagem padrão para compartilhamento. O WhatsApp ignora arquivos pesados: mantenha abaixo de 300 KB. */
export const DEFAULT_OG_IMAGE = {
  url: '/og-electrom.jpg',
  width: 1200,
  height: 630,
  alt: 'ElectROM Engenharia: engenharia elétrica e energia para empresas',
};
