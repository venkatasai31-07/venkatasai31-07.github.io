import { useEffect, useRef, useState } from 'react';

interface WorkTile {
  src: string;
  alt: string;
}

const ROW_ONE_IMAGES: WorkTile[] = [
  { src: '/projects/work-crm-leadpulse.jpg', alt: 'LeadPulse AI CRM dashboard and Gemini reply workspace' },
  { src: '/projects/work-sql-analytics.jpg', alt: 'Smart Data Analyst SQL query runner and KPI analytics' },
  { src: '/projects/work-rag-prepgenius.jpg', alt: 'PrepGenius RAG document knowledge assistant with citations' },
  { src: '/projects/work-crm-intake.jpg', alt: 'Automated lead intake, parsing, scoring, and routing pipeline' },
  { src: '/projects/work-bi-tableau.jpg', alt: 'Coffee Chain Executive BI and multi-region retail analytics' },
  { src: '/projects/work-cloud-api.jpg', alt: 'FastAPI microservice and cloud automation architecture' },
];

const ROW_TWO_IMAGES: WorkTile[] = [
  { src: '/projects/work-bi-tableau.jpg', alt: 'Multi-region retail BI performance dashboard' },
  { src: '/projects/work-cloud-api.jpg', alt: 'Scalable API orchestration and backend workflow topology' },
  { src: '/projects/work-crm-intake.jpg', alt: 'Structured workflow automation pipeline' },
  { src: '/projects/work-crm-leadpulse.jpg', alt: 'LeadPulse AI client portal and lead pipeline' },
  { src: '/projects/work-rag-prepgenius.jpg', alt: 'Document Q&A knowledge retrieval interface' },
  { src: '/projects/work-sql-analytics.jpg', alt: 'Automated SQL reporting and trend visualization' },
];

const ROW_ONE_LOOPED = [...ROW_ONE_IMAGES, ...ROW_ONE_IMAGES, ...ROW_ONE_IMAGES, ...ROW_ONE_IMAGES];
const ROW_TWO_LOOPED = [...ROW_TWO_IMAGES, ...ROW_TWO_IMAGES, ...ROW_TWO_IMAGES, ...ROW_TWO_IMAGES];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#E5E8CE] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex w-max gap-3 -ml-[2600px]"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_ONE_LOOPED.map((tile, idx) => (
            <img
              key={`r1-${idx}`}
              src={tile.src}
              alt={tile.alt}
              loading="lazy"
              className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover bg-[#D5DAC0] border border-[#789575]/25"
            />
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex w-max gap-3 -ml-[450px]"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {ROW_TWO_LOOPED.map((tile, idx) => (
            <img
              key={`r2-${idx}`}
              src={tile.src}
              alt={tile.alt}
              loading="lazy"
              className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover bg-[#D5DAC0] border border-[#789575]/25"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
