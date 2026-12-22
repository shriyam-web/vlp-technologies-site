import { Metadata } from 'next';
import { QuoteHero } from '@/components/quote/QuoteHero';
import { QuoteForm } from '@/components/quote/QuoteForm';
import { buildPageMetadata } from '@/lib/seoConfig';

export const metadata: Metadata = buildPageMetadata({
  title: 'Get a Quote for Web & App Development | VLP Technologies',
  description: 'Request a custom quote for your web development or mobile app project from VLP Technologies in Noida and Delhi NCR. Free consultation and a detailed proposal.',
  path: '/get-quote',
  keywords: [
    'web development quote',
    'app development quote',
    'VLP Technologies quote',
    'free consultation',
  ],
});

export default function GetQuote() {
  return (
    <>
      <QuoteHero />
      <div className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteForm />
        </div>
      </div>
    </>
  );
}