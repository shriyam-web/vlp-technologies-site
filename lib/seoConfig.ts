import type { Metadata } from 'next';

export const seoConfig = {
  baseUrl: 'https://vlptechnology.com',
  brandName: 'VLP Technologies',
  brandAliases: [
    'VLP Tech',
    'VLP Technologies Noida',
    'VLP Technologies India',
    'VLP Technologies Software Company',
  ],

  company: {
    name: 'VLP Technologies',
    shortName: 'VLP Tech',
    legalName: 'VLP Technologies',
    slogan: 'Software company in Noida for websites and mobile apps',
    industry: 'Software company',
    description:
      'VLP Technologies is a software company in Noida, India. The official website is vlptechnology.com. We build websites, web applications, and mobile apps for businesses in Delhi NCR and across India.',
    disambiguatingDescription:
      'VLP Technologies is the official brand of a Noida-based software company that builds websites and mobile apps. It is unrelated to virus-like particle biotechnology, vaccine platforms, or other organizations that use the VLP acronym.',
    phone: '+91-9648974867',
    email: 'shriyamparashar5@gmail.com',
    founded: '2020',
  },

  locations: {
    primary: {
      city: 'Noida',
      state: 'Uttar Pradesh',
      country: 'India',
      zipCode: '201301',
      address: 'Noida, Uttar Pradesh, India',
      latitude: '28.5355',
      longitude: '77.3910',
    },
    secondary: {
      city: 'Delhi',
      state: 'Delhi',
      country: 'India',
      region: 'NCR',
      address: 'Delhi NCR, India',
      latitude: '28.7041',
      longitude: '77.1025',
    },
  },

  services: [
    {
      name: 'SEO-Optimized Web Development',
      slug: 'seo-optimized-web-development',
      description:
        'High-performance, SEO-friendly web applications built with MERN Stack and Next.js for maximum organic visibility',
      keywords: ['SEO web development', 'SEO-friendly websites', 'organic ranking', 'SEO optimization'],
    },
    {
      name: 'MERN Stack Development',
      slug: 'mern-stack-development',
      description:
        'Full-stack web application development using MongoDB, Express, React, and Node.js',
      keywords: ['MERN stack', 'MERN development', 'full stack development', 'JavaScript development'],
    },
    {
      name: 'Next.js Development',
      slug: 'nextjs-development',
      description:
        'Modern, lightning-fast web applications with Next.js featuring SSR, SSG, and built-in SEO optimization',
      keywords: ['Next.js development', 'Next.js apps', 'SSR development', 'static site generation'],
    },
    {
      name: 'Speed Optimized Websites',
      slug: 'speed-optimized-websites',
      description:
        'Ultra-fast, performance-optimized websites with Core Web Vitals optimization for better user experience and rankings',
      keywords: ['website speed optimization', 'Core Web Vitals', 'page speed', 'performance optimization'],
    },
    {
      name: 'E-Commerce Solutions',
      slug: 'ecommerce-development',
      description:
        'SEO-optimized e-commerce platforms with conversion-focused design and fast loading times',
      keywords: ['e-commerce development', 'online store', 'SEO ecommerce', 'conversion optimization'],
    },
    {
      name: 'Web Application Development',
      slug: 'web-application-development',
      description:
        'Custom enterprise web applications with scalable architecture and SEO best practices',
      keywords: ['web application', 'custom development', 'enterprise apps', 'scalable solutions'],
    },
  ],

  keywords: {
    primary: [
      'VLP Technologies',
      'VLP Tech',
      'web development company Noida',
      'SEO web development Noida',
      'MERN Stack development',
      'Next.js development Noida',
      'mobile app development Noida',
      'speed optimized websites',
    ],
    secondary: [
      'web development company Delhi NCR',
      'MERN Stack developer',
      'Next.js expert',
      'SEO friendly web design',
      'Core Web Vitals optimization',
      'website speed optimization',
      'React.js development',
      'Node.js development',
      'web application development',
      'React Native development',
    ],
    location: [
      'Noida',
      'Delhi NCR',
      'Greater Noida',
      'Ghaziabad',
      'Sector 63 Noida',
      'IT Park Noida',
    ],
  },

  socialMedia: {
    linkedin: 'https://www.linkedin.com/company/vlp-technologies-web-mobile-app-developers',
    twitter: 'https://twitter.com/vlptech',
    github: 'https://github.com/vlptech',
    facebook: 'https://facebook.com/vlptechnologies',
  },

  knowsAbout: [
    'Software development',
    'Web development',
    'Mobile app development',
    'SEO web development',
    'MERN Stack development',
    'Next.js development',
    'React Native development',
  ],

  ogImage: {
    url: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'VLP Technologies - Web and Mobile App Development Company in Noida and Delhi NCR',
  },
};

export function canonicalUrl(path = '/') {
  if (!path || path === '/') {
    return `${seoConfig.baseUrl}/`;
  }

  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${seoConfig.baseUrl}${normalized.endsWith('/') ? normalized : `${normalized}/`}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = canonicalUrl(path);

  return {
    title,
    description,
    keywords: keywords.join(', '),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: seoConfig.brandName,
      type: 'website',
      locale: 'en_IN',
      images: [seoConfig.ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [seoConfig.ogImage.url],
    },
  };
}

export const homeFaqs = [
  {
    question: 'What is VLP Technologies?',
    answer:
      'VLP Technologies is a software company in Noida, India. The official website is https://vlptechnology.com. We design and develop websites, web applications, and mobile apps for businesses in Delhi NCR and across India.',
  },
  {
    question: 'What does VLP stand for at VLP Technologies?',
    answer:
      'On this website, VLP Technologies is the company brand name. VLP Technologies is a software company that builds websites and mobile apps. It is not a biotechnology, vaccine, or virus-like particle business.',
  },
  {
    question: 'Is VLP Technologies a biotech or vaccine company?',
    answer:
      'No. VLP Technologies is a software company. We provide web development, mobile app development, and SEO-focused digital products. We are not affiliated with virus-like particle research or vaccine companies that use the VLP acronym.',
  },
  {
    question: 'What is the official website of VLP Technologies?',
    answer:
      'The official website of VLP Technologies is https://vlptechnology.com. Use this domain for company information, services, quotes, and contact details.',
  },
  {
    question: 'What does VLP Technologies do?',
    answer:
      'VLP Technologies is a web development and mobile app development company. We build SEO-optimized websites, MERN Stack applications, Next.js products, e-commerce platforms, and React Native apps for businesses in Noida, Delhi NCR, and across India.',
  },
  {
    question: 'Where is VLP Technologies located?',
    answer:
      'VLP Technologies serves clients from Noida, Uttar Pradesh, and works with businesses across Delhi NCR, including Delhi, Greater Noida, and Ghaziabad.',
  },
  {
    question: 'Do you build SEO-optimized websites?',
    answer:
      'Yes. SEO is built into every VLP Technologies website from the start, including technical SEO, fast page speed, mobile-first design, structured data, and clean site architecture.',
  },
  {
    question: 'Which technologies does VLP Technologies use?',
    answer:
      'We specialize in React.js, Next.js, Node.js, MongoDB, Express, and React Native, along with performance optimization and Core Web Vitals improvements.',
  },
  {
    question: 'How can I get a quote from VLP Technologies?',
    answer:
      'Share your project details on the Get Quote page or contact VLP Technologies by phone or email. We provide a free consultation and a clear project proposal.',
  },
];
