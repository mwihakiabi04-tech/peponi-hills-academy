import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Compass, GraduationCap, Music, ShieldCheck, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MediaFrame } from '../components/MediaFrame';
import { EditorialScenePlate } from '../components/EditorialScenePlate';
import {
  PHILOSOPHY_PILLARS,
  SCHOOL_IMAGES,
  SCHOOL_INFO,
  UPCOMING_NEWS_EVENTS,
} from '../data/schoolData';

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section aria-labelledby="home-hero-heading" className="relative overflow-hidden bg-[#142B45] text-white">
        <div className="absolute inset-0">
          <MediaFrame
            src={SCHOOL_IMAGES.heroCampus}
            alt="Kenyan primary school pupils in navy blue and forest green uniforms walking across the sunlit Peponi Hills Academy campus."
            className="h-full w-full"
            imgClassName="h-full w-full object-cover object-center"
            fallbackTitle="Peponi Hills Academy Campus"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#142B45]/92 via-[#142B45]/72 to-[#142B45]/30"
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:px-8 sm:py-32 lg:py-36">
          <div className="max-w-2xl">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C6A15B]" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                {SCHOOL_INFO.name} · {SCHOOL_INFO.tagline}
              </p>
            </motion.div>

            <motion.h1
              id="home-hero-heading"
              {...fadeUp(0.06)}
              className="font-display mt-4 text-[clamp(2.35rem,5vw,4rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]"
            >
              Nurturing Young Minds. Inspiring Bright Futures.
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F6F1]/90 sm:text-lg"
            >
              Set on serene highland grounds in Kenya, Peponi Hills Academy blends Competency-Based
              Education with warm mentorship, outdoor discovery, and purposeful character growth for
              learners from Grade 1 to Grade 6.
            </motion.p>

            <motion.div
              {...fadeUp(0.18)}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Link
                to="/about"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#142B45] transition-colors duration-150 hover:bg-[#D5B576] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                <span>Explore Our School</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/admissions"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#C6A15B] hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] whitespace-nowrap shrink-0"
              >
                <span>Admissions Enquiry</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EDUCATIONAL PHILOSOPHY OVERVIEW */}
      <section aria-labelledby="philosophy-heading" className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Educational Philosophy
              </p>
              <h2
                id="philosophy-heading"
                className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45] sm:text-4xl [text-wrap:balance]"
              >
                Where academic curiosity meets character and belonging.
              </h2>
            </div>
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#234D3D] transition-colors hover:text-[#142B45] whitespace-nowrap shrink-0"
            >
              <span>View CBE Academics</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#142B45]/12 pt-10 md:grid-cols-3">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div key={pillar.index} className="space-y-2.5">
                <p className="font-mono text-xs font-semibold text-[#C6A15B] tabular-nums">
                  {pillar.index}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#142B45]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#142B45]/80">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED SCHOOL ACTIVITIES */}
      <section aria-labelledby="featured-activities-heading" className="border-b border-[#142B45]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Life Beyond the Desk
              </p>
              <h2
                id="featured-activities-heading"
                className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45] sm:text-4xl"
              >
                Sports, creative arts, and field discovery every week.
              </h2>
            </div>
            <Link
              to="/school-life"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B45] transition-colors hover:text-[#234D3D] whitespace-nowrap shrink-0"
            >
              <span>Explore School Life</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Link
              to="/school-life"
              className="group overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A15B]"
            >
              <EditorialScenePlate
                variant="football"
                label="Sports & Aquatics"
                className="h-48"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#234D3D]">
                  <Trophy className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Football · Basketball · Swimming</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold text-[#142B45] group-hover:text-[#234D3D]">
                  Athletics &amp; Team Sports
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                  Daily movement, water confidence, and inter-house teamwork on dedicated pitches
                  and our 25-metre swimming pool.
                </p>
              </div>
            </Link>

            <Link
              to="/events"
              className="group overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A15B]"
            >
              <EditorialScenePlate
                variant="music"
                label="Choir, Drama & Fine Arts"
                className="h-48"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#234D3D]">
                  <Music className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Choir · Percussion · Stagecraft</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold text-[#142B45] group-hover:text-[#234D3D]">
                  Music, Dance &amp; Drama
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                  Expressive cultural festivals, spoken-word evenings, and visual arts exhibitions
                  built around every child&apos;s voice.
                </p>
              </div>
            </Link>

            <Link
              to="/trips"
              className="group overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A15B]"
            >
              <EditorialScenePlate
                variant="wildlife"
                label="Kenyan Field Expeditions"
                className="h-48"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#234D3D]">
                  <Compass className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                  <span>Parks · Museums · Conservation</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-semibold text-[#142B45] group-hover:text-[#234D3D]">
                  School Trips &amp; Nature Tours
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                  Termly visits to Nairobi National Park, National Museums of Kenya, and Karura
                  Forest connecting classroom lessons to Kenya&apos;s heritage.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LEADERSHIP SPOTLIGHT */}
      <section aria-labelledby="leadership-heading" className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white shadow-sm">
                <MediaFrame
                  src={SCHOOL_IMAGES.headteacherPortrait}
                  alt="Mrs. Grace Wanjiku Kamau, Headteacher of Peponi Hills Academy, standing in the school library."
                  className="aspect-square w-full"
                  imgClassName="h-full w-full object-cover"
                  fallbackTitle="Mrs. Grace Wanjiku Kamau"
                />
              </div>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#C6A15B]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                  School Leadership
                </p>
              </div>

              <h2
                id="leadership-heading"
                className="font-display text-3xl font-semibold tracking-tight text-[#142B45] sm:text-4xl [text-wrap:balance]"
              >
                Experienced educators guiding every stage of primary school.
              </h2>

              <blockquote className="border-y border-[#142B45]/12 py-5 font-display text-xl italic leading-relaxed text-[#142B45]">
                &ldquo;A great primary school knows each child by name, notices their quiet
                strengths early, and surrounds them with joyful expectations.&rdquo;
              </blockquote>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-[#142B45]">
                    Mrs. Grace Wanjiku Kamau
                  </p>
                  <p className="text-sm text-[#142B45]/75">
                    Headteacher · M.Ed. Educational Leadership
                  </p>
                </div>

                <Link
                  to="/staff"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#142B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D] whitespace-nowrap shrink-0"
                >
                  <span>Meet Leadership &amp; Teachers</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PHOTO GALLERY PREVIEW */}
      <section aria-labelledby="gallery-preview-heading" className="border-b border-[#142B45]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Campus Visual Archive
              </p>
              <h2
                id="gallery-preview-heading"
                className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45] sm:text-4xl"
              >
                Inside our classrooms, pitches, and celebrations.
              </h2>
            </div>

            <Link
              to="/gallery"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#142B45]/20 px-5 py-2.5 text-sm font-semibold text-[#142B45] transition-colors hover:border-[#C6A15B] hover:bg-[#F7F6F1] whitespace-nowrap shrink-0"
            >
              <span>Open Full Photo Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Classrooms & CBE Labs',
                to: '/academics',
                variant: 'library-reading' as const,
                caption: 'Hands-on inquiry & literacy',
              },
              {
                title: 'Aquatics & Court Sports',
                to: '/school-life',
                variant: 'swimming-pool' as const,
                caption: 'Swimming, basketball & football',
              },
              {
                title: 'Creative & Performing Arts',
                to: '/events',
                variant: 'art-studio' as const,
                caption: 'Choir, drama & fine arts',
              },
              {
                title: 'Museums & Field Trips',
                to: '/trips',
                variant: 'museum-trip' as const,
                caption: 'Outdoor Kenyan excursions',
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6A15B]"
              >
                <EditorialScenePlate
                  variant={item.variant}
                  label={item.title}
                  className="h-44"
                />
                <div className="flex items-center justify-between px-4 py-3.5">
                  <span className="text-xs font-medium text-[#142B45]/80">{item.caption}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#C6A15B] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. UPCOMING EVENTS & SCHOOL NEWS */}
      <section aria-labelledby="news-heading" className="bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Calendar &amp; Announcements
              </p>
              <h2
                id="news-heading"
                className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45] sm:text-4xl"
              >
                Upcoming events and school news.
              </h2>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B45] transition-colors hover:text-[#234D3D] whitespace-nowrap shrink-0"
            >
              <span>All School Events</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {UPCOMING_NEWS_EVENTS.map((item) => (
              <Link
                key={item.id}
                to={item.linkTo}
                className="group flex flex-col justify-between rounded-2xl border border-[#142B45]/12 bg-white p-6 transition-colors hover:border-[#C6A15B]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#234D3D]">
                    <Calendar className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                    <span className="font-mono font-medium tabular-nums">{item.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold">{item.category}</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-semibold text-[#142B45] group-hover:text-[#234D3D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#142B45]">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          {/* Admissions Callout Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#142B45] p-8 text-white md:flex-row md:items-center sm:p-10">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Admissions · Grades 1 to 6</span>
              </div>
              <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                Visit Peponi Hills Academy with your family.
              </h3>
              <p className="text-sm leading-relaxed text-[#F7F6F1]/80">
                Book a guided campus walk, meet our teachers, and learn how our Competency-Based
                programme supports your child&apos;s growth.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/admissions"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#142B45] transition-colors hover:bg-[#D5B576] whitespace-nowrap"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Admissions Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
