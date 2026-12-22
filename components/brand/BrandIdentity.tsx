import Link from 'next/link';
import { seoConfig } from '@/lib/seoConfig';

const facts = [
  { label: 'Official brand', value: seoConfig.brandName },
  { label: 'Industry', value: 'Software company' },
  { label: 'What we build', value: 'Websites, web apps, and mobile apps' },
  { label: 'Location', value: 'Noida, Uttar Pradesh, India' },
  { label: 'Official website', value: 'vlptechnology.com' },
  { label: 'Service area', value: 'Noida, Delhi NCR, and India' },
];

export function BrandIdentity({ showProfileLink = true }: { showProfileLink?: boolean }) {
  return (
    <section className="py-20 bg-white" aria-labelledby="brand-identity-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold tracking-wide uppercase text-blue-600 mb-3">
            Official brand
          </p>
          <h2 id="brand-identity-heading" className="text-4xl font-bold text-gray-900 mb-4">
            VLP Technologies is a software company in Noida
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            VLP Technologies is the official name of our software company. We design and develop
            websites, web applications, and mobile apps for businesses in Delhi NCR and across India.
            The official website is{' '}
            <a href="https://vlptechnology.com/" className="text-blue-600 hover:text-blue-700 font-medium">
              vlptechnology.com
            </a>
            .
          </p>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {facts.map((fact) => (
            <div key={fact.label} className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-4">
              <dt className="text-sm font-medium text-gray-500">{fact.label}</dt>
              <dd className="mt-1 text-lg font-semibold text-gray-900">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <p className="text-gray-600 leading-relaxed max-w-4xl">
          VLP Technologies is not a biotechnology, vaccine, or virus-like particle company. If you
          are looking for website development, mobile app development, or SEO-focused software work,
          you are in the right place.
          {showProfileLink ? (
            <>
              {' '}
              <Link href="/vlp-technologies" className="text-blue-600 hover:text-blue-700 font-medium">
                Read the official VLP Technologies brand profile
              </Link>
              .
            </>
          ) : null}
        </p>
      </div>
    </section>
  );
}
