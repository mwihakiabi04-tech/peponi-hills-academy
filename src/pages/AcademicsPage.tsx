import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Cpu, FlaskConical, Languages, Layers } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { SCHOOL_IMAGES } from '../data/schoolData';

type DivisionKey = 'lower' | 'upper';

const DIVISIONS: Record<
  DivisionKey,
  {
    title: string;
    grades: string;
    summary: string;
    subjects: string[];
    approach: string;
  }
> = {
  lower: {
    title: 'Lower Primary School',
    grades: 'Grades 1 – 3',
    summary:
      'Building joyful, unshakeable foundations in reading fluency, Kiswahili and English expression, concrete numeracy, environmental awareness, and social confidence.',
    subjects: [
      'Literacy & Guided Phonics (English)',
      'Kiswahili Language Activities',
      'Concrete Mathematics & Number Sense',
      'Environmental & Hygiene Activities',
      'Creative Arts, Music & Movement',
      'Religious & Moral Values Education',
    ],
    approach:
      'Tactile manipulatives, small reading circles, storytelling corners, and daily guided observation with class teachers and teaching assistants.',
  },
  upper: {
    title: 'Upper Primary School',
    grades: 'Grades 4 – 6',
    summary:
      'Transitioning learners into independent inquiry, structured analytical writing, practical science investigations, digital literacy, and leadership ahead of Junior School.',
    subjects: [
      'English & Kiswahili Composition & Debate',
      'Mathematics & Applied Problem Solving',
      'Science, Technology & Practical Inquiry',
      'Social Studies, Citizenship & Kenyan Heritage',
      'Agriculture, Nutrition & Home Science',
      'Digital Literacy, Coding & Creative Arts',
    ],
    approach:
      'Project-based learner portfolios, science laboratory experiments, structured group discussions, and KPSEA readiness mentorship.',
  },
};

const LEARNING_PILLARS = [
  {
    title: 'Classroom Learning & Mentorship',
    description:
      'Interactive seating, small-group teacher conferences, and formative feedback loops ensure every learner stays engaged and supported.',
    Icon: Layers,
  },
  {
    title: 'Digital Learning & Coding',
    description:
      'Dedicated tablet and computer sessions teach safe digital citizenship, block coding, keyboard fluency, and research skills.',
    Icon: Cpu,
  },
  {
    title: 'Science & Practical Discovery',
    description:
      'Hands-on experiments with solar kits, plant germination, simple circuits, and weather stations connect theory to real observation.',
    Icon: FlaskConical,
  },
  {
    title: 'Reading & Literacy Programmes',
    description:
      'Daily Drop-Everything-and-Read sessions, levelled library lending, and bilingual English/Kiswahili storytelling nourish expressive writers.',
    Icon: BookOpen,
  },
  {
    title: 'Co-Curricular Integration',
    description:
      'Debates, music festivals, nature club fieldwork, and educational trips deepen classroom understanding beyond textbooks.',
    Icon: Languages,
  },
];

export function AcademicsPage() {
  const [activeDivision, setActiveDivision] = useState<DivisionKey>('lower');
  const current = DIVISIONS[activeDivision];

  return (
    <div>
      <PageHeader
        kicker="Academics · Competency-Based Education"
        title="Curious thinkers built on strong literacy, science, and practical mastery."
        description="Aligned with Kenya’s Competency-Based Education (CBE) curriculum, our programmes nurture foundational fluency, independent inquiry, and creative confidence."
        breadcrumbCurrent="Academics"
      />

      {/* CBE Feature Split */}
      <section className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white shadow-sm">
                <MediaFrame
                  src={SCHOOL_IMAGES.classroomCbe}
                  alt="Kenyan primary school teacher guiding pupils in navy uniforms around a classroom table with solar system models, notebooks, and a tablet."
                  className="aspect-[4/3] w-full"
                  fallbackTitle="Classroom Inquiry at Peponi Hills"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Competency-Based Education (CBE)
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#142B45]">
                Learning through guided inquiry, collaboration, and real-world projects.
              </h2>
              <p className="text-base leading-relaxed text-[#142B45]/85">
                Rather than relying on rote memorisation alone, our teachers design lessons where
                pupils test ideas, discuss findings with peers, create learner portfolios, and
                apply mathematics and science to everyday Kenyan contexts.
              </p>
              <p className="text-base leading-relaxed text-[#142B45]/80">
                Regular formative check-ins allow teachers to stretch high-achieving learners
                while providing calm, early support whenever a child needs extra practice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lower vs Upper Primary Switcher */}
      <section className="border-b border-[#142B45]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Academic Divisions
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45]">
                Structured progression from Grade 1 to Grade 6.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Primary school divisions"
              className="inline-flex w-fit rounded-xl border border-[#142B45]/15 bg-[#F7F6F1] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDivision === 'lower'}
                onClick={() => setActiveDivision('lower')}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeDivision === 'lower'
                    ? 'bg-[#142B45] text-white'
                    : 'text-[#142B45]/75 hover:text-[#142B45]'
                }`}
              >
                Lower Primary (1–3)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeDivision === 'upper'}
                onClick={() => setActiveDivision('upper')}
                className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeDivision === 'upper'
                    ? 'bg-[#142B45] text-white'
                    : 'text-[#142B45]/75 hover:text-[#142B45]'
                }`}
              >
                Upper Primary (4–6)
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] p-6 sm:p-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-mono text-xs font-semibold text-[#C6A15B]">
                {current.grades}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#142B45]">
                {current.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#142B45]/80">
                {current.summary}
              </p>
              <div className="border-t border-[#142B45]/10 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#234D3D]">
                  Teaching Method
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#142B45]/80">
                  {current.approach}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#234D3D]">
                Key Learning Areas
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {current.subjects.map((subject) => (
                  <div
                    key={subject}
                    className="rounded-xl border border-[#142B45]/10 bg-white px-4 py-3.5 text-sm font-medium text-[#142B45]"
                  >
                    {subject}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Pillars */}
      <section className="bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
              How We Teach
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45]">
              Programmes that cultivate skill, curiosity, and joy.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_PILLARS.map((pillar) => {
              const Icon = pillar.Icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#142B45]/12 bg-white p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#234D3D]/10 text-[#234D3D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold text-[#142B45]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                    {pillar.description}
                  </p>
                </div>
              );
            })}

            <div className="flex flex-col justify-between rounded-2xl bg-[#142B45] p-6 text-white">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                  Academic Partnership
                </p>
                <h3 className="font-display mt-3 text-xl font-semibold">
                  Explore our co-curricular programmes and outdoor tours.
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/school-life"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6A15B] hover:text-white"
                >
                  <span>School Life</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/trips"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 hover:text-[#C6A15B]"
                >
                  <span>Educational Trips</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
