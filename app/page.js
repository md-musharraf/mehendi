'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  motion, AnimatePresence, useScroll, useSpring, useTransform, useReducedMotion
} from 'framer-motion';
import {
  Flower2, GraduationCap, Calendar, ArrowUpRight, CheckCircle2, BadgeCheck,
  Users, Award, Star, ChevronDown, Menu, X, MessageCircle, Instagram
} from 'lucide-react';

const INSTA_URL = 'https://www.instagram.com/nilu_mehndi_artist_/';
const DEFAULT_WA = '919204261238';

const EASE = [0.2, 0, 0, 1];
const VIEWPORT = { once: true, amount: 0.14 };

const riseIn = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.44, ease: EASE } }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.03 } }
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

const SHOWCASE_ITEMS = [
  {
    id: 's1',
    category: 'bridal',
    label: 'Bridal',
    title: 'Rajasthani Dulhan',
    meta: 'Poore haath & pair',
    image: '/stitch/stitch-4.jpg',
    pkg: 'Full Bridal Mehendi'
  },
  {
    id: 's2',
    category: 'arabic',
    label: 'Arabic',
    title: 'Arabic Floral Bel',
    meta: 'Sangeet & party ke liye',
    image: '/stitch/stitch-2.jpg',
    pkg: 'Party & Arabic'
  },
  {
    id: 's3',
    category: 'mandala',
    label: 'Mandala',
    title: 'Simple Lotus Design',
    meta: 'Festival & engagement',
    image: '/stitch/stitch-5.jpg',
    pkg: 'Party & Arabic'
  },
  {
    id: 's4',
    category: 'portrait',
    label: 'Custom',
    title: 'Special Bridal Story',
    meta: 'Aapki pasand ka design',
    image: '/stitch/stitch-1.jpg',
    pkg: 'Special Portrait Bridal'
  }
];

const SHOWCASE_FILTERS = [
  { id: 'all', label: 'Sabhi' },
  { id: 'bridal', label: 'Bridal' },
  { id: 'arabic', label: 'Arabic' },
  { id: 'mandala', label: 'Mandala' },
  { id: 'portrait', label: 'Custom' }
];

const PACKAGES = [
  {
    id: 'Party & Arabic',
    eyebrow: 'Party / Sangeet',
    title: 'Party & Arabic',
    price: 500,
    pricePrefix: '₹500+',
    sub: 'Simple & trendy bel',
    desc: 'Sangeet, engagement aur festival ke liye pyaare Arabic designs.',
    features: ['Haath aur kalayi tak', '100% natural mehendi', 'Fast aur clean finishing'],
    cta: 'Book Karein',
    featured: false
  },
  {
    id: 'Full Bridal Mehendi',
    eyebrow: 'Sabse Zyada Booked',
    title: 'Full Bridal Mehendi',
    price: 3000,
    pricePrefix: '₹3,000+',
    sub: 'Poore haath & pair',
    desc: 'Shaadi ke liye barik Rajasthani bridal design aur gehra rang.',
    features: ['Kohni aur pair tak design', '100% chemical-free paste', 'Aftercare tips free'],
    cta: 'Bridal Book Karein',
    featured: true
  },
  {
    id: 'Special Portrait Bridal',
    eyebrow: 'Custom Design',
    title: 'Special Portrait Bridal',
    price: 8000,
    pricePrefix: '₹8,000+',
    sub: 'Dulha-dulhan motif',
    desc: 'Aapke naam, date aur special story ke saath custom bridal art.',
    features: ['Custom portrait & motifs', 'Gehre mahogany rang ki guarantee', 'Pre-booking call included'],
    cta: 'Book Karein',
    featured: false
  }
];

