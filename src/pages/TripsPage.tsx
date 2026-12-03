import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { EditorialScenePlate } from '../components/EditorialScenePlate';
import { SCHOOL_IMAGES, SCHOOL_TRIPS } from '../data/schoolData';

export function TripsPage() {
  return (
    <div>
      <PageHeader
        kicker="School Trips & Educational Tours"
        title="Learning out in Kenya’s museums, forests, and wildlife reserves."
        description="Carefully supervised termly field excursions turn geography, Kenyan history, and environmental conservation into unforgettable lived experiences."
        breadcrumbCurrent="School Trips"
      />

      {/* Featured Excursion */}
      <section className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white shadow-sm">
                <MediaFrame
                  src={SCHOOL_IMAGES.wildlifeExcursion}
                  alt="Kenyan primary school pupils in khaki shirts and field hats watching giraffes with a park educator at Nairobi National Park."
                  className="aspect-[4/3] w-full"
                  fallbackTitle="Nairobi National Park Excursion"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Outdoor Classroom
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#142B45]">
                Every term includes structured, curriculum-linked field exploration.
              </h2>
              <p className="text-base leading-relaxed text-[#142B45]/80">
                Before each trip, teachers prepare clear observation journals and safety briefings.
                Pupils travel in vetted school transport with first-aid certified staff, park
                educators, and low supervision ratios.
              </p>
              <ul className="space-y-2.5 text-sm text-[#142B45]/85">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#234D3D] shrink-0" aria-hidden="true" />
                  <span>Full parental consent and medical readiness forms</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#234D3D] shrink-0" aria-hidden="true" />
                  <span>Curriculum reflection projects upon return to class</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#234D3D] shrink-0" aria-hidden="true" />
                  <span>Hands-on conservation and Kenyan cultural appreciation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Excursion Destinations Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
              Annual Excursion Programme
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45]">
              Museums, heritage landmarks, and wildlife conservation sites.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {SCHOOL_TRIPS.map((trip) => (
              <article
                key={trip.id}
                className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1]"
              >
                <EditorialScenePlate
                  variant={trip.scene}
                  label={trip.location}
                  className="h-48"
                />
                <div className="p-6 sm:p-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#234D3D]">
                    <span>{trip.focus}</span>
                    <span aria-hidden="true">·</span>
                    <span>{trip.grades}</span>
                  </div>

                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#142B45]">
                    {trip.title}
                  </h3>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#142B45]/70">
                    <MapPin className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                    <span>{trip.location}</span>
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#142B45]/80">
                    {trip.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#142B45]/10 pt-4 text-xs text-[#142B45]/80">
                    {trip.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C6A15B] shrink-0" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] p-6 sm:p-8">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#142B45]">
                Want to see more excursion highlights and campus moments?
              </h3>
              <p className="mt-1 text-sm text-[#142B45]/75">
                Browse our interactive Gallery filtered by School Trips, Sports, and Classrooms.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#142B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D]"
            >
              <span>Visit Photo Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
