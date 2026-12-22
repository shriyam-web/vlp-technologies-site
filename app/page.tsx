import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { ServicesOverview } from '@/components/home/ServicesOverview';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { Testimonials } from '@/components/home/Testimonials';
import { FAQ } from '@/components/home/FAQ';
import { LocalSeoLinks } from '@/components/home/LocalSeoLinks';
import { buildPageMetadata } from '@/lib/seoConfig';
import { getHomeFaqSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'VLP Technologies | Web & Mobile App Development in Noida & Delhi NCR',
  description:
    'VLP Technologies is a web development company in Noida and Delhi NCR. We build SEO-optimized websites, MERN Stack applications, Next.js products, and React Native mobile apps.',
  path: '/',
  keywords: [
    'VLP Technologies',
    'web development company Noida',
    'mobile app development Delhi NCR',
    'SEO web development Noida',
    'Next.js development',
    'MERN Stack development',
  ],
});

export default function Home() {
  const faqSchema = getHomeFaqSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedProjects />
      <Testimonials />
      <LocalSeoLinks />
      <FAQ />
    </>
  );
}
