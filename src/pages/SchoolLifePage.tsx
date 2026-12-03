import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { EditorialScenePlate } from '../components/EditorialScenePlate';
import { SCHOOL_ACTIVITIES, SCHOOL_IMAGES } from '../data/schoolData';

type ActivityFilter =
  | 'All'
  | 'Sports & Aquatics'
  | 'Creative & Performing Arts'
  | 'Clubs & Competitions';

const FILTERS: ActivityFilter[] = [
  'All',
  'Sports & Aquatics',
  'Creative & Performing Arts',
  'Clubs & Competitions',
];

export function SchoolLifePage() {
  const [filter, setFilter] = useState<ActivityFilter>('All');

  const visibleActivities =
    filter === 'All'
      ? SCHOOL_ACTIVITIES
      : SCHOOL_ACTIVITIES.filter((item) => item.category === filter);

  return (
    <div>
      <PageHeader
        kicker="School Life & Co-Curriculars"
        title="Where talent, teamwork, and confidence flourish beyond the classroom."
        description="Every pupil at Peponi Hills Academy explores sports, swimming, music, drama, visual arts, debates, and environmental stewardship."
        breadcrumbCurrent="School Life"
      />

      {/* Sports Spotlight */}
      <section className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Active Childhood
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#142B45]">
                Energy on the pitch, poise on the stage, and curiosity in every club.
              </h2>
              <p className="text-base leading-relaxed text-[#142B45]/80">
                Co-curricular participation is woven into weekly school life. Pupils build
                resilience through football, basketball, and swimming while discovering creative
                expression in choir, fine art, science inquiry, and public speaking.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/trips"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#142B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D]"
                >
                  <span>See School Trips</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/events"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#142B45]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:border-[#C6A15B]"
                >
                  <span>Events &amp; Performances</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white shadow-sm">
                <MediaFrame
                  src={SCHOOL_IMAGES.sportsFootball}
                  alt="Kenyan primary school pupils in forest green and navy kits playing football on a sunny school pitch."
                  className="aspect-[4/3] w-full"
                  fallbackTitle="Peponi Hills Academy Football Pitch"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filterable Activities Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Clubs, Sports &amp; Creative Studios
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45]">
                Ten thriving programmes across the school week.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter school activities"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#142B45]/12 bg-[#F7F6F1] p-1"
            >
              {FILTERS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab}
                  onClick={() => setFilter(tab)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    filter === tab
                      ? 'bg-[#142B45] text-white'
                      : 'text-[#142B45]/75 hover:text-[#142B45]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleActivities.map((activity) => (
              <article
                key={activity.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] transition-colors hover:border-[#C6A15B]"
              >
                <EditorialScenePlate
                  variant={activity.scene}
                  label={activity.title}
                  className="h-44"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-[#234D3D]">
                      {activity.category} · {activity.grades}
                    </p>
                    <h3 className="font-display mt-2 text-xl font-semibold text-[#142B45]">
                      {activity.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#142B45]/80">
                      {activity.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[#142B45]/10 pt-3 font-mono text-xs text-[#142B45]/70">
                    {activity.schedule}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
