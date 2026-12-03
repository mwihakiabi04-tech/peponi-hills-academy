import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbCurrent: string;
}

export function PageHeader({
  kicker,
  title,
  description,
  breadcrumbCurrent,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#C6A15B]/25 bg-[#142B45] py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#234D3D]/55 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#F7F6F1]/75">
          <Link to="/" className="transition-colors hover:text-[#C6A15B]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#C6A15B]" aria-hidden="true" />
          <span className="text-[#C6A15B]">{breadcrumbCurrent}</span>
        </nav>

        <div className="mt-6 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C6A15B]" aria-hidden="true" />
            <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
              {kicker}
            </p>
          </div>
          <h1 className="font-display mt-3 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F6F1]/85 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
