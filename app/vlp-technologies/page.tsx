import type { Metadata } from 'next';
import Link from 'next/link';
import { BrandIdentity } from '@/components/brand/BrandIdentity';
import { FAQ } from '@/components/home/FAQ';
import { buildPageMetadata, seoConfig } from '@/lib/seoConfig';
import { getBrandPageSchema, getBreadcrumbSchema, getHomeFaqSchema } from '@/lib/schema';

export const metadata: Metadata = buildPageMetadata({
  title: 'VLP Technologies | Official Software Company Website in Noida, India',
  description:
    'VLP Technologies is a software company in Noida, India. This is the official brand profile for vlptechnology.com, covering websites, web apps, and mobile apps.',
  path: '/vlp-technologies',
  keywords: [
    'VLP Technologies',
    'VLP Technologies software company',
    'VLP Technologies Noida',
    'VLP Technologies official website',
    'VLP Technologies India',
  ],
});

export default function VlpTechnologiesPage() {
  const brandSchema = getBrandPageSchema();
  const faqSchema = getHomeFaqSchema();
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'VLP Technologies', path: '/vlp-technologies' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="pt-40 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-wide uppercase text-blue-600 mb-3">
            Official brand profile
          </p>
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            VLP Technologies
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {' '}Software Company in Noida
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl">
            VLP Technologies is an Indian software company. We build websites, web applications,
            and mobile apps. The official website is {seoConfig.baseUrl.replace('https://', '')}.
          </p>
        </div>
      </section>

      <BrandIdentity showProfileLink={false} />

      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-gray-700 leading-relaxed">
          <h2 className="text-3xl font-bold text-gray-900">Who VLP Technologies is</h2>
          <p>
            VLP Technologies works with startups and businesses that need a professional website,
            a custom web application, or a mobile app. Our work includes SEO-optimized websites,
            MERN Stack products, Next.js applications, and React Native apps.
          </p>
          <p>
            The company is based in Noida, Uttar Pradesh, and serves clients in Delhi NCR and
            across India. You can call {seoConfig.company.phone} or email {seoConfig.company.email}.
          </p>
          <h2 className="text-3xl font-bold text-gray-900">How to recognize the official brand</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Brand name: VLP Technologies</li>
            <li>Industry: Software company</li>
            <li>Official website: https://vlptechnology.com</li>
            <li>Location: Noida, Delhi NCR, India</li>
            <li>Services: Web development, mobile app development, and SEO web development</li>
          </ul>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
            >
              Contact VLP Technologies
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600"
            >
              About the company
            </Link>
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
