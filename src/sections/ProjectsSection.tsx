import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { FadeIn } from '../components/FadeIn';

interface ProjectItem {
  num: string;
  category: string;
  name: string;
  href: string;
  ctaLabel: string;
  images: [string, string, string];
}

const PROJECTS: ProjectItem[] = [
  {
    num: '01',
    category: 'FlexSprint / Live CRM',
    name: 'LeadPulse AI',
    href: 'https://fastflex-leadflow-web-xzxq.onrender.com',
    ctaLabel: 'Live Project',
    images: [
      '/projects/work-crm-intake.jpg',
      '/projects/work-cloud-api.jpg',
      '/projects/work-crm-leadpulse.jpg',
    ],
  },
  {
    num: '02',
    category: 'Personal • AI + SQL',
    name: 'Smart Data Analyst',
    href: 'https://github.com/venkatasai31-07/smart-data-analyst-agent',
    ctaLabel: 'Live Project',
    images: [
      '/projects/work-bi-tableau.jpg',
      '/projects/work-crm-intake.jpg',
      '/projects/work-sql-analytics.jpg',
    ],
  },
  {
    num: '03',
    category: 'Personal • RAG & Cloud',
    name: 'PrepGenius & Coffee BI',
    href: 'https://github.com/venkatasai31-07/PrepGenius',
    ctaLabel: 'Live Project',
    images: [
      '/projects/work-cloud-api.jpg',
      '/projects/work-bi-tableau.jpg',
      '/projects/work-rag-prepgenius.jpg',
    ],
  },
];

interface StackCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}

function StackCard({ project, index, totalCards, progress }: StackCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const start = index / totalCards;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center">
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="sticky top-24 md:top-32 w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#789575] bg-[#E5E8CE] p-4 sm:p-6 md:p-8 shadow-xl"
      >
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 sm:pb-6">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black leading-none text-[#789575]"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 90px)' }}
            >
              {project.num}
            </span>
            <div>
              <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-[#4D644B]">
                {project.category}
              </p>
              <h3 className="text-xl sm:text-2xl md:text-4xl font-bold uppercase tracking-tight text-[#1F2B1E]">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton href={project.href} label={project.ctaLabel} />
        </div>

        {/* Bottom 2-Column Image Grid (40% / 60%) */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4">
          <div className="flex w-full md:w-[40%] flex-col gap-3 sm:gap-4">
            <img
              src={project.images[0]}
              alt={`${project.name} view 1`}
              loading="lazy"
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={project.images[1]}
              alt={`${project.name} view 2`}
              loading="lazy"
              className="w-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>

          <div className="w-full md:w-[60%]">
            <img
              src={project.images[2]}
              alt={`${project.name} main view`}
              loading="lazy"
              className="w-full h-[240px] md:h-full object-cover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#E5E8CE] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-24 sm:pb-32"
    >
      <FadeIn y={30}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-20"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={containerRef} className="mx-auto max-w-6xl">
        {PROJECTS.map((project, index) => (
          <StackCard
            key={project.num}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
