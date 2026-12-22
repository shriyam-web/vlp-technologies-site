import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';
import { seoConfig } from '@/lib/seoConfig';

export function Footer() {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
    { name: 'About Us', href: '/about' },
    { name: 'VLP Technologies', href: '/vlp-technologies' },
    { name: 'Contact', href: '/contact' },
    { name: 'Get Quote', href: '/get-quote' },
  ];

  const services = [
    { name: 'Web Development in Noida', href: '/web-development-noida' },
    { name: 'Web Development in Delhi', href: '/web-development-delhi' },
    { name: 'SEO Web Development', href: '/seo-web-development-noida' },
    { name: 'Mobile App Development', href: '/mobile-app-development-noida' },
    { name: 'MERN Stack Development', href: '/mern-stack-development-noida' },
    { name: 'Next.js Development', href: '/nextjs-development-noida' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center space-x-3 mb-4">
              <Image
                src="/logo-square.png"
                alt="VLP Technologies"
                width={48}
                height={48}
                className="h-12 w-12 rounded-md"
              />
              <span className="font-bold text-xl">VLP Technologies</span>
            </Link>
            <p className="text-gray-300 mb-4">
              VLP Technologies builds SEO-optimized websites and mobile apps for businesses in Noida, Delhi NCR, and across India.
            </p>
            <div className="flex space-x-4">
              <a href={seoConfig.socialMedia.linkedin} className="text-gray-300 hover:text-blue-400 transition-colors duration-200" rel="noopener noreferrer" target="_blank" aria-label="VLP Technologies on LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={seoConfig.socialMedia.twitter} className="text-gray-300 hover:text-blue-400 transition-colors duration-200" rel="noopener noreferrer" target="_blank" aria-label="VLP Technologies on Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href={seoConfig.socialMedia.github} className="text-gray-300 hover:text-blue-400 transition-colors duration-200" rel="noopener noreferrer" target="_blank" aria-label="VLP Technologies on GitHub">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <a href={`mailto:${seoConfig.company.email}`} className="text-gray-300 hover:text-blue-400">
                  {seoConfig.company.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <a href="tel:+919648974867" className="text-gray-300 hover:text-blue-400">
                  +91 9648974867
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-gray-300">Noida, Delhi NCR, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} VLP Technologies. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
