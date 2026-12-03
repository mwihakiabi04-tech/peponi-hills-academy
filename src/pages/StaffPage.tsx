import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { SchoolLogo } from '../components/SchoolLogo';
import { STAFF_MEMBERS, StaffMember } from '../data/schoolData';

type DepartmentFilter =
  | 'All'
  | 'Leadership'
  | 'Heads of Department'
  | 'Class Teachers'
  | 'Sports & Co-Curricular';

const DEPARTMENTS: DepartmentFilter[] = [
  'All',
  'Leadership',
  'Heads of Department',
  'Class Teachers',
  'Sports & Co-Curricular',
];

function StaffPortraitFrame({ member }: { member: StaffMember }) {
  if (member.portrait) {
    return (
      <MediaFrame
        src={member.portrait}
        alt={`Portrait of ${member.name}, ${member.role} at Peponi Hills Academy.`}
        className="aspect-square w-full"
        imgClassName="h-full w-full object-cover"
        fallbackTitle={member.name}
      />
    );
  }

  return (
    <div className="relative flex aspect-square w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#142B45] via-[#1B3A42] to-[#234D3D] p-6 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-[#C6A15B]/25"
      />
      <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C6A15B] bg-[#142B45]/70 font-display text-2xl font-semibold text-[#F7F6F1]">
        {member.initials}
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-[#C6A15B]">
        <SchoolLogo variant="light" size="sm" />
        <span className="font-medium tracking-wide">{member.department}</span>
      </div>
    </div>
  );
}

export function StaffPage() {
  const [selectedDept, setSelectedDept] = useState<DepartmentFilter>('All');

  const filteredStaff =
    selectedDept === 'All'
      ? STAFF_MEMBERS
      : STAFF_MEMBERS.filter((member) => member.department === selectedDept);

  return (
    <div>
      <PageHeader
        kicker="Our Leadership & Teachers"
        title="Dedicated educators who know and champion every learner."
        description="Meet the school leadership team, heads of department, class teachers, and co-curricular coordinators guiding Peponi Hills Academy."
        breadcrumbCurrent="Leadership & Staff"
      />

      <section className="bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Faculty Directory
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#142B45]">
                Leadership, Academic Heads &amp; Specialist Staff
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter staff by department"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#142B45]/12 bg-white p-1"
            >
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={selectedDept === dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedDept === dept
                      ? 'bg-[#142B45] text-white'
                      : 'text-[#142B45]/75 hover:text-[#142B45]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStaff.map((member) => (
              <article
                key={member.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white"
              >
                <StaffPortraitFrame member={member} />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-[#234D3D]">
                      {member.department}
                    </p>
                    <h3 className="font-display mt-1.5 text-xl font-semibold text-[#142B45]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#C6A15B]">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#142B45]/80">
                      {member.bio}
                    </p>
                  </div>

                  <p className="mt-5 border-t border-[#142B45]/10 pt-3 text-xs text-[#142B45]/65">
                    {member.qualifications}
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
