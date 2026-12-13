import { ArrowUpRight, Award, Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

interface ExperienceItem {
  num: string;
  company: string;
  role: string;
  period: string;
  mode: string;
  highlights: string[];
  tags: string[];
}

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  focus: string;
  featured?: boolean;
}

const EXPERIENCES: ExperienceItem[] = [
  {
    num: '01',
    company: 'Handshake AI',
    role: 'Project Dynamo — Software & AI Evaluation Specialist',
    period: 'Jun 2026 – Aug 2026',
    mode: 'Contract • Remote',
    highlights: [
      'Debugged multi-file Python, Java, and JavaScript repositories, resolving dependency conflicts and logic edge cases.',
      'Built automated Linux terminal & Pytest verification suites alongside SQL and REST API integrity checks.',
    ],
    tags: ['Python', 'Java', 'JavaScript', 'Pytest', 'SQL'],
  },
  {
    num: '02',
    company: 'Scaler AI Labs',
    role: 'Software Operations & Quality Evaluation Specialist',
    period: 'Feb 2026 – May 2026',
    mode: 'Full-Time • Remote',
    highlights: [
      'Audited software deliverables, operational datasets, and user flows against strict engineering specifications with 99%+ accuracy.',
      'Used SQL queries and Advanced Excel (Pivot Tables, XLOOKUP) to surface discrepancies and maintain structured QA SOPs.',
    ],
    tags: ['SQL', 'Advanced Excel', 'QA Audits', 'Operations'],
  },
  {
    num: '03',
    company: 'Uber × upGrad & MentorMind',
    role: 'Software Engineering & Data Analytics Intern',
    period: 'Aug 2025 – Oct 2025',
    mode: 'Mentor-Led Internship',
    highlights: [
      'Built a predictive machine learning model forecasting hourly traffic volumes across road junctions using 48,000+ historical telemetry records.',
      'Executed time-series preprocessing, feature engineering, EDA, and Regression/RMSE evaluation in Python, Pandas, and SQL.',
    ],
    tags: ['Python', 'Time-Series ML', 'Pandas', 'SQL', 'Scikit-learn'],
  },
  {
    num: '04',
    company: 'Outlier AI',
    role: 'Coding Expert — Software Quality & Debugging',
    period: 'Oct 2024 – Dec 2024',
    mode: 'Remote',
    highlights: [
      'Reviewed, refactored, and benchmarked OOP (Python & Java) and SQL implementations against strict functional rubrics.',
      'Diagnosed runtime exceptions, async logic defects, and query bottlenecks with top evaluator feedback scores.',
    ],
    tags: ['OOP Python/Java', 'SQL Debugging', 'Code Review'],
  },
];

const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Data Science with Machine Learning',
    issuer: 'upGrad × Lovely Professional University',
    date: 'Jul 2026',
    focus: 'Applied supervised ML algorithms, feature engineering, and model evaluation.',
  },
  {
    title: 'Predictive Traffic Modeling Internship',
    issuer: 'Uber × upGrad & MentorMind',
    date: 'Nov 2025',
    credentialId: 'MM-21996',
    focus: 'Hourly road-junction traffic volume forecasting on historical Uber telemetry datasets.',
    featured: true,
  },
  {
    title: 'Python, Data Science & Machine Learning Integrated',
    issuer: 'CipherSchools (Summer Training)',
    date: 'Jul 2024',
    focus: 'Tableau BI dashboards, SQL extraction, Pandas/NumPy ETL, and EDA.',
  },
  {
    title: 'Become a Data Scientist & Statistical Analysis',
    issuer: 'LinkedIn Learning',
    date: 'Feb 2023',
    focus: 'Data analytics workflows, descriptive statistics, and business decision reporting.',
  },
  {
    title: 'Python Programming Certification',
    issuer: 'Skill Vertex',
    date: 'Dec 2022',
    focus: 'Core Python syntax, data structures, OOP fundamentals, and scripting.',
  },
  {
    title: 'Basics of Machine Learning',
    issuer: 'Great Learning',
    date: 'Sep 2022',
    focus: 'Foundational machine learning concepts, regression, and classification models.',
  },
];

interface ExperienceSectionProps {
  onContact: () => void;
}

