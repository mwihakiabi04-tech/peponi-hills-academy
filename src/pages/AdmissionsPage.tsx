import { FormEvent, useState } from 'react';
import { CheckCircle2, ChevronDown, FileCheck, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ADMISSIONS_FAQS, ADMISSIONS_STEPS } from '../data/schoolData';

const CLASS_PLACEMENTS = [
  { grade: 'Grade 1 (Lower Primary)', age: '6 – 7 years', note: 'Entry into foundational literacy & numeracy' },
  { grade: 'Grade 2 (Lower Primary)', age: '7 – 8 years', note: 'Transfer assessment in English, Kiswahili & Maths' },
  { grade: 'Grade 3 (Lower Primary)', age: '8 – 9 years', note: 'Consolidating Lower Primary CBE milestones' },
  { grade: 'Grade 4 (Upper Primary)', age: '9 – 10 years', note: 'Introduction to Upper Primary science & digital studio' },
  { grade: 'Grade 5 (Upper Primary)', age: '10 – 11 years', note: 'Transfer report & friendly literacy/numeracy check' },
  { grade: 'Grade 6 (Upper Primary)', age: '11 – 12 years', note: 'Final Primary cycle & KPSEA preparation' },
];

const APPLICATION_REQUIREMENTS = [
  'Copy of the child’s Birth Certificate',
  'Two recent passport-size photographs of the applicant',
  'Most recent school progress report (for Grade 2–6 transfers)',
  'NEMIS Assessment Number (where applicable for Kenyan transfers)',
  'Completed parent emergency & medical awareness record upon offer',
];

export function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [parentName, setParentName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [childName, setChildName] = useState('');
  const [desiredClass, setDesiredClass] = useState('Grade 1');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!parentName.trim() || !email.trim() || !phone.trim() || !childName.trim()) {
      setError('Please complete all required parent, contact, and child fields.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setParentName('');
    setEmail('');
    setPhone('');
    setChildName('');
    setDesiredClass('Grade 1');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  return (
    <div>
      <PageHeader
        kicker="Admissions · Welcoming New Families"
        title="Begin your child’s journey at Peponi Hills Academy."
        description="We welcome applications across Grades 1 through 6 and invite prospective families to tour our campus and meet our teaching team."
        breadcrumbCurrent="Admissions"
      />

      {/* Welcome & Steps */}
      <section className="border-b border-[#142B45]/10 bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
              Admissions Procedure
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#142B45]">
              A warm, transparent four-step welcome for every family.
            </h2>
            <p className="text-base leading-relaxed text-[#142B45]/80">
              We aim to make joining Peponi Hills Academy calm and personal for both parents and
              children. Please note that fee schedules and official term placement letters are
              shared directly by our Admissions Office during campus visits.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ADMISSIONS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#142B45]/12 bg-white p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#C6A15B] tabular-nums">
                  STEP {item.step}
                </p>
                <h3 className="font-display mt-2.5 text-lg font-semibold text-[#142B45]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#142B45]/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements & Placement Guide */}
      <section className="border-b border-[#142B45]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1] p-7 lg:col-span-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-[#234D3D]">
                <FileCheck className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <span>Application Requirements</span>
              </div>
              <h3 className="font-display mt-3 text-2xl font-semibold text-[#142B45]">
                Documents to prepare for enrollment.
              </h3>
              <ul className="mt-5 space-y-3">
                {APPLICATION_REQUIREMENTS.map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-sm text-[#142B45]/85">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#234D3D] shrink-0" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Class Placement Guide
              </p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[#142B45]">
                Grade levels &amp; age guidelines (CBE Primary)
              </h3>
              <div className="mt-5 divide-y divide-[#142B45]/10 rounded-2xl border border-[#142B45]/12 bg-[#F7F6F1]">
                {CLASS_PLACEMENTS.map((row) => (
                  <div
                    key={row.grade}
                    className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <p className="text-sm font-semibold text-[#142B45] sm:col-span-4">
                      {row.grade}
                    </p>
                    <p className="font-mono text-xs text-[#234D3D] tabular-nums sm:col-span-3">
                      {row.age}
                    </p>
                    <p className="text-xs text-[#142B45]/75 sm:col-span-5">
                      {row.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form + FAQ */}
      <section className="bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#142B45]/12 bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                  Admissions Enquiry Form
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[#142B45] sm:text-3xl">
                  Request a campus tour or placement information.
                </h2>

                {submitted ? (
                  <div className="mt-6 space-y-4 rounded-xl border border-[#234D3D]/25 bg-[#F7F6F1] p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#234D3D] text-white">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#142B45]">
                      Admissions Enquiry Recorded
                    </h3>
                    <p className="text-sm leading-relaxed text-[#142B45]/85">
                      Thank you, <span className="font-semibold">{parentName}</span>. Your enquiry
                      regarding <span className="font-semibold">{childName}</span> ({desiredClass})
                      has been recorded for preview purposes. Please note that this demonstration
                      website does not transmit or officially process applications.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#142B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D]"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="adm-parent"
                          className="block text-xs font-semibold text-[#142B45]"
                        >
                          Parent / Guardian Name *
                        </label>
                        <input
                          id="adm-parent"
                          type="text"
                          value={parentName}
                          onChange={(e) => setParentName(e.target.value)}
                          placeholder="e.g. Mary Wambui"
                          className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="adm-email"
                          className="block text-xs font-semibold text-[#142B45]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="adm-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="parent@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="adm-phone"
                          className="block text-xs font-semibold text-[#142B45]"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="adm-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+254 700 000 000"
                          className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="adm-child"
                          className="block text-xs font-semibold text-[#142B45]"
                        >
                          Child&apos;s Full Name *
                        </label>
                        <input
                          id="adm-child"
                          type="text"
                          value={childName}
                          onChange={(e) => setChildName(e.target.value)}
                          placeholder="e.g. Liam Kamau"
                          className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="adm-class"
                        className="block text-xs font-semibold text-[#142B45]"
                      >
                        Desired Class *
                      </label>
                      <select
                        id="adm-class"
                        value={desiredClass}
                        onChange={(e) => setDesiredClass(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                      >
                        <option value="Grade 1">Grade 1 (Lower Primary)</option>
                        <option value="Grade 2">Grade 2 (Lower Primary)</option>
                        <option value="Grade 3">Grade 3 (Lower Primary)</option>
                        <option value="Grade 4">Grade 4 (Upper Primary)</option>
                        <option value="Grade 5">Grade 5 (Upper Primary)</option>
                        <option value="Grade 6">Grade 6 (Upper Primary)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="adm-message"
                        className="block text-xs font-semibold text-[#142B45]"
                      >
                        Message or Questions
                      </label>
                      <textarea
                        id="adm-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share preferred tour dates or any questions about your child’s transition..."
                        className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-semibold text-red-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#142B45] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D]"
                    >
                      <span>Submit Admissions Enquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* FAQs Accordion */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                Frequently Asked Questions
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold text-[#142B45]">
                Helpful answers for prospective parents.
              </h2>

              <div className="mt-6 space-y-3">
                {ADMISSIONS_FAQS.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={faq.question}
                      className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#142B45] transition-colors hover:bg-[#F7F6F1]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#C6A15B] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-[#142B45]/10 px-5 py-4 text-sm leading-relaxed text-[#142B45]/80">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
