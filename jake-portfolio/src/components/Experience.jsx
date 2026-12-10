import { Briefcase, GraduationCap, Award, Users } from 'lucide-react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const EXPERIENCE = [
  {
    type: 'work',
    icon: <Briefcase size={16} />,
    role: 'Engineering Student (Co-op)',
    org: 'Government of Newfoundland and Labrador',
    location: 'St. John\'s, NL',
    period: 'September 2026 – December 2026',
    bullets: [
  'Built an Excel project timeline estimator using pivot tables on data from 2800+ historical projects, giving staff data-backed duration estimates',
  'Conducted a case study of a failed local water treatment plant project and presented findings and recommendations to department staff',
  'Analyzed communities across the island to identify municipalities that would benefit from Potable Water Dispensing Unit (PWDU) installation',
  'Built a master KMZ database mapping location and type of past projects to help staff spot gaps in funding coverage',
  'Reviewed and updated the provincial Fire Hall Program Guide',
  'Participated in engineering meetings, providing updates and insight on projects',
],
  },
  {
    type: 'work',
    icon: <Briefcase size={16} />,
    role: 'Engineering Student (Co-op)',
    org: 'DOF Subsea',
    location: 'St. John\'s, NL',
    period: 'January 2026 – May 2026',
    bullets: [
  'Developed deck layouts and lift plans in CAD to support safe operations during offshore activities',
  'Completed an offshore rotation on the Skandi Vinland supporting a choke changeout on a subsea christmas tree, working directly with offshore crews',
  'Wrote SIMOPS plans to coordinate simultaneous activities across vessels for the VMOS project in Argentina',
  'Created routine subsea integrity inspection (RSII) closeout reports and a full choke changeout closeout report',
  'Attended pressure testing of subsea tools at OneSubsea, gaining exposure to FAT procedures and acceptance criteria',
],
  },
  {
    type: 'edu',
    icon: <GraduationCap size={16} />,
    role: 'Bachelor of Engineering & Applied Science',
    org: 'Memorial University of Newfoundland',
    location: 'St. John\'s, NL',
    period: '2024 – 2029 (Expected)',
    detail: 'Co-op Program · Process Engineering · 3rd Year · Class of 2029',
    bullets: [
      'Co-op integrated program with real-world engineering placements each year',
      'Focus on process systems, thermodynamics, fluid mechanics, and CAD',
    ],
  },
]

const AWARDS = [
  { title: 'Transforming Our Horizons Entrance Scholarship', amount: '$6,000', org: 'Memorial University' },
  { title: 'Swimming NL / Memorial University Bursary',     amount: '$1,500', org: 'Swimming NL'        },
  { title: 'Centenary of Responsible Government Scholarship', amount: '$1,000', org: 'Government of NL' },
  { title: '1st Place: Marketing Display',                  amount: 'National', org: 'MATE ROV Competition' },
  { title: 'Excellence Award in Mathematics',               amount: '2022–2024', org: 'Gander Collegiate' },
]

const EXTRA = [
  {
    title: 'Varsity Swimmer',
    org: 'Memorial University of Newfoundland',
    period: '2024 – Present',
    icon: null,
    bullets: [
      '7× provincial record holder · 3× school record holder',
      'Maintain 20+ hour training weeks alongside full academic schedule',
      'Demonstrates discipline, perseverance, and elite time management',
    ],
  },
  {
    title: 'Swim For Hope Fundraiser Volunteer',
    org: 'Dr. H. Bliss Murphy Cancer Centre',
    period: '2015 – Present',
    icon: null,
    bullets: ['Annual fundraising swim event supporting cancer research and care in NL'],
  },
  {
    title: 'Volunteer Basketball Coach',
    org: 'Elementary & Jr. High School',
    period: '2022 – 2024',
    icon: null,
    bullets: ['Coached youth basketball, developing leadership and communication skills'],
  },
]