const CLASS_TRACKS = [
  {
    id: 'Basic Mehendi Class',
    eyebrow: 'Beginner',
    title: 'Basic Class',
    desc: 'Bilkul zero se shuru. Cone pakadna, seedhi line aur simple patterns.',
    checks: ['Pehle se aana zaroori nahi', 'Practice sheets milengi'],
    price: 999,
    priceText: '₹999',
    primary: false
  },
  {
    id: 'Bridal Masterclass',
    eyebrow: 'Most Popular',
    title: 'Bridal Masterclass',
    desc: 'Barik bridal design, shading aur professional artist banne ki tips.',
    checks: ['Complete starter kit', 'Certificate milega'],
    price: 1999,
    priceText: '₹1,999',
    primary: true
  },
  {
    id: 'Weekend Workshop',
    eyebrow: 'Short Batch',
    title: 'Weekend Workshop',
    desc: 'Kam time mein party, Arabic aur festive designs banana seekhein.',
    checks: ['Aasan step-by-step practice', 'Live doubt clearing'],
    price: 499,
    priceText: '₹499',
    primary: false
  }
];

const SYLLABUS_WEEKS = [
  {
    id: 'w1',
    tab: 'Step 1 • Cone & Lines',
    title: 'Step 1: Cone Pakadna & Basic Lines',
    desc: 'Natural paste banana, cone ka pressure samajhna aur clean border lines banana.'
  },
  {
    id: 'w2',
    tab: 'Step 2 • Bel & Flowers',
    title: 'Step 2: Arabic Bel & Floral Designs',
    desc: 'Simple phool, patti aur trendy party bel designs balance ke saath banana.'
  },
  {
    id: 'w3',
    tab: 'Step 3 • Bridal Art',
    title: 'Step 3: Barik Bridal Design & Shading',
    desc: 'Dulhan ke poore haath ki symmetry, peacock aur jali filling seekhna.'
  },
  {
    id: 'w4',
    tab: 'Step 4 • Live Practice',
    title: 'Step 4: Live Hand Practice & Tips',
    desc: 'Asli haath par poora design lagana, photo click karna aur client handle karna.'
  }
];

const CARE_STEPS = [
  {
    step: 'STEP 1',
    title: 'Sukhne Dein',
    desc: 'Mehendi ko kam se kam 6 ghante sukha rakhein.'
  },
  {
    step: 'STEP 2',
    title: 'Nimbu-Cheeni',
    desc: 'Sukhne ke baad halka nimbu-cheeni paani lagayein.'
  },
  {
    step: 'STEP 3',
    title: 'Laung & Tel',
    desc: 'Halka laung ka dhuaan lekar sarso tel se hatayein.'
  },
  {
    step: 'STEP 4',
    title: 'Paani Se Bachein',
    desc: '12 ghante tak sabun aur paani se door rakhein.'
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'r1',
    text: 'Meri bridal mehendi bahut sundar lagi thi. Rang itna gehra aaya ki shaadi mein sab poochh rahe the!',
    name: 'Priya Sharma',
    meta: 'Bridal Client'
  },
  {
    id: 'r2',
    text: 'Class mein bilkul patience se sikhaya. Mujhe kuch nahi aata tha, ab main khud orders le rahi hoon.',
    name: 'Ananya Gupta',
    meta: 'Class Student'
  },
  {
    id: 'r3',
    text: 'Sangeet ke liye Arabic design karwaya tha. Clean finishing aur bina kisi chemical ke super dark stain!',
    name: 'Meera Singh',
    meta: 'Party Client'
  }
];

const FAQS = [
  {
    q: 'Shaadi se kitne din pehle bridal mehendi lagwani chahiye?',
    a: 'Shaadi se 2 din pehle (48 ghante) lagwana best hota hai, tab tak rang sabse gehra chadh jaata hai.'
  },
  {
    q: 'Kya mehendi class ke liye drawing aani zaroori hai?',
    a: 'Bilkul nahi! Hum basic line aur cone pakadne se zero se sikhate hain.'
  },
  {
    q: 'Kya aap ghar ya wedding venue par aakar lagate hain?',
    a: 'Haan, studio aur venue dono jagah booking available hai. Date lock karne ke liye WhatsApp karein.'
  }
];

const NAV_ITEMS = [
  { id: 'showcase', label: 'Designs' },
  { id: 'packages', label: 'Rate' },
  { id: 'classes', label: 'Class' },
  { id: 'booking', label: 'Booking' },
  { id: 'reviews', label: 'Reviews' }
];

