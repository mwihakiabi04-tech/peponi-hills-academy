import {
  Award,
  BookOpen,
  Compass,
  Drama,
  Flame,
  GraduationCap,
  Landmark,
  Leaf,
  Microscope,
  Music,
  Palette,
  Sparkles,
  Trophy,
  Users,
  Waves,
} from 'lucide-react';

export type PlateVariant =
  | 'football'
  | 'basketball'
  | 'swimming'
  | 'music'
  | 'drama'
  | 'art'
  | 'debate'
  | 'science'
  | 'nature'
  | 'competitions'
  | 'wildlife'
  | 'museum'
  | 'cultural'
  | 'conservation'
  | 'talent'
  | 'sportsday'
  | 'prizegiving'
  | 'graduation'
  | 'parentsday'
  | 'campus-courtyard'
  | 'science-lab'
  | 'basketball-court'
  | 'swimming-pool'
  | 'art-studio'
  | 'museum-trip'
  | 'graduation-stage'
  | 'library-reading';

interface EditorialScenePlateProps {
  variant: PlateVariant;
  label: string;
  className?: string;
}

const VARIANT_CONFIG: Record<
  PlateVariant,
  { bg: string; accent: string; Icon: typeof Trophy }
> = {
  football: { bg: 'from-[#142B45] to-[#234D3D]', accent: '#C6A15B', Icon: Trophy },
  basketball: { bg: 'from-[#1D3557] to-[#142B45]', accent: '#C6A15B', Icon: Flame },
  swimming: { bg: 'from-[#142B45] to-[#1B4965]', accent: '#C6A15B', Icon: Waves },
  music: { bg: 'from-[#234D3D] to-[#142B45]', accent: '#C6A15B', Icon: Music },
  drama: { bg: 'from-[#142B45] to-[#2A403D]', accent: '#C6A15B', Icon: Drama },
  art: { bg: 'from-[#234D3D] to-[#1D3B31]', accent: '#C6A15B', Icon: Palette },
  debate: { bg: 'from-[#142B45] to-[#1D324A]', accent: '#C6A15B', Icon: BookOpen },
  science: { bg: 'from-[#163344] to-[#234D3D]', accent: '#C6A15B', Icon: Microscope },
  nature: { bg: 'from-[#234D3D] to-[#1A3D2F]', accent: '#C6A15B', Icon: Leaf },
  competitions: { bg: 'from-[#142B45] to-[#234D3D]', accent: '#C6A15B', Icon: Award },
  wildlife: { bg: 'from-[#234D3D] to-[#142B45]', accent: '#C6A15B', Icon: Compass },
  museum: { bg: 'from-[#142B45] to-[#283B4E]', accent: '#C6A15B', Icon: Landmark },
  cultural: { bg: 'from-[#234D3D] to-[#2C3E2D]', accent: '#C6A15B', Icon: Sparkles },
  conservation: { bg: 'from-[#1E4435] to-[#142B45]', accent: '#C6A15B', Icon: Leaf },
  talent: { bg: 'from-[#142B45] to-[#234D3D]', accent: '#C6A15B', Icon: Music },
  sportsday: { bg: 'from-[#234D3D] to-[#142B45]', accent: '#C6A15B', Icon: Trophy },
  prizegiving: { bg: 'from-[#142B45] to-[#1C3554]', accent: '#C6A15B', Icon: Award },
  graduation: { bg: 'from-[#142B45] to-[#234D3D]', accent: '#C6A15B', Icon: GraduationCap },
  parentsday: { bg: 'from-[#234D3D] to-[#18384A]', accent: '#C6A15B', Icon: Users },
  'campus-courtyard': { bg: 'from-[#142B45] to-[#234D3D]', accent: '#C6A15B', Icon: Landmark },
  'science-lab': { bg: 'from-[#163344] to-[#234D3D]', accent: '#C6A15B', Icon: Microscope },
  'basketball-court': { bg: 'from-[#1D3557] to-[#142B45]', accent: '#C6A15B', Icon: Flame },
  'swimming-pool': { bg: 'from-[#142B45] to-[#1B4965]', accent: '#C6A15B', Icon: Waves },
  'art-studio': { bg: 'from-[#234D3D] to-[#1D3B31]', accent: '#C6A15B', Icon: Palette },
  'museum-trip': { bg: 'from-[#142B45] to-[#283B4E]', accent: '#C6A15B', Icon: Landmark },
  'graduation-stage': { bg: 'from-[#142B45] to-[#234D3D]', accent: '#C6A15B', Icon: GraduationCap },
  'library-reading': { bg: 'from-[#1B3A3B] to-[#142B45]', accent: '#C6A15B', Icon: BookOpen },
};

export function EditorialScenePlate({
  variant,
  label,
  className = '',
}: EditorialScenePlateProps) {
  const { bg, Icon } = VARIANT_CONFIG[variant];

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${bg} p-6 text-center ${className}`}
    >
      {/* Subtle geometric academy arch lines */}
      <svg
        viewBox="0 0 240 160"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        aria-hidden="true"
      >
        <circle cx="120" cy="80" r="56" stroke="#C6A15B" strokeWidth="0.9" />
        <circle cx="120" cy="80" r="82" stroke="#F7F6F1" strokeWidth="0.6" strokeDasharray="3 5" />
        <path d="M0 132 Q 80 105 150 128 T 240 120" stroke="#C6A15B" strokeWidth="1" />
      </svg>

      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C6A15B]/45 bg-[#FFFFFF]/10 text-[#C6A15B]">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>

      <p className="relative mt-4 font-display text-sm font-medium tracking-wide text-[#F7F6F1]">
        {label}
      </p>
      <span className="relative mt-1.5 h-px w-10 bg-[#C6A15B]/70" aria-hidden="true" />
    </div>
  );
}