function TimelineEntry({ entry, index, isLast }) {
  return (
    <div className={`relative pl-10 ${!isLast ? 'pb-10' : ''} reveal reveal-delay-${Math.min(index + 1, 5)}`}>
      {!isLast && <div className="timeline-line" />}

      <div className="absolute left-0 top-1 w-9 h-9 rounded-xl flex items-center justify-center dark:bg-[#111] bg-gray-100 dark:border border dark:border-[#222] border-gray-200 dark:text-[#666] text-gray-500">
        {entry.icon}
      </div>

      <div className="p-5 rounded-2xl dark:bg-[#111] bg-white mono-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
          <div>
            <h3 className="font-display font-700 text-base dark:text-white text-gray-900">
              {entry.role}
            </h3>
            <p className="text-sm font-medium dark:text-[#888] text-gray-500">
              {entry.org}
              <span className="dark:text-[#444] text-gray-400 font-normal"> · {entry.location}</span>
            </p>
          </div>
          <span className="flex-shrink-0 text-xs px-3 py-1 rounded-full dark:bg-[#0a0a0a] bg-gray-100 dark:text-[#555] text-gray-500 dark:border border dark:border-[#1e1e1e] border-gray-200">
            {entry.period}
          </span>
        </div>

        {entry.detail && (
          <p className="text-xs italic dark:text-[#555] text-gray-400 mb-3">{entry.detail}</p>
        )}

        <ul className="space-y-1.5">
          {entry.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2 text-sm dark:text-[#aaa] text-gray-500 leading-relaxed">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 dark:bg-[#333] bg-gray-300" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Experience() {
  const ref = useScrollReveal()

  return (
    <section id="experience" ref={ref} className="py-24 md:py-32 dark:bg-[#0d0d0d] bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        <div className="reveal mb-16">
          <p className="dark:text-[#555] text-gray-400 text-sm font-semibold tracking-widest uppercase mb-3">
            03 &nbsp;/&nbsp; Experience
          </p>
          <h2
            className="font-display font-800 dark:text-white text-gray-900"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', lineHeight: '1.2' }}
          >
            Where I've worked &amp; learned.
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-12 lg:gap-16">

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest dark:text-[#444] text-gray-400 mb-8">
              Work &amp; Education
            </h3>
            <div>
              {EXPERIENCE.map((entry, i) => (
                <TimelineEntry
                  key={entry.org}
                  entry={entry}
                  index={i}
                  isLast={i === EXPERIENCE.length - 1}
                />
              ))}
            </div>
          </div>

          <div className="space-y-10">

            <div className="reveal reveal-delay-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest dark:text-[#444] text-gray-400 mb-4 flex items-center gap-2">
                <Award size={12} />
                Awards &amp; Recognition
              </h3>
              <div className="space-y-2">
                {AWARDS.map((award) => (
                  <div
                    key={award.title}
                    className="flex items-start gap-3 p-3 rounded-xl dark:bg-[#111] bg-white dark:border border dark:border-[#1e1e1e] border-gray-200 hover:dark:border-[#2a2a2a] hover:border-gray-300 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg dark:bg-[#1a1a1a] bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <Award size={13} className="dark:text-[#666] text-gray-400" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium dark:text-[#aaa] text-gray-700 leading-snug">
                        {award.title}
                      </p>
                      <p className="text-[11px] dark:text-[#555] text-gray-400 mt-0.5">
                        {award.org} · <span className="dark:text-[#888] text-gray-600 font-medium">{award.amount}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal reveal-delay-3">
              <h3 className="text-xs font-semibold uppercase tracking-widest dark:text-[#444] text-gray-400 mb-4 flex items-center gap-2">
                <Users size={12} />
                Extra-Curriculars &amp; Volunteering
              </h3>
              <div className="space-y-3">
                {EXTRA.map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl dark:bg-[#111] bg-white dark:border border dark:border-[#1e1e1e] border-gray-200"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-display font-600 text-sm dark:text-white text-gray-900">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-[11px] dark:text-[#555] text-gray-400 mb-2">{item.org} · {item.period}</p>
                    {item.bullets.map((b, i) => (
                      <p key={i} className="text-xs dark:text-[#555] text-gray-400 leading-relaxed">{b}</p>
                    ))}
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
