import Link from 'next/link';

const links = [
  { href: '/web-development-noida', label: 'Web Development in Noida' },
  { href: '/web-development-delhi', label: 'Web Development in Delhi' },
  { href: '/seo-web-development-noida', label: 'SEO Web Development in Noida' },
  { href: '/seo-web-development-delhi', label: 'SEO Web Development in Delhi' },
  { href: '/mobile-app-development-noida', label: 'Mobile App Development in Noida' },
  { href: '/mobile-app-development-delhi', label: 'Mobile App Development in Delhi' },
  { href: '/mern-stack-development-noida', label: 'MERN Stack Development in Noida' },
  { href: '/nextjs-development-noida', label: 'Next.js Development in Noida' },
  { href: '/react-development-noida', label: 'React.js Development in Noida' },
  { href: '/react-native-development-delhi', label: 'React Native Development in Delhi' },
  { href: '/speed-optimized-websites-noida', label: 'Speed Optimized Websites in Noida' },
];

export function LocalSeoLinks() {
  return (
    <section className="py-16 bg-white border-t border-gray-100" aria-labelledby="local-services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="local-services-heading" className="text-3xl font-bold text-gray-900 mb-4 text-center">
          Web and App Development Services Across Noida and Delhi NCR
        </h2>
        <p className="text-gray-600 text-center max-w-3xl mx-auto mb-10">
          VLP Technologies helps startups and businesses launch fast, search-friendly websites and mobile apps.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg border border-gray-200 px-5 py-4 text-gray-800 hover:border-blue-500 hover:text-blue-700 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
