import { Metadata } from 'next';
import { ContactHero } from '@/components/contact/ContactHero';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactInfo } from '@/components/contact/ContactInfo';
import { LocationMap } from '@/components/contact/LocationMap';
import { buildPageMetadata } from '@/lib/seoConfig';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact VLP Technologies | Web Development Company in Noida & Delhi NCR',
  description: 'Contact VLP Technologies for web development and mobile app development in Noida and Delhi NCR. Free consultation and a quick response.',
  path: '/contact',
  keywords: [
    'contact VLP Technologies',
    'contact web developer Noida',
    'hire developers Delhi',
    'web development company contact',
  ],
});

export default function Contact() {
  return (
    <>
      <ContactHero />
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactForm />
            <div className="space-y-8">
              <ContactInfo />
              <LocationMap />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}