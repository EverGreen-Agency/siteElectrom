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

/** Obras de energia (solar e instalações elétricas) entregues na cidade. */
export function countEnergyWorks(city: CityWorkItem | undefined): number {
  return (city?.categories.Solar ?? 0) + (city?.categories.Elétrica ?? 0);
}

/**
 * Cidades cuja página pode ser indexada pelo Google.
 *
 * A maior parte das obras antigas é de reservatórios de água. Uma página que oferece engenharia
 * elétrica sem nenhuma obra de energia para mostrar é conteúdo de fachada ("doorway page") e
 * prejudica o domínio inteiro, por isso fica acessível pelo mapa, mas fora do índice e do sitemap.
 */
export function getIndexableCities(): CityWorkItem[] {
  return getAllCitiesWithWorks()
    .filter((city) => countEnergyWorks(city) > 0)
    .sort((a, b) => countEnergyWorks(b) - countEnergyWorks(a));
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