const BOOKING_PACKAGES = [
  { id: 'Full Bridal Mehendi', label: 'Full Bridal Mehendi', priceText: '₹3,000+', sub: 'Poore haath & pair' },
  { id: 'Party & Arabic', label: 'Party & Arabic', priceText: '₹500+', sub: 'Simple & trendy bel' },
  { id: 'Special Portrait Bridal', label: 'Special Portrait', priceText: '₹8,000+', sub: 'Custom dulha-dulhan' },
  { id: 'Sangeet Guest Team', label: 'Guest Team', priceText: '₹3,200/hr', sub: 'Family & guests' }
];

const BOOKING_BATCHES = [
  { id: 'Bridal Masterclass', label: 'Bridal Masterclass', priceText: '₹1,999', sub: 'Kit + certificate' },
  { id: 'Basic Mehendi Class', label: 'Basic Class', priceText: '₹999', sub: 'Zero se start' }
];

export default function HomePage() {
  const reduce = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 280, damping: 38, restDelta: 0.001 });
  const heroArchY = useTransform(scrollY, [0, 700], [0, 26]);

  const [activeNav, setActiveNav] = useState('showcase');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [activeWeek, setActiveWeek] = useState('w1');
  const [openFaq, setOpenFaq] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);

  const [bookingMode, setBookingMode] = useState('bridal');
  const [selectedPkg, setSelectedPkg] = useState('Full Bridal Mehendi');
  const [selectedBatch, setSelectedBatch] = useState('Bridal Masterclass');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    city: 'Ghar par / Venue',
    date: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [waNumber, setWaNumber] = useState(DEFAULT_WA);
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
              meta: t.role || 'Happy Client'
            }))
          );
        }
      } catch {
        // Default Hinglish data stays active
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const ids = ['showcase', 'packages', 'classes', 'booking', 'reviews'];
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
    ? SHOWCASE_ITEMS
    : SHOWCASE_ITEMS.filter((item) => item.category === filter);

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
          classPreference: `${bookingMode === 'bridal' ? 'Booking' : 'Class'}: ${activeSummary.label} (${form.city}${form.date ? `, ${form.date}` : ''})`,
          message: form.notes
        })
      }).catch(() => {});
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

  const whatsappConfirmUrl = whatsappUrl(
    `Namaste Nilu Mehndi Art! Mujhe ${bookingMode === 'bridal' ? 'mehendi booking' : 'class seat'} confirm karni hai:\n` +
    `Naam: ${form.name || '-'}\nService: ${activeSummary.label} (${activeSummary.priceText})\nJagah: ${form.city}\nDate: ${form.date || 'Baad mein batayenge'}\nNote: ${form.notes || '-'}`
  );

  return (
    <div>
      {/* Scroll progress line */}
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
            <span>Nilu Mehndi Art</span>
          </a>

          <nav className="hn-nav" aria-label="Main navigation">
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
            <a
              href={INSTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hn-btn hn-btn-secondary hn-desktop-only"
              aria-label="Instagram @nilu_mehndi_artist_"
            >
              <Instagram aria-hidden="true" />
              <span>Instagram</span>
            </a>
            <button
              type="button"
              className="hn-btn hn-btn-primary hn-desktop-only"
              onClick={() => jumpToBooking('bridal', 'Full Bridal Mehendi')}
            >
              <Calendar aria-hidden="true" />
              <span>Date Book Karein</span>
            </button>
            <button
              type="button"
              className="hn-mobile-toggle"
              aria-label="Menu kholein"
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
              transition={{ duration: 0.24, ease: EASE }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="hn-brand" style={{ fontSize: '1.35rem' }}>
                    <Flower2 className="hn-brand-icon" /> Nilu Mehndi Art
                  </span>
                  <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Menu band karein">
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
                    Admin
                  </Link>
                </nav>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a
                  href={INSTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hn-btn hn-btn-secondary hn-btn-full"
                >
                  <Instagram /> @nilu_mehndi_artist_
                </a>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary hn-btn-full"
                  onClick={() => { setDrawerOpen(false); jumpToBooking('bridal', 'Full Bridal Mehendi'); }}
                >
                  <Calendar /> Date Book Karein
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main id="top">
        {/* ===================== 1. HERO (Same Stitch 3:5:4 Layout & Photos) ===================== */}
        <section className="hn-hero-section">
          <div className="hn-container">
            <div className="hn-hero-grid">
              {/* Left Rail */}
              <motion.aside
                className="hn-rail"
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.46, ease: EASE }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <span className="hn-eyebrow">@nilu_mehndi_artist_</span>
                  <p className="hn-body-md">
                    Bridal aur party mehendi. 100% natural henna aur gehre rang ki guarantee.
                  </p>
                </div>

                <div className="hn-rail-stats">
                  <div className="hn-rail-row">
                    <span className="hn-rail-label">Khush Dulhanein</span>
                    <span className="hn-rail-val">500+</span>
                  </div>
                  <div className="hn-rail-row">
                    <span className="hn-rail-label">Tajurba</span>
                    <span className="hn-rail-val">5+ Saal</span>
                  </div>
                  <div className="hn-rail-row">
                    <span className="hn-rail-label">Quality</span>
                    <span className="hn-rail-val">100% Natural</span>
                  </div>
                </div>

                <div>
                  <span className="hn-chip-static">
                    <BadgeCheck aria-hidden="true" /> Koi Chemical Nahi
                  </span>
                </div>
              </motion.aside>

              {/* Center Arch Photo & Simple Headline */}
              <motion.div
                className="hn-hero-center"
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, ease: EASE, delay: 0.06 }}
              >
                <motion.div
                  className="hn-arch-frame"
                  style={reduce ? {} : { y: heroArchY }}
                >
                  <img
                    src="/stitch/stitch-5.jpg"
                    alt="Nilu Mehndi Art bridal mehendi design"
                  />
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h1 className="hn-display-lg">
                    Haathon Par Khilti Asli Mehendi
                  </h1>
                  <p className="hn-body-lg">
                    Shaadi, sangeet aur festival ke liye sundar mehendi designs aur aasan mehendi classes.
                  </p>
                  <div className="hn-hero-cta">
                    <button
                      type="button"
                      className="hn-btn hn-btn-primary"
                      onClick={() => jumpToBooking('bridal', 'Full Bridal Mehendi')}
                    >
                      Date Book Karein
                    </button>
                    <a href="#showcase" className="hn-btn hn-btn-secondary">
                      Designs Dekhein
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Right Stacked Cards */}
              <motion.div
                className="hn-hero-right"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, ease: EASE, delay: 0.14 }}
              >
                <article className="hn-feature-card">
                  <div className="hn-card-media">
                    <img
                      src="/stitch/stitch-3.jpg"
                      alt="Natural henna cones aur mehendi class setup"
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span className="hn-eyebrow">Mehendi Class</span>
                    <h2 className="hn-headline-md">Zero Se Mehendi Sikhein</h2>
                    <p className="hn-body-md">
                      Cone pakadne se lekar bridal design tak — seedha practical batch.
                    </p>
                  </div>
                  <div className="hn-list-rows">
                    <div className="hn-list-row">
                      <strong>Basic Class</strong>
                      <span>₹999</span>
                    </div>
                    <div className="hn-list-row">
                      <strong>Bridal Masterclass</strong>
                      <span>₹1,999</span>
                    </div>
                  </div>
                  <div className="hn-card-foot">
                    <span className="hn-body-md" style={{ color: 'var(--on-surface)', fontWeight: 500 }}>Seats Open</span>
                    <button
                      type="button"
                      className="hn-btn hn-btn-primary hn-btn-sm"
                      onClick={() => jumpToBooking('class', 'Bridal Masterclass')}
                    >
                      Seat Book Karein
                    </button>
                  </div>
                </article>

                <a
                  href="#packages"
                  className="hn-feature-card hn-feature-card-white"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="hn-eyebrow">Quick Rate</span>
                    <ArrowUpRight size={18} style={{ color: 'var(--primary)' }} />
                  </div>
                  <h3 className="hn-headline-md">Shaadi &amp; Party Booking Open</h3>
                  <div className="hn-list-rows">
                    <div className="hn-list-row">
                      <strong>Full Bridal Mehendi</strong>
                      <span>₹3,000+</span>
                    </div>
                    <div className="hn-list-row">
                      <strong>Party &amp; Arabic</strong>
                      <span>₹500+</span>
                    </div>
                  </div>
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===================== 2. DESIGNS SHOWCASE ===================== */}
        <section id="showcase" className="hn-band hn-band-tint">
          <div className="hn-container">
            <Reveal className="hn-section-head hn-section-head-row">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="hn-eyebrow">Designs</span>
                <h2 className="hn-display-md">Humara Kaam</h2>
              </div>

              <div className="hn-chips-wrap" role="group" aria-label="Designs filter">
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
                    transition={{ duration: 0.24, ease: EASE }}
                    className="hn-showcase-card"
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      <button
                        type="button"
                        className="hn-arch-frame hn-showcase-img-wrap"
                        onClick={() => setLightboxItem(item)}
                        aria-label={`${item.title} bada dekhein`}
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
                      Book Karein
                    </button>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ===================== 3. RATE & PACKAGES ===================== */}
        <section id="packages" className="hn-band">
          <div className="hn-container">
            <Reveal className="hn-section-head">
              <div style={{ maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="hn-eyebrow">Simple Pricing</span>
                <h2 className="hn-display-lg">Mehendi Rate</h2>
                <p className="hn-body-lg">
                  Saaf aur seedha rate. Har booking mein natural mehendi aur rang gehra karne ke tips milte hain.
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
              {PACKAGES.map((pkg) => (
                <motion.article
                  key={pkg.id}
                  variants={riseIn}
                  className={`hn-pkg-card ${pkg.featured ? 'featured' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <span className="hn-eyebrow">{pkg.eyebrow}</span>
                    <h3 className="hn-headline-md">{pkg.title}</h3>
                    <span className="hn-pkg-price">{pkg.pricePrefix}</span>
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
                <span className="hn-eyebrow">Family &amp; Guests</span>
                <h3 className="hn-headline-md">Sangeet Guest Mehendi</h3>
                <p className="hn-body-md">
                  Mehmaano ke liye fast aur sundar designs. Team booking available.
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
                <span className="hn-mono" style={{ fontSize: '1.2rem', fontWeight: 500 }}>₹3,200 / hr</span>
                <button
                  type="button"
                  className="hn-btn hn-btn-primary"
                  onClick={() => jumpToBooking('bridal', 'Sangeet Guest Team')}
                >
                  Team Book Karein
                </button>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===================== 4. MEHENDI CLASS ===================== */}
        <section id="classes" className="hn-band hn-band-tint">
          <div className="hn-container">
            <div className="hn-academy-hero">
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <span className="hn-eyebrow">Offline Class</span>
                  <h2 className="hn-display-lg">Aasan Tarike Se Mehendi Sikhein</h2>
                  <p className="hn-body-lg">
                    Pehle se kuch aana zaroori nahi. Chhote batch mein direct practical training.
                  </p>
                  <div className="hn-chips-wrap">
                    <span className="hn-chip-static"><Users /> Chhota Batch</span>
                    <span className="hn-chip-static"><Award /> Certificate Milega</span>
                  </div>
                  <div className="hn-hero-cta">
                    <button
                      type="button"
                      className="hn-btn hn-btn-primary"
                      onClick={() => jumpToBooking('class', 'Bridal Masterclass')}
                    >
                      Seat Book Karein
                    </button>
                    <a href="#syllabus" className="hn-btn hn-btn-secondary">Kya Seekhenge?</a>
                  </div>
                </div>
              </Reveal>

              <Reveal className="hn-academy-media">
                <div className="hn-arch-frame">
                  <img src="/stitch/stitch-1.jpg" alt="Mehendi class mein practical training" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="hn-card-media">
                    <img src="/stitch/stitch-3.jpg" alt="Fresh cones aur practice book" />
                  </div>
                  <div className="hn-mentor-card">
                    <span className="hn-eyebrow">Artist &amp; Teacher</span>
                    <span className="hn-headline-md">Nilu</span>
                    <a href={INSTA_URL} target="_blank" rel="noopener noreferrer" className="hn-body-md" style={{ color: 'var(--primary)' }}>
                      @nilu_mehndi_artist_
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <motion.div
              className="hn-tracks-grid"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {CLASS_TRACKS.map((track) => (
                <motion.article key={track.id} variants={riseIn} className="hn-pkg-card">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
                    <span className="hn-mono" style={{ fontWeight: 500 }}>{track.priceText}</span>
                    <button
                      type="button"
                      className={`hn-btn hn-btn-sm ${track.primary ? 'hn-btn-primary' : 'hn-btn-soft'}`}
                      onClick={() => jumpToBooking('class', track.id === 'Weekend Workshop' ? 'Basic Mehendi Class' : track.id)}
                    >
                      Join Karein
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {/* Syllabus + Starter Kit */}
            <div id="syllabus" className="hn-syllabus-split">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <span className="hn-eyebrow">Course Plan</span>
                  <h3 className="hn-display-md">Class Mein Kya Seekhenge</h3>
                </div>

                <div className="hn-chips-wrap" role="tablist" aria-label="Course steps">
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
              </div>

              <aside className="hn-feature-card">
                <div className="hn-card-media">
                  <img src="/stitch/stitch-3.jpg" alt="Mehendi starter kit" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span className="hn-eyebrow">Class Kit</span>
                  <h4 className="hn-headline-md">Saath Mein Kya Milega</h4>
                </div>
                <div className="hn-list-rows">
                  <div className="hn-list-row"><strong>Taaza Cones</strong><span>Fresh Mix</span></div>
                  <div className="hn-list-row"><strong>Natural Henna Powder</strong><span>Chemical-Free</span></div>
                  <div className="hn-list-row"><strong>Mehendi Oil</strong><span>Gehra Rang</span></div>
                  <div className="hn-list-row"><strong>Practice Design Book</strong><span>Step-by-Step</span></div>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ===================== 5. BOOKING FORM ===================== */}
        <section id="booking" className="hn-band">
          <div className="hn-container">
            <Reveal className="hn-section-head hn-section-head-row">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="hn-eyebrow">Easy Booking</span>
                <h2 className="hn-display-lg">Date Book Karein</h2>
              </div>

              <div className="hn-mode-switch" role="tablist" aria-label="Booking type">
                {[
                  { id: 'bridal', label: 'Mehendi Booking' },
                  { id: 'class', label: 'Class Seat' }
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
                style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
              >
                <div className="hn-form-grid-2">
                  <div className="hn-field">
                    <label htmlFor="hn-name" className="hn-label">Aapka Naam</label>
                    <input
                      id="hn-name"
                      type="text"
                      required
                      placeholder="Poora naam likhein"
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
                      placeholder="10 digit mobile number"
                      className="hn-input hn-mono"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="hn-form-grid-2">
                  <div className="hn-field">
                    <label htmlFor="hn-city" className="hn-label">Jagah Chunein</label>
                    <select
                      id="hn-city"
                      className="hn-input"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                    >
                      <option value="Ghar par / Venue">Ghar par / Wedding Venue</option>
                      <option value="Studio mein">Nilu Mehndi Art Studio</option>
                    </select>
                  </div>
                  <div className="hn-field">
                    <label htmlFor="hn-date" className="hn-label">Date Chunein</label>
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
                    {bookingMode === 'bridal' ? 'Package Chunein' : 'Class Chunein'}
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
                  <label htmlFor="hn-notes" className="hn-label">Koi aur baat? (Optional)</label>
                  <textarea
                    id="hn-notes"
                    rows={2}
                    placeholder="Kitne log hain ya kaunsa design pasand hai..."
                    className="hn-input"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </div>

                <div className="hn-card-foot" style={{ flexWrap: 'wrap' }}>
                  <span className="hn-body-md">Hum jaldi WhatsApp par reply karenge.</span>
                  <button type="submit" disabled={submitting} className="hn-btn hn-btn-primary">
                    {submitting ? 'Bhej rahe hain...' : 'Booking Bhejein'}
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
                      <p>Booking request mil gayi! Confirm karne ke liye niche WhatsApp button dabayein.</p>
                      <a
                        href={whatsappConfirmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hn-btn hn-btn-primary hn-btn-sm"
                        style={{ width: 'fit-content' }}
                      >
                        <MessageCircle /> WhatsApp Par Confirm Karein
                      </a>
                    </div>
                  </motion.div>
                )}
              </form>

              {/* Summary Card */}
              <aside className="hn-feature-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div className="hn-arch-thumb">
                    <img src="/stitch/stitch-4.jpg" alt="Selected design" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span className="hn-eyebrow">Aapki Booking</span>
                    <h3 className="hn-headline-md">{activeSummary.label}</h3>
                    <span className="hn-body-md">{activeSummary.sub}</span>
                  </div>
                </div>

                <div className="hn-list-rows">
                  <div className="hn-list-row">
                    <span>Jagah</span>
                    <strong>{form.city}</strong>
                  </div>
                  <div className="hn-list-row">
                    <span>Date</span>
                    <span>{form.date || 'Select karein'}</span>
                  </div>
                  <div className="hn-list-row">
                    <span>Rang Care Tips</span>
                    <strong style={{ color: 'var(--success)' }}>Free</strong>
                  </div>
                </div>

                <div className="hn-card-foot">
                  <span style={{ fontWeight: 600, color: 'var(--on-surface)' }}>Rate</span>
                  <span className="hn-mono" style={{ fontSize: '1.45rem', fontWeight: 600, color: 'var(--primary)' }}>
                    {activeSummary.priceText}
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ===================== 6. CARE TIPS, REVIEWS & FAQ ===================== */}
        <section id="reviews" className="hn-band hn-band-tint">
          <div className="hn-container">
            <div className="hn-aftercare-top">
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="hn-eyebrow">Rang Care Tips</span>
                  <h2 className="hn-display-lg">Rang Kaise Gehra Karein</h2>
                  <p className="hn-body-lg">
                    Natural mehendi ka rang 24 se 48 ghante mein ekdum gehra hota hai. Bas yeh 4 baatein follow karein.
                  </p>
                </div>
              </Reveal>

              <Reveal className="hn-paper-box">
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <div className="hn-arch-thumb">
                    <img src="/stitch/stitch-4.jpg" alt="Gehra mahogany rang" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span className="hn-eyebrow">Best Time</span>
                    <span className="hn-headline-md">2 Din Pehle Lagwayein</span>
                    <span className="hn-body-md">Shaadi tak rang apne peak par hoga.</span>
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
              {CARE_STEPS.map((st) => (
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
                <span className="hn-eyebrow">Reviews</span>
                <h2 className="hn-display-md">Clients Kya Kehte Hain</h2>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Star size={18} style={{ color: 'var(--accent)', fill: 'var(--accent)' }} />
                <span className="hn-mono" style={{ fontWeight: 600 }}>4.9 / 5.0</span>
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
              <span className="hn-eyebrow">Aam Sawaal</span>
              <h3 className="hn-display-md">Jawaab Dekhein</h3>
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

        {/* ===================== 7. ABOUT & INSTAGRAM ===================== */}
        <section id="about" className="hn-band">
          <div className="hn-container">
            <div className="hn-about-hero" style={{ marginBottom: 0 }}>
              <Reveal className="hn-arch-frame">
                <img src="/stitch/stitch-1.jpg" alt="Nilu Mehndi Art studio" />
              </Reveal>
              <Reveal>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <span className="hn-eyebrow">Humare Baare Mein</span>
                  <h2 className="hn-display-lg">Nilu Mehndi Art</h2>
                  <p className="hn-body-lg">
                    5+ saal se bridal, party mehendi aur classes. Naye designs aur daily videos ke liye Instagram par follow karein.
                  </p>
                  <div className="hn-hero-cta">
                    <a
                      href={INSTA_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hn-btn hn-btn-primary"
                    >
                      <Instagram /> @nilu_mehndi_artist_
                    </a>
                    <a
                      href={whatsappUrl('Namaste Nilu Mehndi Art! Mujhe mehendi booking ke baare mein poochhna hai.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hn-btn hn-btn-secondary"
                    >
                      <MessageCircle /> WhatsApp Karein
                    </a>
                  </div>
                </div>
              </Reveal>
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
              Nilu Mehndi Art
            </span>
          </div>
          <nav className="hn-footer-links" aria-label="Footer navigation">
            <a href="#showcase">Designs</a>
            <a href="#packages">Rate</a>
            <a href="#classes">Class</a>
            <a href="#booking">Booking</a>
            <a href={INSTA_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
            <Link href="/admin" style={{ color: 'var(--primary)' }}>Admin</Link>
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
                aria-label="Band karein"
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
                  Book Karein
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
