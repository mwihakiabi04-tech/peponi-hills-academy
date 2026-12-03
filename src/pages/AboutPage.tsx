import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, HeartHandshake, Leaf, Shield, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { EditorialScenePlate } from '../components/EditorialScenePlate';
import { SchoolLogo } from '../components/SchoolLogo';

const CORE_VALUES = [
  {
    title: 'Integrity & Honesty',
    description: 'Doing what is right in classrooms, friendships, and competitions even when no one is watching.',
    Icon: Shield,
  },
  {
    title: 'Curiosity & Excellence',
    description: 'Asking thoughtful questions, reading widely, and putting steady effort into every piece of work.',
    Icon: Sparkles,
  },
  {
    title: 'Respect & Empathy',
    description: 'Listening with patience, celebrating Kenya’s rich diversity, and caring for younger peers.',
    Icon: HeartHandshake,
  },
  {
    title: 'Environmental Stewardship',
    description: 'Tending our highland trees, conserving water, and protecting Kenya’s natural habitats.',
    Icon: Leaf,
  },
  {
    title: 'Love of Lifelong Learning',
    description: 'Building joyful habits of reading, inquiry, and reflection that last well beyond primary school.',
    Icon: BookOpen,
  },
];

export function AboutPage() {
  return (
    <div>
      <PageHeader
        kicker="About Peponi Hills Academy"
        title="Grounded in Kenyan values, designed for confident modern learners."
        description="Learn about our school’s heritage, educational mission, serene highland campus, and the leadership guiding every child."
        breadcrumbCurrent="About Us"
      />

      {/* History & Campus Environment */}
      <section className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Our Story &amp; Environment
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#142B45]">
                A thoughtfully designed primary school on the green ridges of Kiambu Highlands.
              </h2>
              <p className="text-base leading-relaxed text-[#142B45]/85">
                Founded as a close-knit community primary school in Nairobi’s leafy highlands, Peponi
                Hills Academy grew from a simple conviction: children flourish when rigorous
                teaching is paired with calm outdoor spaces, attentive teachers, and genuine warmth.
              </p>
              <p className="text-base leading-relaxed text-[#142B45]/80">
                Our campus features bright cross-ventilated stone classrooms, shaded reading
                verandas, a timber-beamed central library, dedicated science and digital learning
                studios, grass football pitches, basketball courts, and a heated 25-metre swimming
                pool surrounded by indigenous acacia trees.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white">
                <EditorialScenePlate
                  variant="campus-courtyard"
                  label="Stone Courtyards & Verandas"
                  className="h-44"
                />
                <div className="p-4">
                  <p className="text-sm font-semibold text-[#142B45]">Academic Wings</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#142B45]/75">
                    Purpose-built Lower and Upper Primary blocks bathed in natural highland daylight.
                  </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white">
                <EditorialScenePlate
                  variant="library-reading"
                  label="Central Reading Library"
                  className="h-44"
                />
                <div className="p-4">
                  <p className="text-sm font-semibold text-[#142B45]">Library &amp; Discovery Hub</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#142B45]/75">
                    Curated English and Kiswahili fiction, reference atlases, and quiet reading nooks.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Educational Philosophy */}
      <section className="border-b border-[#142B45]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-[#142B45]/12 bg-[#142B45] p-8 text-white">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                Our Vision
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold">
                Inspiring compassionate, capable young citizens.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F6F1]/85">
                To be a trusted Kenyan primary school known for nurturing curious thinkers,
                ethical leaders, and joyful lifelong learners ready for tomorrow’s world.
              </p>
            </div>

            <div className="rounded-2xl border border-[#142B45]/12 bg-[#234D3D] p-8 text-white">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                Our Mission
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold">
                Holistic learning in a supportive community.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F6F1]/85">
                To deliver Competency-Based Education with small-class mentorship, rich sports and
                creative arts, and strong partnerships with parents at every milestone.
              </p>
            </div>

            <div className="rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] p-8">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Educational Philosophy
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[#142B45]">
                Every child learns by doing, questioning, and reflecting.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#142B45]/80">
                We balance structured mastery of foundational literacy and mathematics with hands-on
                projects, teamwork on the field, and serene space for creative expression.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
              Core Values
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45]">
              The principles woven into every school day.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((value) => {
              const Icon = value.Icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-[#142B45]/12 bg-white p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#142B45]/8 text-[#234D3D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold text-[#142B45]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Headteacher's Welcoming Message */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="rounded-2xl border border-[#C6A15B]/45 bg-[#F7F6F1] p-8 sm:p-12">
            <div className="flex items-center gap-4">
              <SchoolLogo size="md" variant="dark" />
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                  From the Headteacher’s Desk
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#142B45]">
                  A Warm Welcome to Peponi Hills Academy
                </h2>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#142B45]/85">
              <p>
                Dear Parents and Guardians,
              </p>
              <p>
                Choosing a primary school is one of the most meaningful decisions a family makes. At
                Peponi Hills Academy, we treat that trust with care. From the moment pupils greet
                their teachers at the morning gate to afternoon choir rehearsals and football
                fixtures on our highland fields, our focus is on raising confident, kind, and
                intellectually curious children.
              </p>
              <p>
                Under Kenya’s Competency-Based Education framework, our teachers get to know how
                each learner thinks—celebrating strengths, supporting challenges early, and
                inviting parents into an open, joyful partnership throughout Grades 1 to 6.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#142B45]/12 pt-6">
              <div>
                <p className="font-display text-lg font-semibold text-[#142B45]">
                  Mrs. Grace Wanjiku Kamau
                </p>
                <p className="text-xs text-[#142B45]/75">
                  Headteacher, Peponi Hills Academy
                </p>
              </div>
              <Link
                to="/admissions"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#142B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D]"
              >
                <span>Arrange a Campus Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
