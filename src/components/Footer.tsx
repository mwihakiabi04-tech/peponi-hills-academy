import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';
import { SCHOOL_INFO } from '../data/schoolData';

export function Footer() {
  return (
    <footer className="border-t border-[#C6A15B]/30 bg-[#142B45] text-[#F7F6F1]">
      <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <SchoolLogo size="md" variant="light" />
              <div>
                <span className="font-display block text-lg font-semibold text-white">
                  {SCHOOL_INFO.name}
                </span>
                <span className="block text-xs text-[#C6A15B]">
                  {SCHOOL_INFO.tagline}
                </span>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#F7F6F1]/75">
              A premier Kenyan primary school dedicated to Competency-Based learning, strong moral
              character, and joyful discovery from Grade 1 to Grade 6.
            </p>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
              School
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F6F1]/80">
              <li>
                <Link to="/about" className="transition-colors hover:text-[#C6A15B]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/academics" className="transition-colors hover:text-[#C6A15B]">
                  Academics
                </Link>
              </li>
              <li>
                <Link to="/staff" className="transition-colors hover:text-[#C6A15B]">
                  Leadership &amp; Staff
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="transition-colors hover:text-[#C6A15B]">
                  Admissions
                </Link>
              </li>
            </ul>
          </div>

          {/* Campus Life Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
              Student Life
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F6F1]/80">
              <li>
                <Link to="/school-life" className="transition-colors hover:text-[#C6A15B]">
                  Sports, Clubs &amp; Arts
                </Link>
              </li>
              <li>
                <Link to="/trips" className="transition-colors hover:text-[#C6A15B]">
                  School Trips &amp; Tours
                </Link>
              </li>
              <li>
                <Link to="/events" className="transition-colors hover:text-[#C6A15B]">
                  Events &amp; Performances
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-[#C6A15B]">
                  Photo Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
              Contact Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F6F1]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <span>{SCHOOL_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <span>{SCHOOL_INFO.phonePlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <Link to="/contact" className="transition-colors hover:text-[#C6A15B]">
                  {SCHOOL_INFO.emailPlaceholder}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#F7F6F1]/65 sm:flex-row sm:items-center">
          <p>© 2026 Peponi Hills Academy. Fictional demonstration school website.</p>
          <p>{SCHOOL_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
