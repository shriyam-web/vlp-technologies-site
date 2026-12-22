import { Metadata } from 'next';
import { ProjectsHero } from '@/components/projects/ProjectsHero';
import { ProjectsGallery } from '@/components/projects/ProjectsGallery';
import { buildPageMetadata } from '@/lib/seoConfig';

export const metadata: Metadata = buildPageMetadata({
  title: 'Portfolio | Web & App Development Projects by VLP Technologies',
  description: 'Explore web development and mobile app projects built by VLP Technologies, including React.js, Node.js, and React Native applications for clients in Noida and Delhi NCR.',
  path: '/projects',
  keywords: [
    'web development portfolio',
    'app development portfolio',
    'VLP Technologies projects',
    'React projects',
    'software development portfolio',
  ],
});

export default function Projects() {
  return (
    <>
      <ProjectsHero />
      <ProjectsGallery />
    </>
  );
}