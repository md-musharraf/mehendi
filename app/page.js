'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion
} from 'framer-motion';
import {
  Flower2, GraduationCap, Calendar, ArrowUpRight, CheckCircle2, BadgeCheck,
  Users, Award, Star, ChevronDown, Menu, X, MessageCircle
} from 'lucide-react';

const EASE = [0.2, 0, 0, 1];
const VIEWPORT = { once: true, amount: 0.14 };

const riseIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.48, ease: EASE } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } }
};

function Reveal({ children, className = '', variants = riseIn }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

const DEFAULT_SHOWCASE = [
  {
    id: 's1',
    category: 'bridal',
    label: 'Rajasthani Bridal',
    title: 'Jaipur Jharokha Dulhan',
    meta: '6 hrs • Deep Mahogany Stain',
    image: '/stitch/stitch-4.jpg',
    pkg: 'Royal Dulhan Full Bridal'
  },
  {
    id: 's2',
    category: 'arabic',
    label: 'Indo-Arabic',
    title: 'Zardozi Floral Vine',
    meta: '2.5 hrs • Sangeet & Engagement',
    image: '/stitch/stitch-2.jpg',
    pkg: 'Indo-Arabic Sangeet'
  },
  {
    id: 's3',
    category: 'mandala',
    label: 'Mandala',
    title: 'Kamal Lotus Mandala',
    meta: '1.5 hrs • Minimalist Festive',
    image: '/stitch/stitch-5.jpg',
    pkg: 'Indo-Arabic Sangeet'
  },
  {
    id: 's4',
    category: 'portrait',
    label: 'Portrait',
    title: 'Custom Baraat Portrait',
    meta: '7.5 hrs • Bespoke Storytelling',
    image: '/stitch/stitch-1.jpg',
    pkg: 'Custom Portrait Bridal'
  }
];

const SHOWCASE_FILTERS = [
  { id: 'all', label: 'All Designs' },
  { id: 'bridal', label: 'Rajasthani Bridal' },
  { id: 'arabic', label: 'Indo-Arabic' },
  { id: 'mandala', label: 'Mandala' },
  { id: 'portrait', label: 'Portrait' }
];

const BRIDAL_PACKAGES = [
  {
    id: 'Indo-Arabic Sangeet',
    eyebrow: 'Engagement & Minimalist',
    title: 'Indo-Arabic Sangeet',
    price: 8500,
    sub: '3 hrs • Floral & negative space',
    desc: 'Mid-forearm floral vines, negative-space lotus mandalas, and delicate finger detailing.',
    features: ['3 hours application time', '1 Senior Artist', 'Organic aftercare mist included'],
    cta: 'Select Package',
    featured: false
  },
  {
    id: 'Royal Dulhan Full Bridal',
    eyebrow: 'Most Popular • Full Bridal',
    title: 'Royal Dulhan Bridal',
    price: 18500,
    sub: '6 hrs • Both arms & feet',
    desc: 'Full elbow-length Rajasthani bridal arms + ankle-length feet with hidden initials.',
    features: ['6 hours application time', '2 Senior Bridal Artists', 'Pre-bridal consultation & kit'],
    cta: 'Book Royal Dulhan',
    featured: true
  },
  {
    id: 'Custom Portrait Bridal',
    eyebrow: 'Bespoke Storytelling',
    title: 'Custom Portrait Bridal',
    price: 24000,
    sub: '7.5 hrs • Bespoke wedding motifs',
    desc: 'Lead artist Noor Fatima crafts custom couple portraits, baraat scenes, and heritage motifs.',
    features: ['7.5 hours application time', 'Lead Artist + 1 Senior Artist', 'Custom motif sketch preview'],
    cta: 'Select Package',
    featured: false
  }
];

const COURSE_TRACKS = [
  {
    id: '4-Week Bridal Intensive',
    eyebrow: 'Flagship • 4 Weeks (24 Sessions)',
    title: 'Bridal Intensive Certification',
    desc: 'Complete foundation from cone rolling and organic paste chemistry to full Rajasthani bridal arms, portraits, and live model trials.',
    checks: ['Full organic starter kit included', 'Portfolio photoshoot on final day'],
    price: 14500,
    sub: '14–28 Feb • Jaipur Courtyard',
    primary: true
  },
  {
    id: 'Weekend Mandala Lab',
    eyebrow: 'Weekend Lab • 2 Days (10 Hrs)',
    title: 'Mandala & Indo-Arabic Lab',
    desc: 'Focused weekend studio workshop for beginners and hobbyists mastering symmetrical mandalas, floral vines, and clean negative space.',
    checks: ['12 fresh hand-rolled cones', 'Laminated grid practice sheets'],
    price: 4800,
    sub: '08–09 Mar • South Delhi',
    primary: false
  },
  {
    id: 'Sangeet Speed & Business Pro',
    eyebrow: 'Advanced • 10 Days',
    title: 'Sangeet Speed & Business Pro',
    desc: 'Built for working artists: 15-minute sangeet guest drills, bridal consultation pricing, stain aftercare kits, and team coordination.',
    checks: ['Live timed speed assessments', 'Studio booking & contract templates'],
    price: 9200,
    sub: '20–30 Mar • Jaipur Courtyard',
    primary: false
  }
];

const SYLLABUS_WEEKS = [
  {
    id: 'w1',
    tab: 'Week 1 • Paste & Lines',
    title: 'Week 1: Organic Paste Chemistry & Cone Control',
    desc: 'Learn triple-sifted Sojat henna mixing with eucalyptus and clove oils, cellophane cone rolling, pressure control, and 18 foundational border strokes.'
  },
  {
    id: 'w2',
    tab: 'Week 2 • Mandalas',
    title: 'Week 2: Mandalas, Jaal Grids & Indo-Arabic Flow',
    desc: 'Master concentric lotus mandalas, fine jaal fillings, bold-to-thin shading contrast, and asymmetric Indo-Arabic floral trails.'
  },
  {
    id: 'w3',
    tab: 'Week 3 • Bridal Anatomy',
    title: 'Week 3: Rajasthani Bridal Layout & Portrait Motifs',
    desc: 'Map full-arm bridal symmetry, jharokha arches, peacock proportions, and miniature dulha-dulhan portraits without overcrowding the palm.'
  },
  {
    id: 'w4',
    tab: 'Week 4 • Live Trials',
    title: 'Week 4: Timed Live Bridal Practice & Portfolio',
    desc: 'Apply a complete bridal set on a live model under studio mentorship, photograph your stain results, and receive your printed studio certificate.'
  }
];

const AFTERCARE_STEPS = [
  {
    step: 'STEP 1 • 6–8 HRS',
    title: 'Keep Paste On',
    desc: 'Let the paste dry naturally for at least 6 hours. Avoid washing with water or soap.'
  },
  {
    step: 'STEP 2 • SEAL',
    title: 'Lemon & Sugar Dab',
    desc: 'Lightly dab our studio lemon-sugar mist once dry so intricate flakes stay bonded longer.'
  },
  {
    step: 'STEP 3 • WARMTH',
    title: 'Clove Smoke & Oil',
    desc: 'Warm palms gently over 3–4 cloves on a pan, then apply mustard oil before scraping off.'
  },
  {
    step: 'STEP 4 • 48 HRS',
    title: 'Avoid Water 12 Hrs',
    desc: 'Keep hands away from water for 12 hours post-removal as the orange hue deepens to mahogany.'
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'r1',
    text: "Noor's team did my full Rajasthani bridal mehendi in Jaipur. The stain turned deep burgundy by my pheras and stayed crisp for two weeks.",
    name: 'Ananya Sharma',
    meta: 'Royal Dulhan Bridal • Jaipur'
  },
  {
    id: 'r2',
    text: 'The 4-week offline class changed my confidence completely. Learning how to mix organic Sojat paste and roll thin cones was worth every rupee.',
    name: 'Priya Deshmukh',
    meta: '4-Week Bridal Intensive • South Delhi'
  },
  {
    id: 'r3',
    text: 'Booked a 3-artist team for 45 sangeet guests. Every guest got a neat Indo-Arabic vine in under 15 minutes with zero smudge.',
    name: 'Meera & Kabir',
    meta: 'Sangeet Guest Team • Udaipur'
  }
];

const FAQS = [
  {
    q: 'How many days before the wedding should I book my bridal mehendi?',
    a: 'We recommend applying bridal mehendi 48 hours (2 days) before your wedding ceremony so the organic stain reaches its deepest mahogany tone.'
  },
  {
    q: 'Do I need prior drawing experience for the offline classes?',
    a: 'No prior experience is required for the 4-Week Bridal Intensive or Weekend Mandala Lab — we start from basic cone pressure and border drills.'
  },
  {
    q: 'Do your artists travel outside Jaipur and South Delhi?',
    a: 'Yes, we travel across Rajasthan, Delhi NCR, and destination weddings in India with travel and stay covered by the host family.'
  }
];

const NAV_ITEMS = [
  { id: 'showcase', label: 'Work Showcase' },
  { id: 'classes', label: 'Offline Classes' },
  { id: 'booking', label: 'Booking' },
  { id: 'reviews', label: 'Reviews' }
];

const BOOKING_PACKAGES = [
  { id: 'Royal Dulhan Full Bridal', label: 'Royal Dulhan Bridal', price: 18500, sub: '6 hrs • Full arms & feet', priceText: '₹18,500' },
  { id: 'Indo-Arabic Sangeet', label: 'Indo-Arabic Sangeet', price: 8500, sub: '3 hrs • Floral & negative space', priceText: '₹8,500' },
  { id: 'Custom Portrait Bridal', label: 'Custom Portrait Bridal', price: 24000, sub: '7.5 hrs • Bespoke motifs', priceText: '₹24,000' },
  { id: 'Sangeet Guest Team', label: 'Sangeet Guest Team', price: 3200, sub: '2 artists • Quick guest motifs', priceText: '₹3,200/hr' }
];

const BOOKING_BATCHES = [
  { id: '4-Week Bridal Intensive', label: '4-Week Bridal Intensive', price: 14500, sub: '14–28 Feb • Jaipur Courtyard', priceText: '₹14,500' },
  { id: 'Weekend Mandala Lab', label: 'Weekend Mandala Lab', price: 4800, sub: '08–09 Mar • South Delhi', priceText: '₹4,800' }
];

export default function HomePage() {
  const reduce = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 280, damping: 38, restDelta: 0.001 });
  const heroArchY = useTransform(scrollY, [0, 700], [0, 28]);

  const [activeNav, setActiveNav] = useState('showcase');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [activeWeek, setActiveWeek] = useState('w1');
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);

  const [bookingMode, setBookingMode] = useState('bridal');
  const [selectedPkg, setSelectedPkg] = useState('Royal Dulhan Full Bridal');
  const [selectedBatch, setSelectedBatch] = useState('4-Week Bridal Intensive');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: 'Jaipur Courtyard Studio',
    date: '2027-02-14',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waNumber, setWaNumber] = useState('919829041205');

  const [showcaseItems, setShowcaseItems] = useState(DEFAULT_SHOWCASE);
  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [setRes, tstRes] = await Promise.all([
          fetch('/api/settings').then((r) => (r.ok ? r.json() : null)).catch(() => null),
          fetch('/api/testimonials').then((r) => (r.ok ? r.json() : null)).catch(() => null)
        ]);
        if (setRes?.whatsapp) {
          const digits = String(setRes.whatsapp).replace(/[^0-9]/g, '');
          if (digits.length >= 10) setWaNumber(digits);
        }
        if (Array.isArray(tstRes) && tstRes.length >= 3) {
          setReviews(
            tstRes.slice(0, 3).map((t, i) => ({
              id: t._id || t.id || `tr-${i}`,
              text: t.text,
              name: t.name,
              meta: t.role || `Verified Client • ${t.date || '2026'}`
            }))
          );
        }
      } catch {
        // Fallback Stitch data stays active seamlessly
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const ids = ['showcase', 'classes', 'booking', 'reviews'];
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (vis[0]) setActiveNav(vis[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const jumpToBooking = useCallback((mode, selectionId) => {
    setBookingMode(mode);
    if (mode === 'bridal' && selectionId) setSelectedPkg(selectionId);
    if (mode === 'class' && selectionId) setSelectedBatch(selectionId);
    setSubmitted(false);
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const filteredShowcase = filter === 'all'
    ? showcaseItems
    : showcaseItems.filter((item) => item.category === filter);

  const activeWeekObj = SYLLABUS_WEEKS.find((w) => w.id === activeWeek) || SYLLABUS_WEEKS[0];

  const activeSummary = bookingMode === 'bridal'
    ? BOOKING_PACKAGES.find((p) => p.id === selectedPkg) || BOOKING_PACKAGES[0]
    : BOOKING_BATCHES.find((b) => b.id === selectedBatch) || BOOKING_BATCHES[0];

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: '',
          classPreference: `${bookingMode === 'bridal' ? 'Booking' : 'Class'}: ${activeSummary.label} (${form.city}, ${form.date})`,
          message: form.notes
        })
      }).catch(() => {});
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappConfirmUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `Namaste Henna & Noor! I'd like to confirm my ${bookingMode === 'bridal' ? 'bridal booking' : 'offline class seat'}:\n` +
    `Name: ${form.name || '-'}\nPackage/Batch: ${activeSummary.label} (${activeSummary.priceText})\nStudio/Venue: ${form.city}\nDate: ${form.date}\nNotes: ${form.notes || '-'}`
  )}`;

  return (
    <div>
      {/* Scroll progress hairline */}
      <motion.div
        className="hn-progress"
        style={{ scaleX: reduce ? 1 : progressX }}
        aria-hidden="true"
      />

      {/* ===================== HEADER ===================== */}
      <header className="hn-header">
        <div className="hn-container hn-header-inner">
          <a href="#top" className="hn-brand">
            <Flower2 className="hn-brand-icon" aria-hidden="true" />
            <span>Henna &amp; Noor</span>
          </a>

          <nav className="hn-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`hn-nav-link ${activeNav === item.id ? 'active' : ''}`}
              >
                {item.label}
                {activeNav === item.id && !reduce && (
                  <motion.span
                    layoutId="hn-nav-underline"
                    className="hn-nav-underline"
                    transition={{ duration: 0.24, ease: EASE }}
                  />
                )}
              </a>
            ))}
            <Link href="/admin" className="hn-nav-link">Admin</Link>
          </nav>

          <div className="hn-header-actions">
            <button
              type="button"
              className="hn-btn hn-btn-secondary hn-desktop-only"
              onClick={() => jumpToBooking('class', '4-Week Bridal Intensive')}
            >
              <GraduationCap aria-hidden="true" />
              <span>Class Form</span>
            </button>
            <button
              type="button"
              className="hn-btn hn-btn-primary hn-desktop-only"
              onClick={() => jumpToBooking('bridal', 'Royal Dulhan Full Bridal')}
            >
              <Calendar aria-hidden="true" />
              <span>Book Bridal Date</span>
            </button>
            <button
              type="button"
              className="hn-mobile-toggle"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              className="hn-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              className="hn-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: EASE }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="hn-brand" style={{ fontSize: '1.35rem' }}>
                    <Flower2 className="hn-brand-icon" /> Henna &amp; Noor
                  </span>
                  <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                    <X size={20} />
                  </button>
                </div>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setDrawerOpen(false)}
                      style={{
                        fontFamily: 'var(--font-headline)',
                        fontSize: '1.45rem',
                        color: 'var(--on-surface)',
                        borderBottom: '1px solid var(--hairline)',
                        paddingBottom: 8
                      }}
                    >
                      {item.label}
                    </a>
                  ))}
                  <Link
                    href="/admin"
                    onClick={() => setDrawerOpen(false)}
                    style={{
                      fontFamily: 'var(--font-headline)',
                      fontSize: '1.45rem',
                      color: 'var(--primary)'
                    }}
                  >
                    Admin Dashboard
                  </Link>
                </nav>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button
                  type="button"
                  className="hn-btn hn-btn-secondary hn-btn-full"
                  onClick={() => { setDrawerOpen(false); jumpToBooking('class', '4-Week Bridal Intensive'); }}
                >
                  <GraduationCap /> Class Form
                </button>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-btn-full"
                  onClick={() => { setDrawerOpen(false); jumpToBooking('bridal', 'Royal Dulhan Full Bridal'); }}
                >
                  <Calendar /> Book Bridal Date
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main id="top">
        {/* ===================== 1. ASYMMETRIC MAGAZINE HERO (3 : 5 : 4) ===================== */}
        <section className="hn-hero-section">
          <div className="hn-container">
            <div className="hn-hero-grid">
              {/* Left Index Rail */}
              <motion.aside
                className="hn-rail"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span className="hn-eyebrow">Jaipur &amp; Delhi Studio</span>
                  <p className="hn-body-md">
                    Hand-ground Sojat henna leaves, essential oils, and intimate offline mentorship.
                  </p>
                </div>

                <div className="hn-rail-stats">
                  <div className="hn-rail-row">
                    <span className="hn-rail-label">Brides Styled</span>
                    <span className="hn-rail-val">240+</span>
                  </div>
                  <div className="hn-rail-row">
                    <span className="hn-rail-label">Next Batch</span>
                    <span className="hn-rail-val">14 Feb</span>
                  </div>
                  <div className="hn-rail-row">
                    <span className="hn-rail-label">Stain Guarantee</span>
                    <span className="hn-rail-val">100% Organic</span>
                  </div>
                </div>

                <div>
                  <span className="hn-chip-static">
                    <BadgeCheck aria-hidden="true" /> Chemical-Free Paste
                  </span>
                </div>
              </motion.aside>

              {/* Center Architectural Arch Hero */}
              <motion.div
                className="hn-hero-center"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.58, ease: EASE, delay: 0.08 }}
              >
                <motion.div
                  className="hn-arch-frame"
                  style={reduce ? {} : { y: heroArchY }}
                >
                  <img
                    src="/stitch/stitch-5.jpg"
                    alt="Indian bride hands adorned with intricate Rajasthani bridal mehendi stain"
                  />
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h1 className="hn-display-lg">
                    Artisanal Bridal Mehendi &amp; Studio Craft
                  </h1>
                  <p className="hn-body-lg">
                    Bespoke Rajasthani bridal storytelling and hands-on offline certification classes in Jaipur and South Delhi.
                  </p>
                  <div className="hn-hero-cta">
                    <a href="#showcase" className="hn-btn hn-btn-primary">
                      Explore Work Showcase
                    </a>
                    <a href="#classes" className="hn-btn hn-btn-secondary">
                      View Offline Classes
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Right Stacked Feature Cards */}
              <motion.div
                className="hn-hero-right"
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: 0.16 }}
              >
                <article className="hn-feature-card">
                  <div className="hn-card-media">
                    <img
                      src="/stitch/stitch-3.jpg"
                      alt="Sunlit Jaipur mehendi studio table with organic henna cones and practice sheets"
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span className="hn-eyebrow">Offline Studio Academy</span>
                    <h2 className="hn-headline-md">4-Week Bridal Intensive</h2>
                    <p className="hn-body-md">
                      Small-group offline training covering cone rolling, Rajasthani motifs, organic paste mixing, and live bridal practice.
                    </p>
                  </div>
                  <div className="hn-list-rows">
                    <div className="hn-list-row">
                      <strong>Jaipur Courtyard Batch</strong>
                      <span>14–28 Feb • 4 seats left</span>
                    </div>
                    <div className="hn-list-row">
                      <strong>Weekend Mandala Lab</strong>
                      <span>08–09 Mar • 6 seats left</span>
                    </div>
                  </div>
                  <div className="hn-card-foot">
                    <span className="hn-mono" style={{ fontWeight: 500, color: 'var(--on-surface)' }}>₹14,500</span>
                    <button
                      type="button"
                      className="hn-btn hn-btn-primary hn-btn-sm"
                      onClick={() => jumpToBooking('class', '4-Week Bridal Intensive')}
                    >
                      Reserve Seat
                    </button>
                  </div>
                </article>

                <a
                  href="#packages"
                  className="hn-feature-card hn-feature-card-white"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="hn-eyebrow">Bridal &amp; Sangeet Bookings</span>
                    <ArrowUpRight size={18} style={{ color: 'var(--primary)' }} />
                  </div>
                  <h3 className="hn-headline-md">2027 Wedding Calendar Open</h3>
                  <div className="hn-list-rows">
                    <div className="hn-list-row">
                      <strong>Royal Dulhan Full Bridal</strong>
                      <span>₹18,500</span>
                    </div>
                    <div className="hn-list-row">
                      <strong>Sangeet Guest Team (Per Hr)</strong>
                      <span>₹3,200</span>
                    </div>
                  </div>
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===================== 2. WORK SHOWCASE ===================== */}
        <section id="showcase" className="hn-band hn-band-tint">
          <div className="hn-container">
            <Reveal className="hn-section-head hn-section-head-row">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="hn-eyebrow">Curated Portfolio</span>
                <h2 className="hn-display-md">Work Showcase</h2>
              </div>

              <div className="hn-chips-wrap" role="group" aria-label="Filter mehendi designs">
                {SHOWCASE_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    className={`hn-chip ${filter === f.id ? 'active' : ''}`}
                    aria-pressed={filter === f.id}
                    onClick={() => setFilter(f.id)}
                  >
                    {filter === f.id && !reduce && (
                      <motion.span
                        layoutId="hn-showcase-pill"
                        className="hn-chip-bg"
                        transition={{ duration: 0.24, ease: EASE }}
                      />
                    )}
                    <span className="hn-chip-label">{f.label}</span>
                  </button>
                ))}
              </div>
            </Reveal>

            <motion.div className="hn-showcase-grid" layout>
              <AnimatePresence mode="popLayout">
                {filteredShowcase.map((item) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.26, ease: EASE }}
                    className="hn-showcase-card"
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <button
                        type="button"
                        className="hn-arch-frame hn-showcase-img-wrap"
                        onClick={() => setLightboxItem(item)}
                        aria-label={`View ${item.title}`}
                      >
                        <img src={item.image} alt={item.title} />
                      </button>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <span className="hn-eyebrow">{item.label}</span>
                        <h3 className="hn-headline-md">{item.title}</h3>
                        <p className="hn-body-md">{item.meta}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="hn-btn hn-btn-soft hn-btn-full"
                      onClick={() => jumpToBooking('bridal', item.pkg)}
                    >
                      Book Similar Style
                    </button>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ===================== 3. PACKAGES & PRICING ===================== */}
        <section id="packages" className="hn-band">
          <div className="hn-container">
            <Reveal className="hn-section-head">
              <div style={{ maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="hn-eyebrow">Transparent Studio Rates • 2027</span>
                <h2 className="hn-display-lg">Bridal &amp; Sangeet Packages</h2>
                <p className="hn-body-lg">
                  Every package uses freshly mixed organic Sojat henna with pure essential oils and includes our stain aftercare kit.
                </p>
              </div>
            </Reveal>

            <motion.div
              className="hn-packages-grid"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {BRIDAL_PACKAGES.map((pkg) => (
                <motion.article
                  key={pkg.id}
                  variants={riseIn}
                  className={`hn-pkg-card ${pkg.featured ? 'featured' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <span className="hn-eyebrow">{pkg.eyebrow}</span>
                    <h3 className="hn-headline-md">{pkg.title}</h3>
                    <span className="hn-pkg-price">₹{pkg.price.toLocaleString('en-IN')}</span>
                    <p className="hn-body-md">{pkg.desc}</p>
                    <ul className="hn-pkg-features">
                      {pkg.features.map((feat) => (
                        <li key={feat}>• {feat}</li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    className={`hn-btn hn-btn-full ${pkg.featured ? 'hn-btn-primary' : 'hn-btn-soft'}`}
                    onClick={() => jumpToBooking('bridal', pkg.id)}
                  >
                    {pkg.cta}
                  </button>
                </motion.article>
              ))}
            </motion.div>

            <Reveal className="hn-guest-strip">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="hn-eyebrow">Group Events &amp; Mehndi Night</span>
                <h3 className="hn-headline-md">Sangeet Guest Mehendi Team</h3>
                <p className="hn-body-md">
                  2–6 studio artists for family &amp; wedding guests • 12–15 mins per guest hand • Minimum 3-hour booking.
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <span className="hn-mono" style={{ fontSize: '1.2rem', fontWeight: 500 }}>₹3,200 / hr</span>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary"
                  onClick={() => jumpToBooking('bridal', 'Sangeet Guest Team')}
                >
                  Book Guest Team
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== 4. OFFLINE CLASSES & ACADEMY ===================== */}
        <section id="classes" className="hn-band hn-band-tint">
          <div className="hn-container">
            <div className="hn-academy-hero">
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <span className="hn-eyebrow">Offline Studio Academy • Jaipur &amp; South Delhi</span>
                  <h2 className="hn-display-lg">Hands-On Mehendi Certification</h2>
                  <p className="hn-body-lg">
                    Learn fine-line cone control, organic Sojat paste preparation, and Rajasthani bridal storytelling in small 8-student courtyard batches.
                  </p>
                  <div className="hn-chips-wrap">
                    <span className="hn-chip-static"><Users /> Max 8 Students / Batch</span>
                    <span className="hn-chip-static"><Award /> Printed Studio Certificate</span>
                  </div>
                  <div className="hn-hero-cta">
                    <a href="#batches" className="hn-btn hn-btn-primary">View Upcoming Batches</a>
                    <a href="#syllabus" className="hn-btn hn-btn-secondary">Read Course Syllabus</a>
                  </div>
                </div>
              </Reveal>

              <Reveal className="hn-academy-media">
                <div className="hn-arch-frame">
                  <img src="/stitch/stitch-1.jpg" alt="Lead mehendi artist demonstrating cone control to students" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="hn-card-media">
                    <img src="/stitch/stitch-3.jpg" alt="Sunlit Jaipur studio practice table" />
                  </div>
                  <div className="hn-mentor-card">
                    <span className="hn-eyebrow">Lead Mentor</span>
                    <span className="hn-headline-md">Noor Fatima</span>
                    <span className="hn-body-md">9+ yrs bridal &amp; editorial henna</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* 3 Offline Course Tracks */}
            <div style={{ marginBottom: 20 }}>
              <span className="hn-eyebrow">Offline Programs</span>
              <h3 className="hn-display-md">Choose Your Studio Track</h3>
            </div>

            <motion.div
              className="hn-tracks-grid"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {COURSE_TRACKS.map((track) => (
                <motion.article
                  key={track.id}
                  variants={riseIn}
                  className="hn-pkg-card"
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <span className="hn-eyebrow">{track.eyebrow}</span>
                    <h4 className="hn-headline-md">{track.title}</h4>
                    <p className="hn-body-md">{track.desc}</p>
                    <div style={{ borderTop: '1px solid var(--hairline)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {track.checks.map((c) => (
                        <div key={c} className="hn-track-check">
                          <CheckCircle2 /> <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="hn-card-foot">
                    <span className="hn-mono" style={{ fontWeight: 500 }}>₹{track.price.toLocaleString('en-IN')}</span>
                    <button
                      type="button"
                      className={`hn-btn hn-btn-sm ${track.primary ? 'hn-btn-primary' : 'hn-btn-soft'}`}
                      onClick={() => jumpToBooking('class', track.id === 'Sangeet Speed & Business Pro' ? '4-Week Bridal Intensive' : track.id)}
                    >
                      Reserve Seat
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Syllabus + Starter Kit Split */}
            <div id="syllabus" className="hn-syllabus-split">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div>
                  <span className="hn-eyebrow">4-Week Curriculum</span>
                  <h3 className="hn-display-md">Week-by-Week Syllabus</h3>
                </div>

                <div className="hn-chips-wrap" role="tablist" aria-label="Syllabus weeks">
                  {SYLLABUS_WEEKS.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      role="tab"
                      aria-selected={activeWeek === w.id}
                      className={`hn-chip ${activeWeek === w.id ? 'active' : ''}`}
                      onClick={() => setActiveWeek(w.id)}
                    >
                      {activeWeek === w.id && !reduce && (
                        <motion.span
                          layoutId="hn-week-pill"
                          className="hn-chip-bg"
                          transition={{ duration: 0.24, ease: EASE }}
                        />
                      )}
                      <span className="hn-chip-label">{w.tab}</span>
                    </button>
                  ))}
                </div>

                <div className="hn-paper-box">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeWeekObj.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE }}
                      style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                    >
                      <h4 className="hn-headline-md">{activeWeekObj.title}</h4>
                      <p className="hn-body-md">{activeWeekObj.desc}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div id="batches" style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 8 }}>
                  <h4 className="hn-headline-md">Upcoming Offline Batches</h4>
                  <div className="hn-batches-box">
                    <div className="hn-batch-row">
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--on-surface)' }}>Jaipur Courtyard • C-Scheme</div>
                        <div className="hn-mono" style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>
                          14–28 Feb • 10:30 AM – 1:30 PM
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--primary)' }}>4 seats left</span>
                        <button
                          type="button"
                          className="hn-btn hn-btn-primary hn-btn-sm"
                          onClick={() => jumpToBooking('class', '4-Week Bridal Intensive')}
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                    <div className="hn-batch-row">
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--on-surface)' }}>South Delhi • Hauz Khas Studio</div>
                        <div className="hn-mono" style={{ fontSize: '0.78rem', color: 'var(--on-surface-variant)' }}>
                          08–09 Mar • 11:00 AM – 4:00 PM
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--primary)' }}>6 seats left</span>
                        <button
                          type="button"
                          className="hn-btn hn-btn-primary hn-btn-sm"
                          onClick={() => jumpToBooking('class', 'Weekend Mandala Lab')}
                        >
                          Reserve
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Starter Kit Aside */}
              <aside className="hn-feature-card">
                <div className="hn-card-media">
                  <img src="/stitch/stitch-3.jpg" alt="Organic mehendi student starter kit with cones, Sojat powder, and workbook" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span className="hn-eyebrow">Included With Enrollment</span>
                  <h4 className="hn-headline-md">Studio Organic Starter Kit</h4>
                  <p className="hn-body-md">
                    Every offline student receives a curated kit on Day 1 so you can practice at home without buying extra supplies.
                  </p>
                </div>
                <div className="hn-list-rows">
                  <div className="hn-list-row"><strong>Fresh Hand-Rolled Cones</strong><span>12 pcs</span></div>
                  <div className="hn-list-row"><strong>Triple-Sifted Sojat Henna</strong><span>250 g</span></div>
                  <div className="hn-list-row"><strong>Eucalyptus &amp; Clove Oil Blend</strong><span>30 ml</span></div>
                  <div className="hn-list-row"><strong>Laminated Motif Workbook</strong><span>40 pages</span></div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ===================== 5. RESERVE YOUR DATE (BOOKING FORM) ===================== */}
        <section id="booking" className="hn-band">
          <div className="hn-container">
            <Reveal className="hn-section-head hn-section-head-row">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="hn-eyebrow">Studio Reservations • 2027 Calendar</span>
                <h2 className="hn-display-lg">Reserve Your Date</h2>
              </div>

              <div className="hn-mode-switch" role="tablist" aria-label="Booking type">
                {[
                  { id: 'bridal', label: 'Bridal & Event' },
                  { id: 'class', label: 'Offline Class Seat' }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={bookingMode === m.id}
                    className={`hn-mode-btn ${bookingMode === m.id ? 'active' : ''}`}
                    onClick={() => setBookingMode(m.id)}
                  >
                    {bookingMode === m.id && !reduce && (
                      <motion.span
                        layoutId="hn-booking-mode-bg"
                        className="hn-chip-bg"
                        transition={{ duration: 0.24, ease: EASE }}
                      />
                    )}
                    <span className="hn-chip-label">{m.label}</span>
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="hn-booking-grid">
              <form
                onSubmit={handleBookingSubmit}
                className="hn-paper-box"
                style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
              >
                <div className="hn-form-grid-2">
                  <div className="hn-field">
                    <label htmlFor="hn-name" className="hn-label">Full Name</label>
                    <input
                      id="hn-name"
                      type="text"
                      required
                      placeholder="Ananya Sharma"
                      className="hn-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="hn-field">
                    <label htmlFor="hn-phone" className="hn-label">WhatsApp Number</label>
                    <input
                      id="hn-phone"
                      type="tel"
                      required
                      placeholder="+91 98290 41205"
                      className="hn-input hn-mono"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="hn-form-grid-2">
                  <div className="hn-field">
                    <label htmlFor="hn-city" className="hn-label">Studio / Venue City</label>
                    <select
                      id="hn-city"
                      className="hn-input"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                    >
                      <option value="Jaipur Courtyard Studio">Jaipur Courtyard Studio</option>
                      <option value="South Delhi — Hauz Khas">South Delhi — Hauz Khas</option>
                      <option value="On-Venue Bridal Travel">On-Venue Bridal Travel</option>
                    </select>
                  </div>
                  <div className="hn-field">
                    <label htmlFor="hn-date" className="hn-label">Preferred Date</label>
                    <input
                      id="hn-date"
                      type="date"
                      className="hn-input hn-mono"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                  </div>
                </div>

                <div className="hn-field">
                  <span className="hn-label">
                    {bookingMode === 'bridal' ? 'Select Mehendi Package' : 'Select Offline Course Batch'}
                  </span>
                  <div className="hn-form-grid-2">
                    {(bookingMode === 'bridal' ? BOOKING_PACKAGES : BOOKING_BATCHES).map((opt) => {
                      const isSel = bookingMode === 'bridal'
                        ? selectedPkg === opt.id
                        : selectedBatch === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={`hn-option-card ${isSel ? 'selected' : ''}`}
                          onClick={() => (bookingMode === 'bridal' ? setSelectedPkg(opt.id) : setSelectedBatch(opt.id))}
                        >
                          <div className="hn-option-top">
                            <strong>{opt.label}</strong>
                            <span>{opt.priceText}</span>
                          </div>
                          <span className="hn-body-md">{opt.sub}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="hn-field">
                  <label htmlFor="hn-notes" className="hn-label">Design Reference or Notes</label>
                  <textarea
                    id="hn-notes"
                    rows={3}
                    placeholder="Share preferred motifs (peacock, jharokha, lotus mandala) or ceremony timing..."
                    className="hn-input"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </div>

                <div className="hn-card-foot" style={{ flexWrap: 'wrap' }}>
                  <span className="hn-body-md">25% token advance confirms your studio slot.</span>
                  <button type="submit" disabled={submitting} className="hn-btn hn-btn-primary">
                    {submitting ? 'Submitting...' : 'Confirm Booking Request'}
                  </button>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hn-success-banner"
                  >
                    <CheckCircle2 size={20} style={{ color: 'var(--success)', flexShrink: 0, marginTop: 2 }} />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <p>
                        Request received! Our studio coordinator will message your WhatsApp within 2 hours to lock your date.
                      </p>
                      <a
                        href={whatsappConfirmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hn-btn hn-btn-primary hn-btn-sm"
                        style={{ width: 'fit-content' }}
                      >
                        <MessageCircle /> Send on WhatsApp
                      </a>
                    </div>
                  </motion.div>
                )}
              </form>

              {/* Live Reservation Summary */}
              <aside className="hn-feature-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div className="hn-arch-thumb">
                    <img src="/stitch/stitch-4.jpg" alt="Selected mehendi style preview" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span className="hn-eyebrow">Reservation Summary</span>
                    <h3 className="hn-headline-md">{activeSummary.label}</h3>
                    <span className="hn-body-md">{activeSummary.sub}</span>
                  </div>
                </div>

                <div className="hn-list-rows">
                  <div className="hn-list-row">
                    <span>Studio / Venue</span>
                    <strong>{form.city}</strong>
                  </div>
                  <div className="hn-list-row">
                    <span>Selected Date</span>
                    <span>{form.date}</span>
                  </div>
                  <div className="hn-list-row">
                    <span>Organic Stain Aftercare Kit</span>
                    <strong style={{ color: 'var(--success)' }}>Included</strong>
                  </div>
                </div>

                <div className="hn-card-foot">
                  <span style={{ fontWeight: 600, color: 'var(--on-surface)' }}>Estimated Total</span>
                  <span className="hn-mono" style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--primary)' }}>
                    ₹{activeSummary.price.toLocaleString('en-IN')}
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ===================== 6. AFTERCARE, REVIEWS & FAQ ===================== */}
        <section id="reviews" className="hn-band hn-band-tint">
          <div className="hn-container">
            <div className="hn-aftercare-top">
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="hn-eyebrow">100% Organic Sojat Henna Care</span>
                  <h2 className="hn-display-lg">Stain Aftercare &amp; Client Stories</h2>
                  <p className="hn-body-lg">
                    Because we never use chemical dyes or PPD, our organic henna develops naturally over 48 hours into a rich, velvety mahogany stain.
                  </p>
                </div>
              </Reveal>

              <Reveal className="hn-paper-box" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div className="hn-arch-thumb">
                    <img src="/stitch/stitch-4.jpg" alt="Deep mahogany organic henna stain" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span className="hn-eyebrow">Stain Maturity Window</span>
                    <span className="hn-headline-md">36–48 Hours Peak</span>
                    <span className="hn-body-md">Apply bridal mehendi 2 days before the wedding ceremony.</span>
                  </div>
                </div>
              </Reveal>
            </div>

            <motion.div
              className="hn-steps-grid"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              style={{ marginBottom: 56 }}
            >
              {AFTERCARE_STEPS.map((st) => (
                <motion.article key={st.step} variants={riseIn} className="hn-paper-box">
                  <span className="hn-mono" style={{ fontSize: '0.74rem', color: 'var(--primary)', fontWeight: 600 }}>
                    {st.step}
                  </span>
                  <h3 className="hn-headline-md" style={{ marginTop: 8, marginBottom: 6 }}>{st.title}</h3>
                  <p className="hn-body-md">{st.desc}</p>
                </motion.article>
              ))}
            </motion.div>

            {/* Reviews */}
            <Reveal className="hn-section-head hn-section-head-row">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="hn-eyebrow">Verified Brides &amp; Graduates</span>
                <h2 className="hn-display-md">Studio Reviews</h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Star size={18} style={{ color: 'var(--accent)', fill: 'var(--accent)' }} />
                <span className="hn-mono" style={{ fontWeight: 600 }}>4.9 / 5.0</span>
                <span className="hn-body-md">(180+ reviews)</span>
              </div>
            </Reveal>

            <motion.div
              className="hn-reviews-grid"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
              style={{ marginBottom: 56 }}
            >
              {reviews.map((rev) => (
                <motion.article key={rev.id} variants={riseIn} className="hn-review-card">
                  <p className="hn-body-lg" style={{ color: 'var(--on-surface)' }}>&ldquo;{rev.text}&rdquo;</p>
                  <footer style={{ borderTop: '1px solid var(--hairline)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <strong style={{ color: 'var(--on-surface)', fontSize: '0.95rem' }}>{rev.name}</strong>
                    <span style={{ fontSize: '0.76rem', fontWeight: 600, color: 'var(--primary)' }}>{rev.meta}</span>
                  </footer>
                </motion.article>
              ))}
            </motion.div>

            {/* FAQ */}
            <div style={{ marginBottom: 16 }}>
              <span className="hn-eyebrow">Common Questions</span>
              <h3 className="hn-display-md">Frequently Asked</h3>
            </div>
            <div className="hn-faq-box">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="hn-faq-item">
                    <button
                      type="button"
                      className="hn-faq-btn"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          color: 'var(--primary)',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 200ms var(--ease-out)',
                          flexShrink: 0
                        }}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="hn-faq-body">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================== 7. ABOUT & STUDIOS ===================== */}
        <section id="about" className="hn-band">
          <div className="hn-container">
            <div className="hn-about-hero">
              <Reveal className="hn-arch-frame">
                <img src="/stitch/stitch-1.jpg" alt="Founder Noor Fatima in the Jaipur studio" />
              </Reveal>
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <span className="hn-eyebrow">Founder &amp; Lead Artist</span>
                  <h2 className="hn-display-lg">Noor Fatima &amp; The Sojat Lab</h2>
                  <p className="hn-body-lg">
                    Founded in Jaipur&apos;s C-Scheme in 2017, Henna &amp; Noor began with one promise: bridal mehendi should be as gentle on the skin as it is intricate on the hand. We mill triple-sifted Sojat henna leaves in-house and mentor aspiring artists through intimate offline batches.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="hn-studios-grid">
              <article className="hn-feature-card">
                <span className="hn-eyebrow">Flagship Courtyard</span>
                <h3 className="hn-headline-md">Jaipur Studio • C-Scheme</h3>
                <p className="hn-body-md">24 Ahinsa Circle, Ashok Marg, C-Scheme, Jaipur 302001</p>
                <span className="hn-mono" style={{ fontSize: '0.84rem', color: 'var(--on-surface)' }}>
                  Tue–Sun • 10:30 AM – 7:00 PM
                </span>
                <span className="hn-mono" style={{ fontSize: '0.86rem', color: 'var(--primary)', fontWeight: 500 }}>
                  +91 98290 41205
                </span>
              </article>

              <article className="hn-feature-card">
                <span className="hn-eyebrow">Delhi NCR Studio</span>
                <h3 className="hn-headline-md">South Delhi • Hauz Khas</h3>
                <p className="hn-body-md">12B Hauz Khas Village Lane, New Delhi 110016</p>
                <span className="hn-mono" style={{ fontSize: '0.84rem', color: 'var(--on-surface)' }}>
                  Wed–Sun • 11:00 AM – 7:30 PM
                </span>
                <span className="hn-mono" style={{ fontSize: '0.86rem', color: 'var(--primary)', fontWeight: 500 }}>
                  +91 98114 77320
                </span>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* ===================== FOOTER ===================== */}
      <footer className="hn-footer">
        <div className="hn-container hn-footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Flower2 size={18} style={{ color: 'var(--primary)' }} />
            <span style={{ fontFamily: 'var(--font-headline)', fontSize: '1.2rem', fontWeight: 600 }}>
              Henna &amp; Noor Studio
            </span>
            <span className="hn-body-md">• Jaipur &amp; South Delhi</span>
          </div>
          <nav className="hn-footer-links" aria-label="Footer navigation">
            <a href="#showcase">Work Showcase</a>
            <a href="#classes">Offline Classes</a>
            <a href="#booking">Booking Form</a>
            <Link href="/admin" style={{ color: 'var(--primary)' }}>Admin Dashboard</Link>
          </nav>
        </div>
      </footer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className="hn-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <motion.div
              className="hn-lightbox-inner"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="hn-lightbox-close"
                aria-label="Close preview"
                onClick={() => setLightboxItem(null)}
              >
                <X size={18} />
              </button>
              <div className="hn-arch-frame" style={{ marginBottom: 14 }}>
                <img src={lightboxItem.image} alt={lightboxItem.title} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <span className="hn-eyebrow">{lightboxItem.label}</span>
                  <h3 className="hn-headline-md">{lightboxItem.title}</h3>
                  <p className="hn-body-md">{lightboxItem.meta}</p>
                </div>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-btn-sm"
                  onClick={() => {
                    const pkg = lightboxItem.pkg;
                    setLightboxItem(null);
                    jumpToBooking('bridal', pkg);
                  }}
                >
                  Book Similar Style
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
