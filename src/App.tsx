import './App.css';

import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Building2, CheckCircle2, Clock, Linkedin, Mail, Phone, ShieldCheck, Star, Users } from "lucide-react";
import React from "react";

/**
 * Career Transition / Placement Landing Page
 * - Stack: React + TailwindCSS + Framer Motion + Lucide Icons
 * - Color scheme: dark teal, periwinkle, black, white
 * - Tiers for individuals + Enterprise outplacement
 */

// Palette
const colors = {
  teal: "#0F4C5C", // dark teal
  periwinkle: "#8C9EFF", // periwinkle
  black: "#0B0F13",
  white: "#FFFFFF",
};

const tiers = [
  {
    name: "Tier 1 · Kickstart",
    price: "$149",
    tagline: "30‑minute strategy call + resume revamp",
    features: [
      "30‑minute 1:1 strategy call",
      "ATS‑friendly resume revamp",
      "Action plan + next‑steps checklist",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Tier 2 · Momentum",
    price: "$349",
    tagline: "Everything in Tier 1 + LinkedIn overhaul & online presence",
    features: [
      "All benefits of Kickstart",
      "LinkedIn profile overhaul",
      "Online presence audit + fixes",
      "Additional 30‑minute coaching call",
    ],
    cta: "Build Momentum",
    highlight: false,
  },
  {
    name: "Tier 3 · Network Pro",
    price: "$699",
    tagline: "3× 30‑minute coaching calls + warm network strategies",
    features: [
      "All benefits of Momentum",
      "3× 30‑minute coaching calls",
      "Networking gameplan + outreach scripts",
      "Target companies + referral mapping",
    ],
    cta: "Level Up",
    highlight: true,
  },
  {
    name: "Tier 4 · Until You Land",
    price: "$1299",
    tagline: "Weekly 1:1 support until you sign an offer",
    features: [
      "All benefits of Network Pro",
      "Weekly coaching + accountability",
      "Interview prep + mock sessions",
      "Offer review + negotiation support",
      "Priority same‑day feedback",
    ],
    cta: "Work With Us",
    highlight: false,
  },
];

const faqs = [
  {
    q: "How fast can I expect results?",
    a: "Timelines vary by role and market. Most clients see traction within 2–4 weeks once resumes and LinkedIn are optimized and outreach begins.",
  },
  {
    q: "Do you serve all industries and seniorities?",
    a: "Yes. From new grads to executives across tech, healthcare, finance, operations, design, and more—our playbooks adapt to your background.",
  },
  {
    q: "What if I’m part of a layoff?",
    a: "We partner with employers to offer sponsored outplacement. If your company has a program, your package may be fully covered.",
  },
  {
    q: "Can you help with salary negotiation?",
    a: "Absolutely. We benchmark offers, prep counter‑strategies, and help you negotiate confidently and ethically.",
  },
];

const Stat = ({ value, label }: { value: string; label: string }) => (
  <div className="flex flex-col items-center p-4">
    <div className="text-3xl sm:text-4xl font-extrabold" style={{ color: colors.periwinkle }}>{value}</div>
    <div className="text-sm text-white/80 mt-1">{label}</div>
  </div>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
    style={{ borderColor: colors.periwinkle, color: colors.periwinkle }}>
    {children}
  </span>
);

const Header = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-black/40 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg" style={{ background: `linear-gradient(135deg, ${colors.teal}, ${colors.periwinkle})` }} />
            <span className="text-white font-semibold tracking-tight">A Career Compass</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-white/90">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#enterprise" className="hover:text-white">Enterprise</a>
            <a href="#process" className="hover:text-white">Process</a>
            <a href="#testimonials" className="hover:text-white">Results</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold"
            style={{ backgroundColor: colors.periwinkle, color: colors.black }}
          >
            Book a Call <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: colors.black }}>
      <div className="absolute inset-0 opacity-30" style={{
        background: `radial-gradient(800px 400px at 20% 10%, ${colors.periwinkle}22, transparent), radial-gradient(600px 300px at 80% 20%, ${colors.teal}22, transparent)`,
      }} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
          <Badge>
            <ShieldCheck size={14} /> Outplacement & Career Acceleration
          </Badge>
          <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Land faster. Negotiate better. <span style={{ color: colors.periwinkle }}>Own your next move.</span>
          </h1>
          <p className="mt-6 text-white/80 text-lg">
            We help individuals level up—and partner with employers to support teams through layoffs. With thousands of successful placements, we know exactly what moves the market.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#services" className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold"
              style={{ backgroundColor: colors.periwinkle, color: colors.black }}>
              Explore Services <ArrowRight className="ml-2" size={18} />
            </a>
            <a href="#enterprise" className="inline-flex items-center justify-center rounded-xl px-5 py-3 font-semibold border"
              style={{ borderColor: colors.white, color: colors.white }}>
              For Employers
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Stat value="2,000+" label="Offers accepted" />
            <Stat value="6–12 wks" label="Typical time‑to‑offer" />
            <Stat value="95%" label="Interview rate lift" />
            <Stat value="$15k+" label="Avg. comp increase" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-20" style={{ backgroundColor: colors.black }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Individual Services</h2>
            <p className="mt-2 text-white/70">Choose the level of support that matches your timeline and goals.</p>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-sm text-white/60">Transparent pricing · No long contracts</p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {tiers.map((t) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}
              className={`relative rounded-2xl border p-6 flex flex-col ${t.highlight ? "scale-[1.02]" : ""}`}
              style={{ borderColor: t.highlight ? colors.periwinkle : "#1f2937", background: "linear-gradient(180deg, #0b0f13, #0f141a)" }}>
              {t.highlight && (
                <span className="absolute -top-3 left-6 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: colors.periwinkle, color: colors.black }}>
                  Most Popular
                </span>
              )}
              <div className="text-white font-semibold text-lg">{t.name}</div>
              <div className="mt-2 text-3xl font-extrabold" style={{ color: colors.periwinkle }}>{t.price}</div>
              <div className="mt-1 text-white/70 text-sm">{t.tagline}</div>
              <ul className="mt-6 space-y-3 text-sm text-white/80">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 size={18} style={{ color: colors.teal }} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2 font-semibold"
                style={{ backgroundColor: colors.periwinkle, color: colors.black }}>
                {t.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border p-6" style={{ borderColor: "#1f2937", background: `linear-gradient(180deg, ${colors.black}, #0f141a)` }}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <h3 className="text-white font-semibold text-xl">Want to sanity‑check which tier fits?</h3>
              <p className="text-white/70 mt-1">Share your target role and timeline—we’ll point you to the fastest path.</p>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 font-semibold border"
              style={{ borderColor: colors.periwinkle, color: colors.periwinkle }}>
              Talk to an expert <Phone size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Enterprise = () => {
  return (
    <section id="enterprise" className="py-20" style={{ backgroundColor: colors.black }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <Badge><Building2 size={14} /> Enterprise Outplacement</Badge>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">Compassionate, results‑driven support for workforce transitions</h2>
            <p className="mt-4 text-white/80">
              We partner with HR & People teams to deliver white‑glove, data‑backed outplacement. From day‑one readiness to offer‑signing, we protect your employer brand while helping alumni land quickly and confidently.
            </p>
            <ul className="mt-6 space-y-3 text-white/80 text-sm">
              <li className="flex items-start gap-2"><CheckCircle2 size={18} style={{ color: colors.teal }} /> Dedicated career coach per cohort</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={18} style={{ color: colors.teal }} /> Resume, LinkedIn, and portfolio revamps at scale</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={18} style={{ color: colors.teal }} /> Interview prep, networking playbooks, negotiation support</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={18} style={{ color: colors.teal }} /> Weekly progress reporting & compliance‑friendly ops</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center rounded-xl px-4 py-2 font-semibold"
                style={{ backgroundColor: colors.periwinkle, color: colors.black }}>
                Request a proposal <ArrowRight className="ml-2" size={18} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-xl px-4 py-2 font-semibold border"
                style={{ borderColor: colors.white, color: colors.white }}>
                Book a 15‑min intro
              </a>
            </div>
          </div>
          <div className="rounded-2xl border p-6" style={{ borderColor: "#1f2937", background: `linear-gradient(180deg, #0b0f13, #0f141a)` }}>
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Users className="mt-1" style={{ color: colors.periwinkle }} />
                <div>
                  <div className="text-white font-semibold">Cohort onboarding</div>
                  <div className="text-white/70 text-sm">Seamless enrollment, kickoff sessions, resource hub</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="mt-1" style={{ color: colors.periwinkle }} />
                <div>
                  <div className="text-white font-semibold">Placement‑focused</div>
                  <div className="text-white/70 text-sm">Outcome metrics: interviews, offers, time‑to‑land</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-1" style={{ color: colors.periwinkle }} />
                <div>
                  <div className="text-white font-semibold">Speed to traction</div>
                  <div className="text-white/70 text-sm">Employer‑ready resumes & profiles within 5 business days</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-1" style={{ color: colors.periwinkle }} />
                <div>
                  <div className="text-white font-semibold">Confidential & secure</div>
                  <div className="text-white/70 text-sm">Data privacy, NDA‑ready workflows, SOC‑friendly ops</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Clarity Call", desc: "Understand goals, target roles, and constraints.", icon: Phone },
    { title: "Branding Upgrade", desc: "Resume + LinkedIn revamped to market‑winning standards.", icon: Linkedin },
    { title: "Outbound Engine", desc: "Networking, referrals, and high‑response outreach.", icon: Users },
    { title: "Interview & Offer", desc: "Prep, practice, negotiate. Sign with confidence.", icon: Briefcase },
  ];
  return (
    <section id="process" className="py-20" style={{ backgroundColor: colors.black }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">How it works</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-2xl border p-6" style={{ borderColor: "#1f2937", background: `linear-gradient(180deg, #0b0f13, #0f141a)` }}>
              <s.icon size={24} style={{ color: colors.periwinkle }} />
              <div className="mt-4 text-white font-semibold">{i + 1}. {s.title}</div>
              <div className="text-white/70 text-sm mt-1">{s.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const quotes = [
    {
      text: "I went from zero callbacks to 7 interviews in two weeks. The LinkedIn overhaul was a game‑changer.",
      name: "Aisha K.", role: "Product Marketing Manager",
    },
    {
      text: "They helped me negotiate an extra $18k. I felt prepared at every step.",
      name: "Marco R.", role: "Senior Data Engineer",
    },
    {
      text: "Our layoff cohort had offers in hand within a month. Smooth, empathetic, professional.",
      name: "VP, People Ops",
      role: "Mid‑market SaaS",
    },
  ];
  return (
    <section id="testimonials" className="py-20" style={{ backgroundColor: colors.black }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Client results</h2>
          <div className="hidden sm:flex items-center gap-2 text-white/70 text-sm">
            <Star size={16} style={{ color: colors.periwinkle }} /> 4.9/5 average satisfaction
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {quotes.map((q) => (
            <div key={q.text} className="rounded-2xl border p-6" style={{ borderColor: "#1f2937", background: `linear-gradient(180deg, #0b0f13, #0f141a)` }}>
              <p className="text-white/90">“{q.text}”</p>
              <div className="mt-4 text-sm text-white/70">{q.name} · {q.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-20" style={{ backgroundColor: colors.black }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Let’s get you hired</h2>
            <p className="mt-3 text-white/80">Tell us about your goals. We’ll recommend a plan and book your first call.</p>
            <div className="mt-6 flex flex-col gap-3 text-white/80 text-sm">
              <div className="flex items-center gap-2"><Phone size={18} style={{ color: colors.periwinkle }} /> 30‑min consult</div>
              <div className="flex items-center gap-2"><Linkedin size={18} style={{ color: colors.periwinkle }} /> LinkedIn audit</div>
              <div className="flex items-center gap-2"><Mail size={18} style={{ color: colors.periwinkle }} /> hello@acareercompass.careers</div>
            </div>
          </div>
          <form onSubmit={(e) => e.preventDefault()} className="rounded-2xl border p-6 grid grid-cols-1 gap-4"
            style={{ borderColor: "#1f2937", background: `linear-gradient(180deg, #0b0f13, #0f141a)` }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-white/70">Full name</label>
                <input className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white outline-none focus:ring-2"
                  placeholder="Jordan Rosas" />
              </div>
              <div>
                <label className="block text-sm text-white/70">Email</label>
                <input type="email" className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white outline-none focus:ring-2" placeholder="you@example.com" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-white/70">Target role</label>
                <input className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white outline-none focus:ring-2" placeholder="e.g., Senior SWE, PM, RN" />
              </div>
              <div>
                <label className="block text-sm text-white/70">Timeline</label>
                <select className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white">
                  <option>ASAP (0–4 weeks)</option>
                  <option>1–3 months</option>
                  <option>3+ months</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm text-white/70">Tell us more</label>
              <textarea className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2 text-white outline-none focus:ring-2" rows={4} placeholder="What’s your background? What’s not working?" />
            </div>
            <button className="mt-2 inline-flex items-center justify-center rounded-xl px-4 py-2 font-semibold"
              style={{ backgroundColor: colors.periwinkle, color: colors.black }}>
              Send inquiry
            </button>
            <p className="text-xs text-white/50">By submitting, you agree to our terms and privacy policy.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => (
  <section className="py-20" style={{ backgroundColor: colors.black }}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-bold text-white">FAQs</h2>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {faqs.map((f) => (
          <div key={f.q} className="rounded-2xl border p-6" style={{ borderColor: "#1f2937", background: `linear-gradient(180deg, #0b0f13, #0f141a)` }}>
            <div className="text-white font-semibold">{f.q}</div>
            <div className="text-white/70 mt-2 text-sm">{f.a}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t" style={{ backgroundColor: colors.black, borderColor: "#1f2937" }}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg" style={{ background: `linear-gradient(135deg, ${colors.teal}, ${colors.periwinkle})` }} />
        <span className="text-white/70 text-sm">© {new Date().getFullYear()} A Career Compass · All rights reserved</span>
      </div>
      <div className="flex items-center gap-6 text-sm">
        <a href="#" className="text-white/70 hover:text-white">Privacy</a>
        <a href="#" className="text-white/70 hover:text-white">Terms</a>
        <a href="#" className="text-white/70 hover:text-white">Accessibility</a>
      </div>
    </div>
  </footer>
);

export function LandingPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.black, color: colors.white }}>
      <Header />
      <Hero />
      <Services />
      <Enterprise />
      <Process />
      <Testimonials />
      <Contact />
      <FAQ />
      <Footer />
    </div>
  );
}


function App() {
  return <LandingPage />
}

export default App
