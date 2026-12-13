import { FadeIn } from '../components/FadeIn';

const CAPABILITIES = [
  {
    num: '01',
    name: 'AI & RAG Systems',
    desc: 'Building containerized document Q&A backends, hybrid retrieval pipelines, and Gemini AI workflows backed by Pytest suites (PrepGenius, KnowBase AI).',
  },
  {
    num: '02',
    name: 'Full-Stack Web Apps',
    desc: 'Developing end-to-end React, TypeScript, Python FastAPI, and Flask web platforms with relational PostgreSQL schemas and AWS/Docker deployment (LeadPulse AI, CarRentalPro).',
  },
  {
    num: '03',
    name: 'Data Analytics & BI',
    desc: 'Cleaning structured datasets with Pandas and SQL, modeling 48,000+ Uber telemetry records at upGrad, and creating interactive Tableau & Power BI KPI dashboards.',
  },
  {
    num: '04',
    name: 'AI Code Evaluation',
    desc: 'Debugging multi-file Python, Core Java, and JavaScript repositories and writing verification checks across engineering contracts at Handshake AI, Scaler AI Labs, and Outlier AI.',
  },
  {
    num: '05',
    name: 'UI Engineering',
    desc: 'Designing clean, conversion-focused dark and light web interfaces in React, Tailwind CSS, HTML5, and Framer Motion with high accessibility and responsiveness.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-[#2D3D2B] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn y={30}>
          <h2
            className="text-[#E5E8CE] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Capabilities
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {CAPABILITIES.map((item, i) => (
            <FadeIn
              key={item.num}
              delay={i * 0.1}
              y={24}
              className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12 py-8 sm:py-10 md:py-12 border-b border-[#E5E8CE]/15 last:border-b-0"
            >
              <span
                className="font-black text-[#E5E8CE] leading-none shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.num}
              </span>

              <div className="flex flex-col gap-2">
                <h3
                  className="font-medium uppercase tracking-tight text-[#E5E8CE]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#E5E8CE] opacity-75"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