export function ExperienceSection({ onContact }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="relative z-20 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#2D3D2B] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-16 text-[#E5E8CE]"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <FadeIn y={30}>
          <div className="mb-14 sm:mb-20 flex flex-col items-center text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E5E8CE]/20 px-4 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B7C8B5]">
              <Briefcase className="h-3.5 w-3.5" />
              Industry Track Record
            </span>
            <h2
              className="font-black uppercase leading-none tracking-tight text-[#E5E8CE]"
              style={{ fontSize: 'clamp(2.8rem, 10.5vw, 138px)' }}
            >
              Experience
            </h2>
          </div>
        </FadeIn>

        {/* Experience Roles List */}
        <div className="flex flex-col divide-y divide-[#E5E8CE]/15 border-y border-[#E5E8CE]/15">
          {EXPERIENCES.map((exp, idx) => (
            <FadeIn
              key={exp.num}
              delay={idx * 0.08}
              y={22}
              className="grid grid-cols-1 gap-6 py-8 sm:py-10 md:grid-cols-12 md:gap-8"
            >
              {/* Left: Index + Period + Mode */}
              <div className="md:col-span-4 flex flex-col justify-between gap-2">
                <div className="flex items-baseline gap-4">
                  <span className="font-black text-3xl sm:text-4xl text-[#789575]">
                    {exp.num}
                  </span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-[#E5E8CE]">
                      {exp.company}
                    </h3>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#B7C8B5] mt-0.5">
                      {exp.mode}
                    </p>
                  </div>
                </div>
                <span className="inline-flex w-fit rounded-full border border-[#789575]/40 bg-[#243223] px-3.5 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[#E5E8CE]/90">
                  {exp.period}
                </span>
              </div>

              {/* Right: Role Title + Highlights + Tags */}
              <div className="md:col-span-8 flex flex-col gap-3">
                <h4 className="text-lg sm:text-xl font-medium tracking-tight text-[#E5E8CE]">
                  {exp.role}
                </h4>

                <ul className="space-y-2 text-sm sm:text-base font-light leading-relaxed text-[#E5E8CE]/80">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#789575]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-1 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#E5E8CE]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#DCE3C6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Certifications Sub-Section */}
        <div id="certifications" className="mt-20 sm:mt-28">
          <FadeIn y={24}>
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#9BB798]">
                  <Award className="h-4 w-4" />
                  Verified Licenses &amp; Credentials
                </p>
                <h3
                  className="mt-2 font-black uppercase leading-none tracking-tight text-[#E5E8CE]"
                  style={{ fontSize: 'clamp(2rem, 5.5vw, 68px)' }}
                >
                  Certifications
                </h3>
              </div>

              <a
                href="https://www.linkedin.com/in/venkata-sai-penumudi/details/certifications/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5E8CE]/35 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#E5E8CE] transition-colors duration-200 hover:bg-[#E5E8CE] hover:text-[#263425]"
              >
                <span>LinkedIn Credentials</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <FadeIn
                key={cert.title}
                delay={idx * 0.06}
                y={18}
                className={`flex flex-col justify-between rounded-3xl border p-6 transition-colors duration-200 ${cert.featured
                    ? 'border-[#9BB798]/70 bg-[#233122]'
                    : 'border-[#E5E8CE]/15 bg-[#253424]/70 hover:border-[#E5E8CE]/35'
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#9BB798]">
                    <span>{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>

                  <h4 className="mt-3 text-lg font-semibold leading-snug text-[#E5E8CE]">
                    {cert.title}
                  </h4>

                  <p className="mt-2 text-sm font-light leading-relaxed text-[#E5E8CE]/75">
                    {cert.focus}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5E8CE]/12 pt-3 text-[11px] uppercase tracking-[0.15em]">
                  {cert.credentialId ? (
                    <span className="font-semibold text-[#C8DFC5]">
                      Credential ID: {cert.credentialId}
                    </span>
                  ) : (
                    <span className="text-[#9BB798]">Verified Certificate</span>
                  )}
                  <Award className="h-4 w-4 text-[#789575]" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Unified Education, Links & Contact Footer Strip */}
        <div className="mt-16 sm:mt-24 border-t border-[#E5E8CE]/15 pt-10 text-sm text-[#E5E8CE]">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#9BB798]">
                <GraduationCap className="h-4 w-4" />
                Education
              </p>
              <p className="font-medium">B.Tech CSE (Aug 2022 – May 2026)</p>
              <p className="mt-1 text-[#E5E8CE]/75">
                Lovely Professional University &bull; CGPA: 7.06/10
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#9BB798]">
                More Verified Work
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[#E5E8CE]/90">
                <a
                  href="https://github.com/venkatasai31-07/car_rental_pro"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#789575] hover:opacity-75"
                >
                  CarRentalPro
                </a>
                <a
                  href="https://public.tableau.com/app/profile/penumudi.venkata.sai/viz/CipherSchoolProject/Dashboard1?publish=yes"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#789575] hover:opacity-75"
                >
                  Coffee Chain Tableau
                </a>
                <a
                  href="https://github.com/venkatasai31-07"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-[#789575] hover:opacity-75"
                >
                  All 24 GitHub Repos
                </a>
              </div>
            </div>

            <div className="md:text-right">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#9BB798]">
                Connect
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 md:justify-end text-[#E5E8CE]/90">
                <button
                  type="button"
                  onClick={onContact}
                  className="underline decoration-[#789575] hover:opacity-75"
                >
                  Contact Modal
                </button>
                <a
                  href="https://www.linkedin.com/in/venkata-sai-penumudi/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-75"
                >
                  LinkedIn
                </a>
                <a
                  href="https://flexsprint-agency.onrender.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-75"
                >
                  Agency: FlexSprint
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
