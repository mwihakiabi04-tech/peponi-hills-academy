import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { EditorialScenePlate } from '../components/EditorialScenePlate';
import { SCHOOL_EVENTS, SCHOOL_IMAGES } from '../data/schoolData';

type EventCategoryFilter = 'All' | 'Performance' | 'Ceremony' | 'Athletics & Community';

const EVENT_FILTERS: EventCategoryFilter[] = [
  'All',
  'Performance',
  'Ceremony',
  'Athletics & Community',
];

export function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategoryFilter>('All');

  const visibleEvents =
    selectedCategory === 'All'
      ? SCHOOL_EVENTS
      : SCHOOL_EVENTS.filter((item) => item.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="School Events & Performances"
        title="Celebrating voice, talent, effort, and community milestones."
        description="From joyful cultural festivals and talent shows to prize-giving mornings and Grade 6 graduation, our annual calendar brings families together."
        breadcrumbCurrent="Events & Performances"
      />

      {/* Featured Performance Banner */}
      <section className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                On Stage &amp; In Community
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#142B45]">
                Every child takes part in music, drama, and milestone ceremonies.
              </h2>
              <p className="text-base leading-relaxed text-[#142B45]/80">
                School events at Peponi Hills Academy are warm, inclusive occasions where parents,
                grandparents, and teachers gather to applaud steady growth—on the stage, on the
                running track, and in the classroom.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white shadow-sm">
                <MediaFrame
                  src={SCHOOL_IMAGES.musicArts}
                  alt="Kenyan primary school choir and drummers performing in crisp navy uniforms with warm gold sashes."
                  className="aspect-[4/3] w-full"
                  fallbackTitle="Peponi Hills Cultural Festival"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Directory */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Annual Celebrations
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45]">
                Signature performances, sports days, and ceremonies.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter school events"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#142B45]/12 bg-[#F7F6F1] p-1"
            >
              {EVENT_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-[#142B45] text-white'
                      : 'text-[#142B45]/75 hover:text-[#142B45]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleEvents.map((event) => (
              <article
                key={event.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1]"
              >
                <EditorialScenePlate
                  variant={event.scene}
                  label={event.title}
                  className="h-44"
                />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#234D3D]">
                      <Calendar className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                      <span>{event.season}</span>
                      <span aria-hidden="true">·</span>
                      <span>{event.category}</span>
                    </div>

                    <h3 className="font-display mt-2.5 text-xl font-semibold text-[#142B45]">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-[#142B45]/85">
                      {event.summary}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                      {event.details}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
