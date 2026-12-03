import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SCHOOL_INFO } from '../data/schoolData';

export function ContactPage() {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <div>
      <PageHeader
        kicker="Contact Peponi Hills Academy"
        title="We welcome your questions, visits, and conversations."
        description="Reach our school administration office during term hours or send a message below."
        breadcrumbCurrent="Contact"
      />

      <section className="bg-[#F7F6F1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* School Office Details + Map Placeholder */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#142B45]/12 bg-white p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                  School Office
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[#142B45]">
                  Campus &amp; Contact Details
                </h2>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#142B45]">Fictional Kenyan Address</dt>
                      <dd className="mt-0.5 text-[#142B45]/80">{SCHOOL_INFO.address}</dd>
                      <dd className="mt-0.5 text-xs text-[#142B45]/65">{SCHOOL_INFO.postalAddress}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#142B45]">Telephone</dt>
                      <dd className="mt-0.5 text-[#142B45]/80">{SCHOOL_INFO.phonePlaceholder}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#142B45]">Email</dt>
                      <dd className="mt-0.5 text-[#142B45]/80">{SCHOOL_INFO.emailPlaceholder}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-[#142B45]/10 pt-4">
                    <Clock className="mt-0.5 h-5 w-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    <div className="w-full">
                      <dt className="font-semibold text-[#142B45]">School Office Hours</dt>
                      <dd className="mt-2 space-y-1.5">
                        {SCHOOL_INFO.officeHours.map((item) => (
                          <div key={item.day} className="flex justify-between gap-4 text-xs">
                            <span className="text-[#142B45]/75">{item.day}</span>
                            <span className="font-mono font-medium text-[#142B45] tabular-nums">
                              {item.hours}
                            </span>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Google Maps Location Placeholder */}
              <div className="overflow-hidden rounded-2xl border border-[#142B45]/12 bg-[#142B45] p-6 text-white">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#C6A15B]">
                    Campus Map Placeholder
                  </p>
                  <span className="font-mono text-xs text-white/70">1.21° S, 36.82° E</span>
                </div>
                <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#234D3D]/55 px-6 py-10 text-center">
                  <MapPin className="h-8 w-8 text-[#C6A15B]" aria-hidden="true" />
                  <p className="font-display mt-3 text-lg font-semibold text-white">
                    Peponi Hills Academy Campus
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#F7F6F1]/80">
                    Google Maps location placeholder · Situated along Peponi Hills Ridge Road,
                    Kiambu Highlands, Nairobi.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#142B45]/12 bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#234D3D]">
                  Send a Message
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[#142B45] sm:text-3xl">
                  General Enquiries &amp; Parent Support
                </h2>

                {sent ? (
                  <div className="mt-6 space-y-4 rounded-xl border border-[#234D3D]/25 bg-[#F7F6F1] p-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#234D3D] text-white">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#142B45]">
                      Thank you for writing, {senderName}.
                    </h3>
                    <p className="text-sm leading-relaxed text-[#142B45]/80">
                      Your message has been logged in this demonstration preview. In production,
                      our front office responds within one school day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSenderName('');
                        setSenderEmail('');
                        setSubject('');
                        setMessage('');
                        setSent(false);
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#142B45] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#234D3D]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#142B45]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Your name"
                          className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#142B45]"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-[#142B45]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. School Tour, Transport Routes, Academic Question"
                        className="mt-1.5 w-full rounded-xl border border-[#142B45]/20 bg-[#F7F6F1] px-4 py-3 text-sm text-[#142B45] focus:border-[#142B45] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#142B45]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How can our school office assist your family?"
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
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
