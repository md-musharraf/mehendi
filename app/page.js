'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect, useRef, useCallback, Component } from 'react';
import {
  motion, AnimatePresence, useScroll, useSpring, useTransform,
  useMotionValueEvent, useReducedMotion, useInView
} from 'framer-motion';
import {
  GraduationCap, ShoppingBag, MessageCircle, CheckCircle, AlertCircle,
  Clock, Star, Quote, Phone, Mail, MapPin, Instagram, Facebook, Menu, X,
  ChevronLeft, ChevronRight, ZoomIn, Sparkles, Flower, Search, Calendar,
  Heart, ArrowRight, ShieldCheck, Leaf, Users, Award, Send, ArrowUpRight
} from 'lucide-react';
import {
  defaultServices, defaultClasses, defaultProducts,
  defaultGallery, defaultTestimonials, defaultOffers, defaultSettings
} from '@/lib/defaultData';

/* ============================================================
   ERROR BOUNDARY — safaid screen se bachne ke liye
   ============================================================ */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error('App ErrorBoundary:', error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="boundary-fallback">
          <Flower className="boundary-icon" />
          <h2>Nilu Mehendi Art</h2>
          <p>Thoda technical issue aa gaya. Page refresh kar lijiye.</p>
          <button
            className="btn btn-primary"
            onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
          >
            Refresh Karein
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ============================================================
   MOTION PRESETS — 150–320ms, sirf transform + opacity
   ============================================================ */
const EASE = [0.2, 0, 0, 1];

const riseIn = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } }
};

const slideLeft = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } }
};

const slideRight = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } }
};

const popIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE } }
};

// Stagger: bachche ek-ek karke aate hain, saath nahi
const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } }
};

// Har section ke liye ek hi jagah viewport config
const VIEWPORT = { once: true, amount: 0.15, margin: '0px 0px -60px 0px' };

/* Reveal wrapper — reduced-motion respect karta hai */
function Reveal({ children, variants = riseIn, className = '', as = 'div', ...rest }) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] || motion.div;
  if (reduce) {
    const Tag = as;
    return <Tag className={className} {...rest}>{children}</Tag>;
  }
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/* ============================================================
   COUNT-UP — number tab badhta hai jab screen par aata hai
   (matlab wala animation: "500+ brides" ka weight mehsoos ho)
   ============================================================ */
function CountUp({ value, suffix = '', duration = 1400 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setDisplay(value); return; }

    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      // easeOutExpo — tezi se shuru, dheere khatam
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce]);

  return <span ref={ref}>{display.toLocaleString('en-IN')}{suffix}</span>;
}

/* ============================================================
   SCROLL LOCK — drawer/lightbox khulne par background scroll band
   ============================================================ */
function useScrollLock(locked) {
  useEffect(() => {
    if (!locked) return;
    const y = window.scrollY;
    const { body } = document;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      overflow: body.style.overflow
    };
    body.style.position = 'fixed';
    body.style.top = `-${y}px`;
    body.style.width = '100%';
    body.style.overflow = 'hidden';
    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      body.style.overflow = prev.overflow;
      window.scrollTo(0, y);
    };
  }, [locked]);
}

/* Halka sa haptic — sirf important confirmations par */
function buzz(ms = 8) {
  if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(ms);
}

const SECTION_IDS = [
  'hero', 'categories', 'about', 'services',
  'classes', 'products', 'gallery', 'testimonials', 'contact'
];

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'Humare Baare Mein' },
  { id: 'services', label: 'Services' },
  { id: 'classes', label: 'Classes' },
  { id: 'products', label: 'Shop' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' }
];

