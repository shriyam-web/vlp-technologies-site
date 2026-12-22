import { Metadata } from 'next';
import { ServicesHero } from '@/components/services/ServicesHero';
import { WebDevelopment } from '@/components/services/WebDevelopment';
import { MobileDevelopment } from '@/components/services/MobileDevelopment';
import { TechnologyHighlights } from '@/components/services/TechnologyHighlights';
import { ServicesCTA } from '@/components/services/ServicesCTA';
import { buildPageMetadata } from '@/lib/seoConfig';

export const metadata: Metadata = buildPageMetadata({
  title: 'Web Development & Mobile App Services | VLP Technologies Noida',
  description: 'Custom web development, mobile app development, React.js, React Native, e-commerce, UI/UX, and API development by VLP Technologies in Noida and Delhi NCR.',
  path: '/services',
  keywords: [
    'web development services',
    'mobile app development services',
    'React.js development',
    'React Native development',
    'web development Noida',
    'app development Delhi NCR',
  ],
});

export default function Services() {
  return (
    <>
      <ServicesHero />
      <WebDevelopment />
      <MobileDevelopment />
      <TechnologyHighlights />
      <ServicesCTA />
    </>
  );
}