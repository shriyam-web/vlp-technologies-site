import { Metadata } from 'next';
import { AboutHero } from '@/components/about/AboutHero';
import { BrandIdentity } from '@/components/brand/BrandIdentity';
import { Mission } from '@/components/about/Mission';
import { Team } from '@/components/about/Team';
import { Timeline } from '@/components/about/Timeline';
import { WhyVLP } from '@/components/about/WhyVLP';
import { buildPageMetadata } from '@/lib/seoConfig';

export const metadata: Metadata = buildPageMetadata({
  title: 'About VLP Technologies | Web Development Company in Noida & Delhi NCR',
  description: 'Learn about VLP Technologies, a web development and mobile app development company in Noida and Delhi NCR. Meet the team behind our React, Next.js, and SEO-focused projects.',
  path: '/about',
  keywords: [
    'about VLP Technologies',
    'web development company Noida',
    'app development company Delhi',
    'software development company',
    'tech company NCR',
  ],
});

export default function About() {
  return (
    <>
      <AboutHero />
      <BrandIdentity />
      <Mission />
      <Team />
      <Timeline />
      <WhyVLP />
    </>
  );
}