function MainAppContent() {
  /* ---------------- DATA STATE ---------------- */
  const [services, setServices] = useState(defaultServices);
  const [classesList, setClassesList] = useState(defaultClasses);
  const [products, setProducts] = useState(defaultProducts);
  const [gallery, setGallery] = useState(defaultGallery);
  const [testimonials, setTestimonials] = useState(defaultTestimonials);
  const [offer, setOffer] = useState(defaultOffers[0]);
  const [settings, setSettings] = useState(defaultSettings);

  /* ---------------- UI STATE ---------------- */
  const [productFilter, setProductFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [barHidden, setBarHidden] = useState(false);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxItems, setLightboxItems] = useState([]);

  const [regForm, setRegForm] = useState({ name: '', phone: '', email: '', classPref: '', message: '' });
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '' });
  const [toasts, setToasts] = useState([]);
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', mins: '00', secs: '00' });

  const reduce = useReducedMotion();

  /* ---------------- SCROLL PROGRESS BAR ---------------- */
  const { scrollYProgress, scrollY } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });
  const heroArchY = useTransform(scrollY, [0, 600], [0, 32]);
  const heroArchScale = useTransform(scrollY, [0, 600], [1, 1.035]);

  /* Bottom bar: neeche scroll par chhup jaaye, upar par wapas —
     padhte waqt screen khaali rahe, lekin CTA hamesha ek swipe door ho */
  const lastY = useRef(0);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const goingDown = y > lastY.current;
    if (y > 400 && goingDown !== barHidden) setBarHidden(goingDown);
    if (y <= 400 && barHidden) setBarHidden(false);
    lastY.current = y;
  });

  useScrollLock(menuOpen || lightboxOpen);

  /* ---------------- TOASTS ---------------- */
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  /* ---------------- API FETCH ---------------- */
  useEffect(() => {
    let active = true;
    const get = (url) => fetch(url).then(r => (r.ok ? r.json() : null)).catch(() => null);

    (async () => {
      const [srv, cls, prd, off, gal, tst, set] = await Promise.all([
        get('/api/services'), get('/api/classes'), get('/api/products'),
        get('/api/offers'), get('/api/gallery'), get('/api/testimonials'),
        get('/api/settings')
      ]);
      if (!active) return;

      if (Array.isArray(srv) && srv.length) setServices(srv);
      if (Array.isArray(cls) && cls.length) setClassesList(cls);
      if (Array.isArray(prd) && prd.length) setProducts(prd);
      if (Array.isArray(off) && off.length) setOffer(off.find(o => o.isActive) || off[0]);
      if (Array.isArray(gal) && gal.length) setGallery(gal);
      if (Array.isArray(tst) && tst.length) setTestimonials(tst);
      if (set && set.businessName) setSettings(set);
    })();

    return () => { active = false; };
  }, []);

  /* ---------------- ACTIVE SECTION (IntersectionObserver, scroll handler nahi) ---------------- */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* ---------------- SECTION REFRESH PERSISTENCE ---------------- */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash ? window.location.hash.replace('#', '') : '';
    const savedSection = hash || sessionStorage.getItem('mehendi_active_section');
    if (savedSection && SECTION_IDS.includes(savedSection) && savedSection !== 'hero') {
      setTimeout(() => {
        const el = document.getElementById(savedSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(savedSection);
        }
      }, 250);
    }
  }, []);

  useEffect(() => {
    if (!activeSection || typeof window === 'undefined') return;
    try {
      sessionStorage.setItem('mehendi_active_section', activeSection);
      if (activeSection !== 'hero') {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', `#${activeSection}`);
        }
      } else if (window.location.hash) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      }
    } catch (e) {
      console.warn('Section state save:', e);
    }
  }, [activeSection]);

  /* ---------------- COUNTDOWN ---------------- */
  useEffect(() => {
    if (!offer?.validUntil || !offer.isActive) return;
    const target = new Date(offer.validUntil).getTime();
    if (isNaN(target)) return;

    const pad = (n) => (isNaN(n) ? '00' : String(n).padStart(2, '0'));
    const tick = () => {
      const distance = target - Date.now();
      if (distance <= 0) {
        setCountdown({ days: '00', hours: '00', mins: '00', secs: '00' });
        return false;
      }
      setCountdown({
        days: pad(Math.floor(distance / 86400000)),
        hours: pad(Math.floor((distance % 86400000) / 3600000)),
        mins: pad(Math.floor((distance % 3600000) / 60000)),
        secs: pad(Math.floor((distance % 60000) / 1000))
      });
      return true;
    };

    tick();
    const timer = setInterval(() => { if (!tick()) clearInterval(timer); }, 1000);
    return () => clearInterval(timer);
  }, [offer]);

  /* ---------------- LIGHTBOX ---------------- */
  const openLightbox = (index, items) => {
    setLightboxIndex(index);
    setLightboxItems(items);
    setLightboxOpen(true);
  };
  const stepLightbox = useCallback((dir) => {
    setLightboxIndex((i) => (i + dir + lightboxItems.length) % lightboxItems.length);
  }, [lightboxItems.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, stepLightbox]);

  /* Drawer band ho Escape se */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  /* ---------------- HELPERS ---------------- */
  const waNumber = settings.whatsapp ? settings.whatsapp.replace(/[^0-9]/g, '') : '919204261238';
  const wa = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  const fallbackImg = 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80';

  const filteredProducts = productFilter === 'all'
    ? products
    : products.filter(p => p.category === productFilter);

  const normalizedGallery = gallery.map(g => ({ ...g, image: g.image || g.url || fallbackImg }));
  const filteredGallery = galleryFilter === 'all'
    ? normalizedGallery
    : normalizedGallery.filter(g => g.category === galleryFilter);

  /* ---------------- FORMS ---------------- */
  const handleClassRegister = async (e) => {
    e.preventDefault();
    if (!regForm.name || !regForm.phone || !regForm.classPref) {
      showToast('Naam, phone aur workshop — teeno bharna zaroori hai', 'error');
      return;
    }
    buzz();
    try {
      await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regForm)
      });
    } catch {
      /* offline ho to bhi WhatsApp par bhej dete hain */
    }
    showToast(`${regForm.classPref} ke liye seat book ho gayi!`);
    window.open(wa(
      `Namaste! Maine ${regForm.classPref} ke liye register kiya hai.\nNaam: ${regForm.name}\nPhone: ${regForm.phone}\n${regForm.message ? `Message: ${regForm.message}` : ''}`
    ), '_blank', 'noopener');
    setRegForm({ name: '', phone: '', email: '', classPref: '', message: '' });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone) {
      showToast('Apna naam aur phone number likhiye', 'error');
      return;
    }
    buzz();
    showToast('WhatsApp khol rahe hain...');
    window.open(wa(
      `Namaste ${settings.businessName}!\nNaam: ${contactForm.name}\nPhone: ${contactForm.phone}\n${contactForm.message ? `Message: ${contactForm.message}` : ''}`
    ), '_blank', 'noopener');
    setContactForm({ name: '', phone: '', message: '' });
  };

  /* ---------------- CONTENT DATA ---------------- */
  const stainStages = [
    { hour: '0h', title: 'Taaza Paste', color: 'Gehra Olive', desc: 'Paste abhi lagaya hai. 4–6 ghante sookha rakhein, rang utna hi gehra chadhega.', suffix: '0h' },
    { hour: '12h', title: 'Pehla Rang', color: 'Chamakta Orange', desc: 'Paste hata dein. Paani se bachein — eucalyptus oil ya balm lagayein.', suffix: '12h' },
    { hour: '24h', title: 'Rang Pakadta Hai', color: 'Gehra Laal', desc: 'Henna ka natural lawsone oxidise hota hai aur rang mahogany ki taraf jaata hai.', suffix: '24h' },
    { hour: '48h', title: 'Pura Nikhaar', color: 'Royal Mahogany', desc: 'Ab rang apne peak par hai. Hafton tak yahi gehra mahogany bana rehta hai.', suffix: '48h' }
  ];

  const categories = [
    { title: 'Bridal Mehendi', count: '12 Packages', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80' },
    { title: 'Arabic Fusion', count: '18 Designs', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80' },
    { title: 'Organic Cones', count: '15 Products', img: 'https://images.unsplash.com/photo-1608248597263-0057e43a4522?auto=format&fit=crop&w=800&q=80' },
    { title: 'Henna Oils', count: '10 Products', img: 'https://images.unsplash.com/photo-1608248597263-0057e43a4522?auto=format&fit=crop&w=800&q=80' },
    { title: 'Bridal Kits', count: '8 Kits', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80' }
  ];

  const trustItems = [
    { icon: Leaf, title: '100% Natural', sub: 'Koi chemical nahi' },
    { icon: Sparkles, title: 'Expert Artist', sub: '5+ saal ka tajurba' },
    { icon: ShieldCheck, title: 'Rang ki Guarantee', sub: 'Gehra mahogany' }
  ];

  const stats = [
    { value: 500, suffix: '+', label: 'Khush Dulhanein', icon: Heart },
    { value: 5, suffix: '+', label: 'Saal ka Tajurba', icon: Award },
    { value: 1000, suffix: '+', label: 'Unique Designs', icon: Sparkles },
    { value: 50, suffix: '+', label: 'Workshops', icon: Users }
  ];

  const productTabs = [
    { id: 'all', label: 'Sabhi' },
    { id: 'powder', label: 'Powder' },
    { id: 'oil', label: 'Oil' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'kits', label: 'Kits' }
  ];

  const galleryTabs = [
    { id: 'all', label: 'Sabhi' },
    { id: 'bridal', label: 'Bridal' },
    { id: 'party', label: 'Party' },
    { id: 'festival', label: 'Festival' },
    { id: 'custom', label: 'Custom' }
  ];

  return (
    <div className="app-wrapper">

      {/* ===== SCROLL PROGRESS — page kitna padha, seedha upar dikhta hai ===== */}
      <motion.div className="scroll-progress" style={{ scaleX: reduce ? 1 : progressX }} aria-hidden="true" />

      {/* ===================== NAVBAR ===================== */}
      <nav className="navbar">
        <div className="container nav-inner">
          <a href="#hero" className="nav-brand-glowora" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark"><Flower /></span>
            <span className="brand-text">Nilu Mehendi Art</span>
          </a>

          {/* Desktop links */}
          <div className="nav-links-desktop">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`glowora-nav-link ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
                {activeSection === link.id && !reduce && (
                  <motion.span layoutId="nav-pill" className="nav-pill" transition={{ duration: 0.3, ease: EASE }} />
                )}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <a
              href={wa('Namaste! Mujhe bridal mehendi date book karni hai.')}
              target="_blank" rel="noopener noreferrer"
              className="nav-book-pill"
            >
              <Calendar /> <span>Book Bridal Date</span>
            </a>
            <a href={wa('Namaste! Mujhe mehendi ke baare mein poochhna hai.')}
              target="_blank" rel="noopener noreferrer"
              className="icon-btn nav-wa-btn" aria-label="WhatsApp par baat karein">
              <MessageCircle />
            </a>
            <a href="/admin" className="icon-btn hide-on-mobile" aria-label="Admin Dashboard">
              <Search />
            </a>
            <button
              className="icon-btn hamburger"
              onClick={() => setMenuOpen(v => !v)}
              aria-label={menuOpen ? 'Menu band karein' : 'Menu kholein'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* ===================== MOBILE DRAWER ===================== */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              className="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              className="nav-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            >
              <div className="drawer-head">
                <span className="drawer-title">Menu</span>
                <button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Menu band karein">
                  <X />
                </button>
              </div>

              <motion.nav
                className="drawer-links"
                variants={staggerParent}
                initial="hidden"
                animate="show"
              >
                {NAV_LINKS.map((link) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    variants={slideRight}
                    className={`drawer-link ${activeSection === link.id ? 'active' : ''}`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="drawer-link-icon" />
                  </motion.a>
                ))}
              </motion.nav>

              <div className="drawer-foot">
                <a href={wa('Namaste! Mujhe mehendi session book karna hai.')}
                  target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-block">
                  <MessageCircle className="btn-icon" /> WhatsApp par Book Karein
                </a>
                <div className="drawer-social">
                  <a href={settings.instagram || '#'} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Instagram"><Instagram /></a>
                  <a href={settings.facebook || '#'} target="_blank" rel="noreferrer" className="icon-btn" aria-label="Facebook"><Facebook /></a>
                  <a href="/admin" className="icon-btn" aria-label="Admin"><Search /></a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ===================== TOASTS ===================== */}
      <div className="toast-container" role="status" aria-live="polite">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96, transition: { duration: 0.18 } }}
              transition={{ duration: 0.28, ease: EASE }}
              className={`toast ${toast.type}`}
            >
              {toast.type === 'success'
                ? <CheckCircle className="toast-icon toast-icon-success" />
                : <AlertCircle className="toast-icon toast-icon-error" />}
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ===================== HERO ===================== */}
      <section className="hero-glowora" id="hero">
        <div className="container">
          <div className="glowora-hero-grid">

            <motion.div variants={staggerParent} initial="hidden" animate="show" className="hero-copy">
              <motion.span variants={riseIn} className="glowora-pill-tag">
                <Sparkles className="pill-icon" /> Naya Bridal Collection
              </motion.span>

              <motion.h1 variants={riseIn} className="glowora-title hero-heading">
                Haathon Par Khilti<br />
                <span className="glowora-italic">Asli</span> Mehendi
              </motion.h1>

              <motion.p variants={riseIn} className="hero-sub">
                100% natural henna — na koi chemical, na koi shortcut. Gehra mahogany
                rang jo aapki shaadi ke baad tak saath rehta hai.
              </motion.p>

              <motion.div variants={riseIn} className="hero-cta-row">
                <motion.a
                  whileTap={{ scale: 0.96 }}
                  href={wa('Namaste! Mujhe ek mehendi session book karna hai.')}
                  target="_blank" rel="noopener noreferrer"
                  className="btn-pill-dark"
                >
                  Abhi Book Karein <ArrowRight className="btn-icon" />
                </motion.a>
                <motion.a whileTap={{ scale: 0.96 }} href="#gallery" className="btn-pill-outline">
                  <ZoomIn className="btn-icon" /> Designs Dekhein
                </motion.a>
              </motion.div>

              <motion.div variants={staggerParent} className="glowora-trust-bar">
                {trustItems.map(({ icon: Icon, title, sub }) => (
                  <motion.div key={title} variants={popIn} className="trust-item">
                    <span className="trust-icon"><Icon /></span>
                    <span className="trust-copy">
                      <strong>{title}</strong>
                      <small>{sub}</small>
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.12 }}
              className="hero-media"
            >
              <motion.div
                className="hero-frame"
                style={reduce ? {} : { y: heroArchY, scale: heroArchScale }}
              >
                <img
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
                  alt="Nilu Mehendi Art ki artist bridal mehendi lagate hue"
                  className="hero-glowora-img"
                  width={640}
                  height={520}
                  fetchPriority="high"
                  decoding="async"
                />
              </motion.div>

              <motion.div
                className="floating-circle-badge"
                animate={reduce ? {} : { y: [0, -8, 0] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="badge-val">20% OFF</span>
                <span className="badge-lbl">Nayi Dulhan<br />ke liye</span>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ===================== CATEGORIES ===================== */}
      <section className="section" id="categories">
        <div className="container">
          <Reveal className="section-head">
            <span className="stitch-eyebrow">Bridal &amp; Festive Offerings</span>
            <h2 className="section-title">Kya Dhoondh Rahe Hain?</h2>
            <p className="section-subtitle">Apni zaroorat ke hisaab se category chunein</p>
          </Reveal>

          <motion.div
            className="glowora-cat-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {categories.map((cat) => (
              <motion.a
                key={cat.title}
                href="#products"
                variants={popIn}
                whileTap={{ scale: 0.96 }}
                className="glowora-cat-card"
              >
                <span className="glowora-cat-img-wrap">
                  <img src={cat.img} alt={cat.title} className="glowora-cat-img" loading="lazy" decoding="async" width={160} height={160} />
                </span>
                <h3 className="cat-title">{cat.title}</h3>
                <span className="cat-count">{cat.count}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== OFFER BANNER ===================== */}
      {offer?.isActive && (
        <section className="section section-tight" id="offers">
          <div className="container">
            <Reveal variants={popIn} className="glowora-banner">
              <div className="glowora-banner-grid">
                <div className="banner-copy">
                  <span className="glowora-pill-tag"><Sparkles className="pill-icon" /> Limited Time</span>
                  <h2 className="glowora-title banner-heading">
                    Aisi Mehendi Jo <span className="glowora-italic">Yaad</span> Reh Jaaye
                  </h2>
                  <p className="banner-text">{offer.description}</p>

                  <div className="countdown" aria-label="Offer khatam hone mein bacha samay">
                    {[
                      { v: countdown.days, l: 'Din' },
                      { v: countdown.hours, l: 'Ghante' },
                      { v: countdown.mins, l: 'Minute' },
                      { v: countdown.secs, l: 'Second' }
                    ].map((c) => (
                      <div key={c.l} className="countdown-item">
                        <span className="countdown-value">{c.v}</span>
                        <span className="countdown-label">{c.l}</span>
                      </div>
                    ))}
                  </div>

                  <motion.a
                    whileTap={{ scale: 0.96 }}
                    href={wa(`Namaste! Mujhe ${offer.title} (${offer.discount}) wala offer chahiye.`)}
                    target="_blank" rel="noopener noreferrer"
                    className="btn-pill-dark"
                  >
                    {offer.discount || 'Discount'} Claim Karein <ArrowRight className="btn-icon" />
                  </motion.a>
                </div>

                <div className="glowora-banner-stats">
                  <div className="banner-stat">
                    <span className="banner-stat-num"><CountUp value={10} suffix="K+" /></span>
                    <span className="banner-stat-lbl">Khush Clients & Students</span>
                  </div>
                  <div className="banner-stat banner-stat-divided">
                    <span className="banner-stat-num rating-row">
                      4.9 <span className="stars-inline">★★★★★</span>
                    </span>
                    <span className="banner-stat-lbl">Average Rating</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ===================== BESTSELLERS ===================== */}
      <section className="section" id="bestsellers">
        <div className="container">
          <Reveal className="section-head section-head-row">
            <div>
              <h2 className="section-title">Sabse Zyada Bikne Wale</h2>
              <p className="section-subtitle section-subtitle-left">Jo humare customers baar-baar mangwate hain</p>
            </div>
            <a href="#products" className="btn-pill-outline btn-sm hide-on-mobile">Sab Dekhein</a>
          </Reveal>

          <motion.div
            className="glowora-products-grid"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {products.slice(0, 4).map((prd, i) => (
              <motion.article key={prd.id || i} variants={popIn} className="glowora-product-card">
                <button className="wishlist-btn" aria-label={`${prd.name} ko wishlist mein daalein`}>
                  <Heart />
                </button>

                <div className="product-thumb">
                  <img src={prd.image || 'https://images.unsplash.com/photo-1608248597263-0057e43a4522?auto=format&fit=crop&w=800&q=80'} alt={prd.name} loading="lazy" decoding="async" width={300} height={300} />
                </div>

                <div className="product-body">
                  <h3 className="product-name">{prd.name}</h3>
                  <div className="product-rating">
                    <span className="stars-inline">★★★★★</span>
                    <span className="rating-count">(128)</span>
                  </div>

                  <div className="product-foot">
                    <div className="product-card-price-row">
                      <span className="product-card-current-price">₹{prd.price}</span>
                      <span className="product-card-original-price">₹{Math.round(prd.price * 1.25)}</span>
                    </div>
                    <motion.a
                      whileTap={{ scale: 0.9 }}
                      href={wa(`Namaste! Mujhe ${prd.name} (₹${prd.price}) order karna hai.`)}
                      target="_blank" rel="noopener noreferrer"
                      className="card-cart-btn"
                      aria-label={`${prd.name} WhatsApp par order karein`}
                    >
                      <ShoppingBag />
                    </motion.a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          <a href="#products" className="btn-pill-outline btn-block-mobile show-on-mobile">Saare Products Dekhein</a>
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section className="section section-alt" id="about">
        <div className="container">
          <Reveal className="section-head">
            <span className="story-header-badge"><Sparkles className="pill-icon" /> Humari Kahani</span>
            <h2 className="section-title">Har Design Ke Peechhe Ek Kahani</h2>
            <p className="section-subtitle">
              Rajasthan ki asli henna se {settings.businessName} tak — poori journey
            </p>
          </Reveal>

          <div className="about-grid">
            <Reveal variants={slideLeft} className="about-img-wrapper">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" alt="Mehendi artist kaam karte hue" className="about-img" loading="lazy" decoding="async" width={600} height={600} />
            </Reveal>

            <Reveal variants={slideRight} className="about-text">
              <h3 className="about-heading">Passion se shuru, bharose par tikaa</h3>
              <p>
                <strong>{settings.businessName}</strong> mein 5+ saal se hum sirf ek cheez
                karte hain — aisi mehendi jo dulhan ke chehre par muskaan le aaye. Har cone
                hum khud banate hain, har design haath se banta hai.
              </p>
              <p>
                Modern Arabic fusion ho ya traditional Rajasthani full-arm bridal — humara
                natural henna paste gehra, lamba chalne wala mahogany rang deta hai. Koi
                PPD nahi, koi chemical nahi.
              </p>

              <motion.div
                className="stats-container"
                variants={staggerParent}
                initial="hidden"
                whileInView="show"
                viewport={VIEWPORT}
              >
                {stats.map(({ value, suffix, label, icon: Icon }) => (
                  <motion.div key={label} variants={popIn} className="stat-item">
                    <Icon className="stat-icon" />
                    <div className="stat-number"><CountUp value={value} suffix={suffix} /></div>
                    <div className="stat-label">{label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </Reveal>
          </div>

          {/* ---- 48 GHANTE KA RANG — animated timeline ---- */}
          <div className="stain-block">
            <Reveal className="section-head">
              <h3 className="section-title section-title-sm">48 Ghante Mein Rang Ka Safar</h3>
              <p className="section-subtitle">
                Natural henna ka rang dheere-dheere gehra hota hai — yeh raha poora process
              </p>
            </Reveal>

            <motion.div
              className="stain-timeline"
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {stainStages.map((stage, i) => (
                <motion.div key={stage.hour} variants={riseIn} className="stain-stage-card">
                  <div className="stain-stage-top">
                    <motion.span
                      className={`stain-stage-swatch stain-swatch-${stage.suffix}`}
                      initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, ease: EASE, delay: i * 0.1 }}
                    >
                      {stage.hour}
                    </motion.span>
                    {i < stainStages.length - 1 && (
                      <motion.span
                        className="stain-connector"
                        initial={reduce ? false : { scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease: EASE, delay: 0.2 + i * 0.1 }}
                      />
                    )}
                  </div>
                  <h4 className="stain-title">{stage.title}</h4>
                  <span className="stain-color">{stage.color}</span>
                  <p className="stain-desc">{stage.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section className="section" id="services">
        <div className="container">
          <Reveal className="section-head">
            <span className="stitch-eyebrow">Bridal &amp; Sangeet Packages</span>
            <h2 className="section-title">Humari Services</h2>
            <p className="section-subtitle">
              Shaadi ho ya chhoti si mehfil — har mauke ke liye kuch khaas
            </p>
          </Reveal>

          <motion.div
            className="cards-grid cards-grid-2"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {services.map((srv, idx) => (
              <motion.article key={srv.id || `srv-${idx}`} variants={popIn} className="card">
                <div className="card-img-wrapper">
                  <img src={srv.image || 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80'} alt={srv.name} className="card-img" loading="lazy" decoding="async" width={520} height={340} />
                  <span className="card-overlay" />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{srv.name}</h3>
                  <p className="card-text">{srv.description}</p>
                  <div className="service-price">{srv.price}</div>
                  <motion.a
                    whileTap={{ scale: 0.97 }}
                    href={wa(`Namaste! Mujhe ${srv.name} book karna hai. Price: ${srv.price}`)}
                    target="_blank" rel="noopener noreferrer"
                    className="btn btn-outline btn-block"
                  >
                    <MessageCircle className="btn-icon" /> WhatsApp par Book Karein
                  </motion.a>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===================== CLASSES ===================== */}
      <section className="section section-alt" id="classes">
        <div className="container">
          <Reveal className="section-head">
            <span className="stitch-eyebrow">Offline Studio Academy</span>
            <h2 className="section-title">Mehendi Lagana Seekhein</h2>
            <p className="section-subtitle">
              Zero se shuru karein — cone pakadne se lekar bridal shading tak
            </p>
          </Reveal>

          <div className="classes-grid">
            <motion.div
              className="classes-list"
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={VIEWPORT}
            >
              {classesList.map((cls, idx) => {
                const d = new Date(cls.date || '2026-08-15');
                const valid = !isNaN(d.getTime());
                const day = valid ? d.getDate() : '15';
                const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                const month = valid ? months[d.getMonth()] : 'Aug';
                const enrolled = cls.enrolled || 0;
                const capacity = cls.capacity || 20;
                const pct = Math.min(100, Math.round((enrolled / capacity) * 100));
                const left = Math.max(0, capacity - enrolled);

                return (
                  <motion.div key={cls.id || `cls-${idx}`} variants={riseIn} className="class-card">
                    <div className="class-date-col">
                      <span className="class-day">{day}</span>
                      <span className="class-month">{month}</span>
                    </div>

                    <div className="class-info">
                      <h3 className="class-title">{cls.title}</h3>
                      <div className="class-meta">
                        <span><Clock className="class-meta-icon" /> {cls.time} · {cls.duration}</span>
                      </div>
                      <p className="class-desc">{cls.description}</p>

                      <div className="class-price-row">
                        <span className="service-price">{cls.price}</span>
                        <span className={`badge ${left <= 5 ? 'badge-urgent' : 'badge-primary'}`}>
                          {left <= 5 ? `Sirf ${left} seat baaki!` : `${left} seat khaali`}
                        </span>
                      </div>

                      {/* Bar tabhi bharta hai jab card screen par aata hai —
                          seat kitni bhar chuki hai, woh turant samajh aata hai */}
                      <div className="progress-bar-container" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                        <motion.div
                          className="progress-bar"
                          initial={reduce ? false : { width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
                        />
                      </div>
                      <span className="progress-caption">{enrolled}/{capacity} log join kar chuke hain</span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            <Reveal variants={slideRight} className="registration-form-container">
              <form className="registration-form" onSubmit={handleClassRegister}>
                <h3 className="form-heading">Workshop ke liye Register Karein</h3>
                <p className="form-note">Form bharte hi WhatsApp par confirmation chala jayega</p>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-name">Poora Naam *</label>
                  <input id="reg-name" type="text" required className="form-control"
                    placeholder="Aapka naam"
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-phone">Phone Number *</label>
                  <input id="reg-phone" type="tel" required inputMode="tel" className="form-control"
                    placeholder="10 digit mobile number"
                    value={regForm.phone}
                    onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-email">Email <span className="label-optional">(optional)</span></label>
                  <input id="reg-email" type="email" inputMode="email" className="form-control"
                    placeholder="aap@example.com"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-class">Workshop Chunein *</label>
                  <select id="reg-class" required className="form-control"
                    value={regForm.classPref}
                    onChange={(e) => setRegForm({ ...regForm, classPref: e.target.value })}>
                    <option value="">-- Workshop select karein --</option>
                    {classesList.map((c, i) => (
                      <option key={c.id || i} value={c.title}>{c.title} — {c.price}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="reg-msg">Message <span className="label-optional">(optional)</span></label>
                  <textarea id="reg-msg" className="form-control" rows={3}
                    placeholder="Koi sawaal ya special request?"
                    value={regForm.message}
                    onChange={(e) => setRegForm({ ...regForm, message: e.target.value })} />
                </div>

                <motion.button whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary btn-block">
                  <GraduationCap className="btn-icon" /> Seat Book Karein
                </motion.button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===================== PRODUCTS ===================== */}
      <section className="section" id="products">
        <div className="container">
          <Reveal className="section-head">
            <span className="stitch-eyebrow">Curated Organic Store</span>
            <h2 className="section-title">Humara Shop</h2>
            <p className="section-subtitle">
              Triple-filtered henna powder, eucalyptus oil, ready cones aur bridal kits
            </p>
          </Reveal>

          <div className="filter-tabs" role="tablist" aria-label="Product category filter">
            {productTabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={productFilter === tab.id}
                className={`filter-btn ${productFilter === tab.id ? 'active' : ''}`}
                onClick={() => setProductFilter(tab.id)}
              >
                {tab.label}
                {productFilter === tab.id && !reduce && (
                  <motion.span layoutId="product-tab" className="filter-bg" transition={{ duration: 0.28, ease: EASE }} />
                )}
              </button>
            ))}
          </div>

          <motion.div className="cards-grid cards-grid-3" layout>
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((prd, idx) => (
                <motion.article
                  key={prd.id || `prd-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.32, ease: EASE }}
                  className="card product-card"
                >
                  <div className="card-img-wrapper">
                    <img src={prd.image || 'https://images.unsplash.com/photo-1608248597263-0057e43a4522?auto=format&fit=crop&w=800&q=80'} alt={prd.name} className="card-img" loading="lazy" decoding="async" width={400} height={400} />
                  </div>
                  <div className="card-body">
                    <h3 className="card-title">{prd.name}</h3>
                    <p className="card-text">{prd.description}</p>
                    <div className="product-price">₹{prd.price}</div>
                    <motion.a
                      whileTap={{ scale: 0.97 }}
                      href={wa(`Namaste! Mujhe ${prd.name} (₹${prd.price}) order karna hai.`)}
                      target="_blank" rel="noopener noreferrer"
                      className="btn btn-primary btn-block"
                    >
                      <ShoppingBag className="btn-icon" /> WhatsApp par Order Karein
                    </motion.a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <p className="empty-state">Is category mein abhi kuch nahi hai. Doosri category try karein.</p>
          )}
        </div>
      </section>

      {/* ===================== GALLERY ===================== */}
      <section className="section section-alt" id="gallery">
        <div className="container">
          <Reveal className="section-head">
            <span className="stitch-eyebrow">Curated Portfolio</span>
            <h2 className="section-title">Humara Kaam Dekhein</h2>
            <p className="section-subtitle">
              Bridal, party aur festival — kuch chuni hui designs
            </p>
          </Reveal>

          <div className="filter-tabs" role="tablist" aria-label="Gallery filter">
            {galleryTabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={galleryFilter === tab.id}
                className={`filter-btn ${galleryFilter === tab.id ? 'active' : ''}`}
                onClick={() => setGalleryFilter(tab.id)}
              >
                {tab.label}
                {galleryFilter === tab.id && !reduce && (
                  <motion.span layoutId="gallery-tab" className="filter-bg" transition={{ duration: 0.28, ease: EASE }} />
                )}
              </button>
            ))}
          </div>

          <motion.div className="gallery-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item, idx) => (
                <motion.button
                  key={item.id || `gal-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.32, ease: EASE }}
                  whileTap={{ scale: 0.97 }}
                  className="gallery-item"
                  onClick={() => openLightbox(idx, filteredGallery)}
                  aria-label={`${item.category} design bada karke dekhein`}
                >
                  <img src={item.image} alt={`${item.category} mehendi design`} loading="lazy" decoding="async" width={400} height={500} />
                  <span className="gallery-overlay">
                    <span className="gallery-icon"><ZoomIn className="gallery-zoom-icon" /></span>
                    <span className="gallery-tag">{item.category}</span>
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ===================== LIGHTBOX (swipe se chalega) ===================== */}
      <AnimatePresence>
        {lightboxOpen && lightboxItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lightbox"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Design ka bada view"
          >
            <button className="lightbox-close" onClick={() => setLightboxOpen(false)} aria-label="Band karein">
              <X />
            </button>

            <motion.div
              key={lightboxIndex}
              className="lightbox-content"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) stepLightbox(1);
                else if (info.offset.x > 70) stepLightbox(-1);
              }}
            >
              <img src={lightboxItems[lightboxIndex].image} alt="Mehendi design bada view" className="lightbox-img" draggable={false} />
            </motion.div>

            <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); stepLightbox(-1); }} aria-label="Pichhla design">
              <ChevronLeft />
            </button>
            <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); stepLightbox(1); }} aria-label="Agla design">
              <ChevronRight />
            </button>

            <div className="lightbox-counter">
              {lightboxIndex + 1} / {lightboxItems.length}
              <span className="lightbox-hint">Swipe karein →</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="testimonials-section section" id="testimonials">
        <div className="container">
          <Reveal className="section-head">
            <span className="stitch-eyebrow">Verified Brides &amp; Graduates</span>
            <h2 className="section-title">Clients Kya Kehte Hain</h2>
            <p className="section-subtitle">
              Humari dulhanon aur students ke apne shabdon mein
            </p>
          </Reveal>

          <motion.div
            className="testimonial-carousel"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
          >
            {testimonials.map((tst, idx) => (
              <motion.figure key={tst.id || `tst-${idx}`} variants={popIn} className="testimonial-card">
                <Quote className="quote-icon" />
                <div className="stars" aria-label={`${tst.rating || 5} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`star-icon ${i < (tst.rating || 5) ? 'star-filled' : 'star-empty'}`} />
                  ))}
                </div>
                <blockquote className="testimonial-text">{tst.text}</blockquote>
                <figcaption className="testimonial-author">
                  <span className="author-avatar">{tst.name ? tst.name.charAt(0) : 'C'}</span>
                  <span className="author-info">
                    <strong>{tst.name}</strong>
                    <small className="author-meta">Verified Client · {tst.date || '2026'}</small>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
          <p className="carousel-hint show-on-mobile">← Swipe karke aur reviews dekhein →</p>
        </div>
      </section>

      {/* ===================== CONTACT ===================== */}
      <section className="contact-section section" id="contact">
        <div className="container">
          <Reveal className="section-head">
            <span className="stitch-eyebrow stitch-eyebrow-light">Studio Reservations</span>
            <h2 className="section-title section-title-white">Baat Karein</h2>
            <p className="section-subtitle section-subtitle-light">
              Custom bridal package ka quote chahiye? Seedha message kar dijiye
            </p>
          </Reveal>

          <div className="contact-grid">
            <Reveal variants={slideLeft} className="contact-info">
              <a href={`tel:${settings.phone || settings.whatsapp || ''}`} className="contact-item">
                <span className="contact-icon"><Phone /></span>
                <span className="contact-details">
                  <strong>Phone & WhatsApp</strong>
                  <span>{settings.whatsapp || '+91 XXXXX XXXXX'}</span>
                </span>
              </a>

              <a href={`mailto:${settings.email || ''}`} className="contact-item">
                <span className="contact-icon"><Mail /></span>
                <span className="contact-details">
                  <strong>Email</strong>
                  <span>{settings.email || 'hello@mehendistudio.com'}</span>
                </span>
              </a>

              <div className="contact-item">
                <span className="contact-icon"><MapPin /></span>
                <span className="contact-details">
                  <strong>Studio ka Pata</strong>
                  <span>{settings.address || 'Studio & Training Academy'}</span>
                </span>
              </div>

              <div className="social-links">
                <motion.a whileTap={{ scale: 0.9 }} href={settings.instagram || '#'} target="_blank" rel="noreferrer" className="social-link" aria-label="Instagram"><Instagram /></motion.a>
                <motion.a whileTap={{ scale: 0.9 }} href={settings.facebook || '#'} target="_blank" rel="noreferrer" className="social-link" aria-label="Facebook"><Facebook /></motion.a>
              </div>
            </Reveal>

            <Reveal variants={slideRight} className="contact-form-wrapper">
              <form onSubmit={handleContactSubmit}>
                <h3 className="form-heading">Message Bhejein</h3>
                <p className="form-note">Hum aam taur par 1–2 ghante mein reply karte hain</p>

                <div className="form-group">
                  <label className="form-label" htmlFor="c-name">Aapka Naam *</label>
                  <input id="c-name" type="text" required className="form-control"
                    placeholder="Poora naam"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="c-phone">Phone Number *</label>
                  <input id="c-phone" type="tel" required inputMode="tel" className="form-control"
                    placeholder="10 digit mobile number"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })} />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="c-msg">Aapka Message</label>
                  <textarea id="c-msg" className="form-control" rows={4}
                    placeholder="Event ki date, kaunsa style pasand hai, kitne log — jo bhi batana ho"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })} />
                </div>

                <motion.button whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary btn-block">
                  <Send className="btn-icon" /> WhatsApp par Bhejein
                </motion.button>
              </form>
            </Reveal>
          </div>

          <footer className="footer">
            <div className="footer-content">
              <div className="footer-logo"><Flower className="footer-flower" /> {settings.businessName}</div>
              <nav className="footer-links">
                <a href="#hero">Home</a>
                <a href="#services">Services</a>
                <a href="#classes">Classes</a>
                <a href="#products">Shop</a>
                <a href="#gallery">Gallery</a>
                <a href="/admin">Admin</a>
              </nav>
              <p className="copyright">
                © {new Date().getFullYear()} {settings.businessName} · Mehendi ke shaukeenon ke liye ❤️ se banaya gaya
              </p>
            </div>
          </footer>
        </div>
      </section>

      {/* ===================== STICKY MOBILE CTA ===================== */}
      <motion.div
        className="mobile-bottom-bar"
        initial={false}
        animate={{ y: barHidden && !menuOpen ? 120 : 0 }}
        transition={{ duration: 0.28, ease: EASE }}
        aria-hidden={barHidden}
      >
        <a href={`tel:${settings.phone || settings.whatsapp || ''}`} className="bar-btn bar-btn-ghost" aria-label="Call karein">
          <Phone />
        </a>
        <a
          href={wa('Namaste! Mujhe mehendi session book karna hai.')}
          target="_blank" rel="noopener noreferrer"
          className="bar-btn bar-btn-primary"
          onClick={() => buzz()}
        >
          <MessageCircle /> <span>WhatsApp par Book Karein</span>
        </a>
      </motion.div>

      {/* Desktop FAB */}
      <motion.a
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        href={wa('Namaste! Mujhe mehendi services ke baare mein jaanna hai.')}
        target="_blank" rel="noopener noreferrer"
        className="fab-whatsapp"
        aria-label="WhatsApp par chat karein"
      >
        <MessageCircle className="fab-icon" />
      </motion.a>

    </div>
  );
}

export default function HomePageWithBoundary() {
  return (
    <ErrorBoundary>
      <MainAppContent />
    </ErrorBoundary>
  );
}
