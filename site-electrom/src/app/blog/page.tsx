import BlogList from '../../components/BlogList';
import { getAllBlogPosts } from '../../data/blogPosts';

/** Envia ao navegador só o resumo dos artigos; o texto completo fica nas páginas de cada um. */
export default function BlogPage() {
  const posts = getAllBlogPosts().map((post) => ({
    id: post.id,
    titulo: post.title,
    resumo: post.excerpt,
    data: post.date,
    autor: post.author.name,
    categoria: post.category.id,
    imagem: post.image,
    slug: post.slug,
    readTime: post.readTime,
    featured: post.featured,
  }));

  return <BlogList posts={posts} />;
}
