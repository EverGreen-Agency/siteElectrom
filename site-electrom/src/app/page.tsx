import type { Metadata } from 'next';
import { getAllBlogPosts } from '@/data/blogPosts';
import { homeFaq } from '@/data/homeFaq';
import { SITE_URL } from '@/data/site';
import HeroSection from "../components/HeroSection";
import TrustBar from "../components/TrustBar";
import SolutionsGrid from "../components/SolutionsGrid";
import ServicesHorizontalScroll from "../components/ServicesHorizontalScroll";
import SlotMachineCases from "../components/SlotMachineCases";
import ImpactNumbers from "../components/ImpactNumbers";
import BlogPreview from "../components/BlogPreview";
import PartnersCarousel from "../components/PartnersCarousel";
import FAQSection from "../components/FAQSection";
import ContactCTA from "../components/ContactCTA";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: homeFaq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

const latestPosts = getAllBlogPosts()
  .slice(0, 3)
  .map(({ id, title, category, date, excerpt, image, readTime, slug }) => ({
    id,
    title,
    category: category.name,
    date,
    excerpt,
    img: image,
    readTime,
    slug,
  }));

export default function Home() {
  return (
    <div className="min-h-screen bg-brand-petrol">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <TrustBar />
      <SolutionsGrid />
      <ServicesHorizontalScroll />
      <SlotMachineCases />
      <ImpactNumbers />
      <BlogPreview posts={latestPosts} />
      <PartnersCarousel />
      <FAQSection />
      <ContactCTA />
    </div>
  );
}

