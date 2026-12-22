import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { BrandIdentity } from '@/components/brand/BrandIdentity';
import { ServicesOverview } from '@/components/home/ServicesOverview';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { FeaturedProjects } from '@/components/home/FeaturedProjects';
import { Testimonials } from '@/components/home/Testimonials';
import { FAQ } from '@/components/home/FAQ';
import { LocalSeoLinks } from '@/components/home/LocalSeoLinks';
import { buildPageMetadata } from '@/lib/seoConfig';
import { getHomeFaqSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'VLP Technologies | Software Company in Noida for Web & Mobile Apps',
  description:
    'VLP Technologies is a software company in Noida, India. Official website: vlptechnology.com. We build websites, web applications, and mobile apps for businesses in Delhi NCR.',
  path: '/',
  keywords: [
    'VLP Technologies',
    'VLP Technologies software company',
    'VLP Technologies Noida',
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
      <BrandIdentity />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedProjects />
      <Testimonials />
      <LocalSeoLinks />
      <FAQ />
    </>
  );
}
