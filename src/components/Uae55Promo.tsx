"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { company } from "@/lib/content";

/** The campaign runs for one week from UAE National Day, Dubai time (UTC+4). After the end it never renders. */
const STARTS = Date.parse("2026-12-02T00:00:00+04:00");
const ENDS = Date.parse("2026-12-09T00:00:00+04:00");
const STORAGE_KEY = "meteorite:uae55:dismissed";

const WA = `https://wa.me/${company.phoneE164.replace("+", "")}?text=${encodeURIComponent("Hi, I'd like to know more about the UAE 55 special offer.")}`;

/** The UAE flag's colours, used sparingly: a red lead-in and a green / white / black stripe. */
const RED = "#e4002b";
const GREEN = "#00843d";

function Medallion({ reduce }: { reduce: boolean | null }) {
  const [n, setN] = useState(reduce ? 55 : 0);
  useEffect(() => {
    if (reduce) return;
    const c = animate(0, 55, { duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [reduce]);
  return (
    <div className="relative flex h-20 w-20 flex-none items-center justify-center sm:h-24 sm:w-24" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <circle cx="50" cy="50" r="47" fill="none" stroke="rgba(219,204,59,0.28)" strokeWidth="1" />
        <motion.circle
          cx="50" cy="50" r="42" fill="none" stroke="#dbcc3b" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round"
          style={{ transformOrigin: "50% 50%" }}
          animate={reduce ? undefined : { rotate: 360 }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        />
        <motion.circle
          cx="50" cy="50" r="47" fill="none" stroke="url(#uae55g)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="295"
          style={{ transformOrigin: "50% 50%", rotate: -90 }}
          initial={{ strokeDashoffset: reduce ? 0 : 295 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 1.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="uae55g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9dd7a" />
            <stop offset="1" stopColor="#dbcc3b" />
          </linearGradient>
        </defs>
      </svg>
      <span className="bg-gradient-to-b from-brand-gold-soft to-brand-gold bg-clip-text text-3xl font-semibold tabular-nums leading-none text-transparent sm:text-4xl">{n}</span>
    </div>
  );
}

export default function Uae55Promo() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);

  // Decide in the browser (the page itself is cached), so the band appears and disappears on its own dates.
  useEffect(() => {
    const now = Date.now();
    let dismissed = false;
    try { dismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1"; } catch { /* storage unavailable: just show it */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time check after hydration
    setActive(now >= STARTS && now < ENDS && !dismissed);
  }, []);

  function dismiss() {
    setActive(false);
    try { window.sessionStorage.setItem(STORAGE_KEY, "1"); } catch { /* ignore */ }
  }

  return (
    <AnimatePresence>
      {active && (
        <motion.aside
          key="uae55"
          role="region"
          aria-label="UAE 55 special offer"
          initial={{ opacity: 0, y: reduce ? 0 : 36 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mb-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
        >
          <div className="force-dark relative overflow-hidden rounded-3xl border border-brand-gold/40 bg-[#070918]/90 text-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md">
            {/* flag stripe + red lead-in */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1.5">
              <span className="w-[22%]" style={{ background: RED }} />
              <span className="flex-1" style={{ background: GREEN }} />
              <span className="flex-1 bg-white" />
              <span className="flex-1 bg-black" />
            </div>
            {/* slow gold light passing over the band, and a soft glow behind the medallion */}
            {!reduce && <div aria-hidden="true" className="uae55-sheen pointer-events-none absolute inset-y-0 -left-1/3 w-1/3" />}
            <div aria-hidden="true" className="pointer-events-none absolute -left-10 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-brand-gold/15 blur-3xl" />
            {!reduce && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {[8, 21, 38, 57, 72, 90].map((left, i) => (
                  <span key={left} className="uae55-spark absolute bottom-0 h-1 w-1 rounded-full bg-brand-gold" style={{ left: `${left}%`, animationDelay: `${i * 0.9}s`, animationDuration: `${5 + (i % 3)}s` }} />
                ))}
              </div>
            )}

            <button type="button" onClick={dismiss} aria-label="Close the UAE 55 offer" className="absolute right-2 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white">
              <X size={16} aria-hidden="true" />
            </button>

            <div className="relative grid items-center gap-5 px-5 pb-5 pt-7 sm:px-7 lg:grid-cols-[auto_1fr_1fr_auto] lg:gap-7">
              <Medallion reduce={reduce} />

              <div lang="en" className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-gold">UAE 55 · Eid Al Etihad</p>
                <h2 className="mt-1 text-lg font-semibold leading-snug sm:text-xl">55 Years of Unity, Vision and Achievement.</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                  <span className="font-semibold text-brand-gold-soft">UAE 55 Special Offer:</span> Pay only 55% of our standard agency fees on all transactions this week!
                </p>
              </div>

              <div lang="ar" dir="rtl" className="min-w-0 border-white/10 lg:border-r lg:pr-7">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-brand-gold">الإمارات 55 · عيد الاتحاد</p>
                <h2 className="mt-1 text-lg font-semibold leading-snug sm:text-xl">55 عاماً من الاتحاد والرؤية والإنجاز.</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                  <span className="font-semibold text-brand-gold-soft">عرض الإمارات 55 الخاص:</span> ادفعوا 55% فقط من عمولة الشركة على جميع المعاملات خلال هذا الأسبوع!
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 lg:flex-col lg:items-stretch">
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-brand-gold px-6 text-sm font-semibold text-brand-navy shadow-[0_8px_24px_-8px_rgba(219,204,59,0.6)] transition-transform hover:scale-[1.03]">
                  Claim the offer · احصل على العرض <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold text-white/70 transition-colors hover:text-white">
                  {open ? "Hide the message · إخفاء" : "Read our message · اقرأ الرسالة"}
                  <ChevronDown size={14} aria-hidden="true" className={`transition-transform ${open ? "rotate-180" : ""}`} />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden"
                >
                  <div className="grid gap-6 border-t border-white/10 px-5 py-5 text-sm leading-relaxed text-white/80 sm:px-7 md:grid-cols-2">
                    <div lang="en" className="space-y-2.5">
                      <p>Today, we celebrate 55 years of the United Arab Emirates, a remarkable journey shaped by visionary leadership, unity and ambition.</p>
                      <p>At Meteorite Real Estate, we are proud to be part of this nation&apos;s journey and its continued growth.</p>
                      <p>Wishing the UAE, its leadership and people continued prosperity and success.</p>
                      <p className="font-semibold text-brand-gold-soft">Happy 55th Eid Al Etihad!</p>
                      <p className="text-xs text-white/50">#UAE55 #EidAlEtihad #MeteoriteRealEstate</p>
                    </div>
                    <div lang="ar" dir="rtl" className="space-y-2.5">
                      <p>نحتفي اليوم بمرور 55 عاماً على قيام دولة الإمارات العربية المتحدة، في مسيرة استثنائية صنعتها الرؤية الطموحة والقيادة الحكيمة وروح الاتحاد.</p>
                      <p>في ميتوريت للعقارات، نفخر بأن نكون جزءاً من مسيرة هذا الوطن ونموّه المستمر.</p>
                      <p>كل عام والإمارات وقيادتها وشعبها بخير وازدهار.</p>
                      <p className="font-semibold text-brand-gold-soft">دام عزّ الاتحاد.</p>
                      <p className="text-xs text-white/50">#عيد_الاتحاد #الإمارات55 #ميتوريت_للعقارات</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
