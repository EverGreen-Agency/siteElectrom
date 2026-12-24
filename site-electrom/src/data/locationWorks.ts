import worksData from './works-data.json';

export interface NotableWork {
  client: string;
  project: string;
  description: string;
  category: string;
}

export interface CityWorkItem {
  city: string;
  state: string;
  totalWorks: number;
  slug: string;
  categories: {
    Solar?: number;
    Elétrica?: number;
    Caldeiraria?: number;
    Outros?: number;
    'Gerenciamento de Obras'?: number;
  };
  notableWorks: NotableWork[];
  coords: [number, number];
}

export function slugifyCity(cityName: string): string {
  return cityName
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

export interface RawCityWork {
  city: string;
  state: string;
  totalWorks: number;
  categories: {
    Solar?: number;
    Elétrica?: number;
    Caldeiraria?: number;
    Outros?: number;
    'Gerenciamento de Obras'?: number;
  };
  notableWorks: NotableWork[];
  coords: [number, number];
}

/**
 * Retorna todas as cidades com obras mapeadas, enriquecidas com slug canônico e deduplicadas
 */
export function getAllCitiesWithWorks(): CityWorkItem[] {
  const cityMap = new Map<string, CityWorkItem>();

  (worksData as RawCityWork[]).forEach((item) => {
    const slug = slugifyCity(item.city);
    const existing = cityMap.get(slug);

    if (existing) {
      // Consolidar contagens e obras caso a mesma cidade apareça com grafias diferentes (ex: Tiete / Tietê)
      existing.totalWorks += item.totalWorks || 0;
      if (item.city.includes('ê') || item.city.includes('á') || item.city.includes('ã') || item.city.includes('é')) {
        existing.city = item.city;
      }
      if (item.categories) {
        existing.categories.Solar = (existing.categories.Solar || 0) + (item.categories.Solar || 0);
        existing.categories.Elétrica = (existing.categories.Elétrica || 0) + (item.categories.Elétrica || 0);
        existing.categories.Caldeiraria = (existing.categories.Caldeiraria || 0) + (item.categories.Caldeiraria || 0);
        existing.categories.Outros = (existing.categories.Outros || 0) + (item.categories.Outros || 0);
        existing.categories['Gerenciamento de Obras'] = 
          (existing.categories['Gerenciamento de Obras'] || 0) + (item.categories['Gerenciamento de Obras'] || 0);
      }
      if (item.notableWorks && item.notableWorks.length > 0) {
        existing.notableWorks = [...existing.notableWorks, ...item.notableWorks];
      }
    } else {
      cityMap.set(slug, {
        ...item,
        slug,
        categories: { ...item.categories },
        notableWorks: [...(item.notableWorks || [])],
      });
    }
  });

  return Array.from(cityMap.values());
}

/**
 * Retorna as principais cidades em volume de projetos executados para estratégias de pSEO
 */
export function getTopCitiesForPSEO(limit = 20): CityWorkItem[] {
  const all = getAllCitiesWithWorks();
  return all
    .filter((c) => c.totalWorks >= 1)
    .sort((a, b) => b.totalWorks - a.totalWorks)
    .slice(0, limit);
}

/**
 * Busca uma cidade específica por slug (tolerante a maiúsculas, espaços e caracteres acentuados)
 */
export function getCityBySlug(slug: string): CityWorkItem | undefined {
  if (!slug) return undefined;
  let normalizedSlug: string;
  try {
    normalizedSlug = slugifyCity(decodeURIComponent(slug));
  } catch {
    normalizedSlug = slugifyCity(slug);
  }
  const all = getAllCitiesWithWorks();
  return all.find((c) => c.slug === normalizedSlug || c.slug === slug);
}
