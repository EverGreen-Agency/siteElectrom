import { MetadataRoute } from 'next';
import { getAllBlogPosts } from '../data/blogPosts';
import { getAllCases } from '../data/cases';
import { getIndexableCities } from '../data/locationWorks';
import { SITE_URL } from '../data/site';
import { getAllSolutions } from '../data/solutions';

/** Datas dos artigos no formato DD/MM/AAAA. */
function parsePostDate(date: string): Date {
  const [day, month, year] = date.split('/').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * `lastModified` só aparece onde existe uma data real de atualização (os artigos). Informar a
 * data do build em todas as páginas faz o Google passar a ignorar o campo no site inteiro.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllBlogPosts();
  const postDates = posts.map((post) => parsePostDate(post.date));
  const latestPost = new Date(Math.max(...postDates.map((date) => date.getTime())));

  const pages = ['', '/solucoes', '/cases', '/sobre', '/sustentabilidade', '/contato', '/legal/privacidade', '/legal/termos'];

  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    { url: `${SITE_URL}/blog`, lastModified: latestPost },
    ...posts.map((post, index) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: postDates[index] })),
    ...getAllSolutions().map((solution) => ({ url: `${SITE_URL}/solucoes/${solution.slug}` })),
    ...getAllCases().map((projectCase) => ({ url: `${SITE_URL}/cases/${projectCase.slug}` })),
    ...getIndexableCities().map((city) => ({ url: `${SITE_URL}/obras/${city.slug}` })),
  ];
}
