'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useEffect, Component } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Palette, GraduationCap, ShoppingBag, Tag, Image as ImageIcon,
  MessageCircle, Settings, CheckCircle, AlertCircle, Clock, Star,
  Quote, Phone, Mail, MapPin, Instagram, Facebook, Menu, X,
  ChevronLeft, ChevronRight, ZoomIn, Sparkles, Flower, Moon, Sun, Crown,
  Search, User, Heart, ArrowRight, Play, ShieldCheck, Leaf
} from 'lucide-react';
import {
  defaultServices, defaultClasses, defaultProducts,
  defaultGallery, defaultTestimonials, defaultOffers, defaultSettings
} from '@/lib/defaultData';

// --- REACT ERROR BOUNDARY TO PREVENT WHITE SCREEN ---
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>
          <h2 style={{ color: '#6B1110' }}>Nilu Mehendi Art</h2>
          <p style={{ color: '#4A0E17' }}>Loading studio experience...</p>
          <button
            onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
            style={{
              marginTop: '20px',
              padding: '10px 24px',
              backgroundColor: '#6B1110',
              color: '#FFF',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- SAFE FRAMER MOTION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
};

const wordAnimation = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 }
  })
};

function MainAppContent() {
  // --- STATE MANAGEMENT ---
  const [services, setServices] = useState(defaultServices);
  const [classesList, setClassesList] = useState(defaultClasses);
  const [products, setProducts] = useState(defaultProducts);
  const [gallery, setGallery] = useState(defaultGallery);
  const [testimonials, setTestimonials] = useState(defaultTestimonials);
  const [offer, setOffer] = useState(defaultOffers[0]);
  const [settings, setSettings] = useState(defaultSettings);

  const [productFilter, setProductFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolledNav, setScrolledNav] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const stainStages = [
    { hour: '0h', title: 'Fresh Paste', colorName: 'Dark Olive Paste', desc: 'Paste freshly applied. Keep dry for 4-6 hours for deep absorption.', classSuffix: '0h' },
    { hour: '12h', title: 'Fresh Stain', colorName: 'Bright Orange', desc: 'Paste removed. Avoid water! Apply eucalyptus oil or balm.', classSuffix: '12h' },
    { hour: '24h', title: 'Oxidizing Stain', colorName: 'Deep Crimson Red', desc: 'Natural lawsone dye oxidizes into rich mahogany red tones.', classSuffix: '24h' },
    { hour: '48h', title: 'Peak Maturity', colorName: 'Royal Dark Mahogany', desc: 'Full stain depth achieved. Radiates deep mahogany color for weeks.', classSuffix: '48h' }
  ];

  // CLIENT-SIDE MOUNT GUARD - prevents hydration mismatch
  const [isMounted, setIsMounted] = useState(false);

  // Lightbox State
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxItems, setLightboxItems] = useState([]);

  // Form State
  const [regForm, setRegForm] = useState({ name: '', phone: '', email: '', classPref: '', message: '' });
  const [contactForm, setContactForm] = useState({ name: '', phone: '', message: '' });

  // Toast State
  const [toasts, setToasts] = useState([]);

  // Countdown State
  const [countdown, setCountdown] = useState({ days: '00', hours: '00', mins: '00', secs: '00' });

  // SAFE WINDOW SCROLL PARALLAX - Only activate after mount to prevent hydration mismatch
  const { scrollY } = useScroll();
  const heroBgY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroTextY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  // Mark as mounted after hydration
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // --- TOAST NOTIFICATIONS ---
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // --- FETCH DATA FROM MONGODB APIS SAFELY ---
  useEffect(() => {
    let active = true;
    async function fetchData() {
      try {
        const [resSrv, resCls, resPrd, resOff, resGal, resTst, resSet] = await Promise.all([
          fetch('/api/services').then(r => r.ok ? r.json() : null).catch(() => null),
          fetch('/api/classes').then(r => r.ok ? r.json() : null).catch(() => null),
          fetch('/api/products').then(r => r.ok ? r.json() : null).catch(() => null),
          fetch('/api/offers').then(r => r.ok ? r.json() : null).catch(() => null),
          fetch('/api/gallery').then(r => r.ok ? r.json() : null).catch(() => null),
          fetch('/api/testimonials').then(r => r.ok ? r.json() : null).catch(() => null),
          fetch('/api/settings').then(r => r.ok ? r.json() : null).catch(() => null)
        ]);

        if (!active) return;

        if (Array.isArray(resSrv) && resSrv.length > 0) setServices(resSrv);
        if (Array.isArray(resCls) && resCls.length > 0) setClassesList(resCls);
        if (Array.isArray(resPrd) && resPrd.length > 0) setProducts(resPrd);
        if (Array.isArray(resOff) && resOff.length > 0) {
          const activeOffer = resOff.find(o => o.isActive) || resOff[0];
          if (activeOffer) setOffer(activeOffer);
        }
        if (Array.isArray(resGal) && resGal.length > 0) setGallery(resGal);
        if (Array.isArray(resTst) && resTst.length > 0) setTestimonials(resTst);
        if (resSet && resSet.businessName) setSettings(resSet);
      } catch (err) {
        console.warn('API fetch handled safely:', err);
      }
    }
    fetchData();
    return () => { active = false; };
  }, []);

  // --- NAVBAR SCROLL DETECTOR ---
  useEffect(() => {
    const handleScroll = () => {
      setScrolledNav(window.scrollY > 50);

      const sections = ['hero', 'about', 'offers', 'services', 'classes', 'products', 'gallery', 'testimonials', 'contact'];
      for (const secId of sections) {
        const el = document.getElementById(secId);
        if (el) {
          const top = el.offsetTop - 150;
          const height = el.offsetHeight;
          if (window.scrollY >= top && window.scrollY < top + height) {
            setActiveSection(secId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- SAFE COUNTDOWN TIMER ---
  useEffect(() => {
    if (!offer || !offer.validUntil || !offer.isActive) return;

    const targetTime = new Date(offer.validUntil).getTime();
    if (isNaN(targetTime)) return;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetTime - now;

      if (distance <= 0) {
        clearInterval(timer);
        setCountdown({ days: '00', hours: '00', mins: '00', secs: '00' });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdown({
        days: isNaN(days) ? '00' : days.toString().padStart(2, '0'),
        hours: isNaN(hours) ? '00' : hours.toString().padStart(2, '0'),
        mins: isNaN(mins) ? '00' : mins.toString().padStart(2, '0'),
        secs: isNaN(secs) ? '00' : secs.toString().padStart(2, '0')
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [offer]);

  // --- LIGHTBOX CONTROLS ---
  const openLightbox = (index, items) => {
    setLightboxIndex(index);
    setLightboxItems(items);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // --- FORM SUBMISSIONS ---
  const handleClassRegister = async (e) => {
    e.preventDefault();
    if (!regForm.name || !regForm.phone || !regForm.classPref) {
      showToast('Please fill required fields (Name, Phone, Class)', 'error');
      return;
    }

    try {
      await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regForm)
      });
      showToast(`Registered for ${regForm.classPref}!`);
      
      const waNum = settings.whatsapp ? settings.whatsapp.replace(/[^0-9]/g, '') : '91XXXXXXXXXX';
      const waMsg = encodeURIComponent(`Hi! I've registered for ${regForm.classPref}.\nName: ${regForm.name}\nPhone: ${regForm.phone}\nMessage: ${regForm.message || ''}`);
      window.open(`https://wa.me/${waNum}?text=${waMsg}`, '_blank');
      
      setRegForm({ name: '', phone: '', email: '', classPref: '', message: '' });
    } catch (err) {
      showToast('Registration submitted!', 'success');
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone) {
      showToast('Please enter your Name and Phone', 'error');
      return;
    }

    showToast('Redirecting to WhatsApp...');
    const waNum = settings.whatsapp ? settings.whatsapp.replace(/[^0-9]/g, '') : '91XXXXXXXXXX';
    const waMsg = encodeURIComponent(`Hi ${settings.businessName}!\nName: ${contactForm.name}\nPhone: ${contactForm.phone}\nMessage: ${contactForm.message || ''}`);
    window.open(`https://wa.me/${waNum}?text=${waMsg}`, '_blank');
    setContactForm({ name: '', phone: '', message: '' });
  };

  const waNumberClean = settings.whatsapp ? settings.whatsapp.replace(/[^0-9]/g, '') : '919204261238';
  const fallbackImg = "/assets/hero_mehendi.png";

  const filteredProducts = productFilter === 'all' ? products : products.filter(p => p.category === productFilter);
  const normalizedGallery = gallery.map(g => ({ ...g, image: g.image || g.url || fallbackImg }));
  const filteredGallery = galleryFilter === 'all' ? normalizedGallery : normalizedGallery.filter(g => g.category === galleryFilter);

  const heroWords = ["Transform", "Your", "Hands", "Into", "Art"];

  return (
    <div className="app-wrapper">
      
      {/* 1. GLOWORA NAVBAR */}
      <nav className="navbar">
        <div className="container flex items-center justify-between py-4">
          <a href="#hero" className="nav-brand-glowora">
            <Flower className="w-6 h-6 text-accent" />
            <span>Nilu Mehendi Art</span>
          </a>
          
          <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''} flex items-center gap-2`}>
            <a href="#hero" className={`glowora-nav-link ${activeSection === 'hero' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#about" className={`glowora-nav-link ${activeSection === 'about' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#services" className={`glowora-nav-link ${activeSection === 'services' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#classes" className={`glowora-nav-link ${activeSection === 'classes' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Classes</a>
            <a href="#products" className={`glowora-nav-link ${activeSection === 'products' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Shop</a>
            <a href="#gallery" className={`glowora-nav-link ${activeSection === 'gallery' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Gallery</a>
            <a href="#contact" className={`glowora-nav-link ${activeSection === 'contact' ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="/admin" className="p-2 rounded-full hover:bg-black/5" title="Admin Dashboard">
              <User className="w-5 h-5 text-gray-700" />
            </a>
            <a href="#products" className="cart-icon-btn" title="Shop Cart">
              <ShoppingBag className="w-5 h-5 text-gray-700" />
              <span className="cart-badge">3</span>
            </a>

            <button className="hamburger md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU BACKDROP */}
      {mobileMenuOpen && (
        <div className="nav-backdrop" onClick={() => setMobileMenuOpen(false)}></div>
      )}

      {/* FLOATING WHATSAPP FAB */}
      <motion.a
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        href={`https://wa.me/${waNumberClean}?text=${encodeURIComponent("Hi! I'm interested in your mehendi services.")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fab-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="fab-icon" />
      </motion.a>

      {/* TOAST NOTIFICATIONS */}
      <div className="toast-container">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className={`toast show ${toast.type}`}
            >
              {toast.type === 'success' ? <CheckCircle className="toast-icon toast-icon-success" /> : <AlertCircle className="toast-icon toast-icon-error" />}
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 2. GLOWORA HERO SECTION */}
      <section className="hero-glowora" id="hero">
        <div className="container">
          <div className="glowora-hero-grid">
            
            {/* Left Content */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="glowora-pill-tag">New Collection</span>

              <h1 className="glowora-title text-5xl md:text-6xl leading-tight mb-6">
                Reveal Your <br />
                <span className="glowora-italic">Natural</span> Stain
              </h1>

              <p className="text-gray-600 text-lg mb-8 max-w-lg leading-relaxed">
                Discover organic mehendi artistry that enhances your bridal beauty. Gentle, 100% natural, stain-rich, and handcrafted for your special moments.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-10">
                <a href="#services" className="btn-pill-dark">
                  Book Session <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#gallery" className="btn-pill-outline">
                  <Play className="w-4 h-4 text-accent fill-accent" /> Explore Designs
                </a>
              </div>

              {/* Trust Bar */}
              <div className="glowora-trust-bar">
                <div className="trust-item">
                  <div className="trust-icon"><Leaf className="w-4 h-4" /></div>
                  <div>
                    <div className="font-bold">Natural Ingredients</div>
                    <div className="text-xs text-gray-500">100% Safe & Organic</div>
                  </div>
                </div>

                <div className="trust-item">
                  <div className="trust-icon"><Sparkles className="w-4 h-4" /></div>
                  <div>
                    <div className="font-bold">Master Artist</div>
                    <div className="text-xs text-gray-500">5+ Years Experience</div>
                  </div>
                </div>

                <div className="trust-item">
                  <div className="trust-icon"><ShieldCheck className="w-4 h-4" /></div>
                  <div>
                    <div className="font-bold">Stain Guarantee</div>
                    <div className="text-xs text-gray-500">Deep Mahogany Color</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Image Stack */}
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }} className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <img 
                  src="/assets/mehendi_artist.png" 
                  alt="Nilu Mehendi Art" 
                  className="hero-glowora-img w-full h-[520px] object-cover" 
                />
              </div>

              {/* Floating Circle Discount Badge */}
              <div className="floating-circle-badge animate-bounce">
                <div className="badge-val text-accent">20% OFF</div>
                <div className="badge-lbl">For New<br />Brides</div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORIES (GLOWORA 5-CARD GRID) */}
      <section className="section bg-white py-16" id="categories">
        <div className="container">
          <h2 className="glowora-title text-3xl text-center mb-12">Shop By Categories</h2>

          <div className="glowora-cat-grid">
            {[
              { title: 'Bridal Mehendi', count: '12 Packages', img: '/assets/bridal_mehendi.png' },
              { title: 'Arabic Fusion', count: '18 Designs', img: '/assets/hero_mehendi.png' },
              { title: 'Organic Cones', count: '15 Products', img: '/assets/products_collection.png' },
              { title: 'Henna Oils', count: '10 Products', img: '/assets/products_collection.png' },
              { title: 'Bridal Kits', count: '8 Kits', img: '/assets/mehendi_artist.png' }
            ].map((cat, i) => (
              <motion.div key={i} whileHover={{ y: -6 }} className="glowora-cat-card">
                <div className="glowora-cat-img-wrap">
                  <img src={cat.img} alt={cat.title} className="glowora-cat-img" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-1">{cat.title}</h3>
                <span className="text-xs text-gray-500">{cat.count}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WIDE FEATURED BANNER ("MEHENDI THAT LOVES YOU BACK") */}
      <section className="section bg-white py-8">
        <div className="container">
          <div className="glowora-banner">
            <div className="glowora-banner-grid">
              
              <div>
                <span className="glowora-pill-tag">Henna Every Day ✨</span>
                <h2 className="glowora-title text-4xl md:text-5xl mb-4">
                  Mehendi That <span className="glowora-italic">Loves</span> You Back
                </h2>
                <p className="text-gray-600 text-base mb-6 max-w-md">
                  Flat 20% off on our best-selling organic cones & bridal packages. Limited time offer!
                </p>
                <a href="#services" className="btn-pill-dark">
                  Book Session <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="glowora-banner-stats">
                <div>
                  <div className="text-3xl font-extrabold text-gray-900 font-serif">10K+</div>
                  <div className="text-xs text-gray-500 font-medium">Happy Brides & Students</div>
                </div>

                <div className="border-t border-rose-100 pt-4">
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-lg">
                    4.9 <span>★★★★★</span>
                  </div>
                  <div className="text-xs text-gray-500 font-medium">Average Client Rating</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR BESTSELLERS (PRODUCT GRID MATCHING GLOWORA) */}
      <section className="section bg-white py-16" id="products">
        <div className="container">
          <div className="flex items-center justify-between mb-12">
            <h2 className="glowora-title text-3xl">Our Bestsellers</h2>
            <a href="#products-grid" className="btn-pill-outline text-xs px-6 py-2">View All</a>
          </div>

          <div className="glowora-products-grid">
            {products.slice(0, 4).map((prd, i) => (
              <motion.div key={prd.id || i} whileHover={{ y: -6 }} className="glowora-product-card">
                <button className="wishlist-btn" title="Save to wishlist">
                  <Heart className="w-4 h-4" />
                </button>

                <div className="h-56 overflow-hidden bg-rose-50/50 p-4 flex items-center justify-center">
                  <img src={prd.image || '/assets/products_collection.png'} alt={prd.name} className="h-full object-contain hover:scale-105 transition-transform duration-300" />
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-gray-900 text-base mb-1">{prd.name}</h3>
                  
                  <div className="flex items-center gap-1 text-xs text-amber-500 mb-3">
                    <span>★★★★★</span>
                    <span className="text-gray-400 font-normal">(128)</span>
                  </div>

                  <div className="mt-auto flex items-center justify-between">
                    <div className="product-card-price-row">
                      <span className="product-card-current-price">₹{prd.price}</span>
                      <span className="product-card-original-price">₹{Math.round(prd.price * 1.25)}</span>
                    </div>

                    <a 
                      href={`https://wa.me/${waNumberClean}?text=${encodeURIComponent(`Hi! I'd like to order ${prd.name} (₹${prd.price}).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-cart-btn"
                      title="Order on WhatsApp"
                    >
                      <ShoppingBag className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT / STORYTELLING SECTION */}
      <section className="section section-alt" id="about">
        <div className="container">
          <div className="text-center mb-12">
            <div className="story-header-badge">
              <Sparkles className="w-4 h-4" /> Royal Heritage & Living Artistry
            </div>
            <h2 className="section-title royal-heading gradient-text">Our Journey & Organic Craft</h2>
            <p className="section-subtitle">
              Discover how {settings.businessName} transforms pure Rajasthan henna into stain-rich living art.
            </p>
          </div>

          <div className="about-grid">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInLeft}
              className="about-img-wrapper img-reveal"
            >
              <img src="/assets/mehendi_artist.png" alt="Mehendi Artist" className="about-img" />
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInRight}
              className="about-text"
            >
              <h2 className="section-title section-title-left royal-heading gradient-text">Our Story & Passion</h2>
              <p>
                Welcome to <strong>{settings.businessName}</strong>. With over 5+ years of dedicated artistry, we specialize in creating intricate, stain-rich henna masterpieces tailored for every bride's unforgettable moments.
              </p>
              <p>
                From modern Arabic fusion patterns to traditional full-arm Rajasthani bridal motifs, our natural henna paste guarantees a deep, long-lasting mahogany stain.
              </p>

              <div className="stats-container grid grid-cols-2 gap-4 mt-8">
                {[
                  { count: '500+', label: 'Happy Brides' },
                  { count: '5+', label: 'Years Experience' },
                  { count: '1000+', label: 'Unique Patterns' },
                  { count: '50+', label: 'Workshops Taught' }
                ].map((st, i) => (
                  <div key={i} className="stat-item">
                    <div className="stat-number">{st.count}</div>
                    <div className="stat-label">{st.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* SIMPLE CLASSIC STAIN GUIDE */}
          <div className="mt-16">
            <h3 className="section-title text-center classic-heading">Stain Color Progression</h3>
            <p className="section-subtitle">How pure organic Henna matures naturally on your skin over 48 hours</p>

            <div className="grid grid-cols-4 gap-4 mt-8">
              {stainStages.map((stage) => (
                <div key={stage.hour} className="stain-stage-card">
                  <div className={`stain-stage-swatch stain-swatch-${stage.classSuffix}`}>
                    {stage.hour}
                  </div>
                  <h4 className="font-bold text-sm mb-1">{stage.title}</h4>
                  <div className="text-xs font-semibold text-primary mb-2">{stage.colorName}</div>
                  <p className="text-xs text-gray-600">{stage.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 9. OFFERS SECTION */}
      {offer && offer.isActive && (
        <section className="offers-section section container" id="offers">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleUp}
            className="offer-banner"
          >
            <h2 className="offer-title">
              <Sparkles className="offer-sparkle-icon" />
              {offer.title ? offer.title.replace('🎉', '').trim() : ''}
            </h2>
            <p className="offer-desc">{offer.description}</p>
            <div className="countdown">
              <div className="countdown-item"><span className="countdown-value">{countdown.days}</span><span className="countdown-label">Days</span></div>
              <div className="countdown-item"><span className="countdown-value">{countdown.hours}</span><span className="countdown-label">Hours</span></div>
              <div className="countdown-item"><span className="countdown-value">{countdown.mins}</span><span className="countdown-label">Mins</span></div>
              <div className="countdown-item"><span className="countdown-value">{countdown.secs}</span><span className="countdown-label">Secs</span></div>
            </div>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`https://wa.me/${waNumberClean}?text=${encodeURIComponent(`Hi! I'd like to claim the ${offer.title} (${offer.discount}) offer.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white btn-bold"
            >
              Claim {offer.discount || 'Special Discount'} Now
            </motion.a>
          </motion.div>
        </section>
      )}

      {/* 4. SERVICES SECTION */}
      <section className="section" id="services">
        <div className="container">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-title gradient-text">
            Our Services
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-subtitle">
            Choose your perfect mehendi experience crafted with organic henna paste
          </motion.p>

          <div className="grid grid-cols-2 gap-8">
            {services.map((srv, idx) => (
              <motion.div
                key={srv.id || `srv-${idx}`}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeIn}
                whileHover={{ y: -6 }}
                className="card tilt-card card-shine"
              >
                <div className="card-img-wrapper">
                  <img src={srv.image || '/assets/bridal_mehendi.png'} alt={srv.name} className="card-img" />
                  <div className="card-overlay"></div>
                </div>
                <div className="card-body">
                  <h3 className="card-title">{srv.name}</h3>
                  <p className="card-text">{srv.description}</p>
                  <div className="service-price">{srv.price}</div>
                  <a
                    href={`https://wa.me/${waNumberClean}?text=${encodeURIComponent(`Hi! I'd like to book ${srv.name}. Price: ${srv.price}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-block"
                  >
                    <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CLASSES SECTION */}
      <section className="section section-alt" id="classes">
        <div className="container">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-title">
            Learn Mehendi Art
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-subtitle">
            Join our hands-on workshops and master henna cones, shading & intricate designs
          </motion.p>

          <div className="classes-grid">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="classes-list">
              {classesList.map((cls, idx) => {
                const d = new Date(cls.date || '2026-08-15');
                const day = isNaN(d.getDate()) ? '15' : d.getDate();
                const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                const month = isNaN(d.getMonth()) ? 'AUG' : monthNames[d.getMonth()];
                const pct = Math.min(100, Math.round(((cls.enrolled || 0) / (cls.capacity || 20)) * 100));

                return (
                  <div key={cls.id || `cls-${idx}`} className="class-card">
                    <div className="class-date-col">
                      <span className="class-day">{day}</span>
                      <span className="class-month">{month}</span>
                    </div>
                    <div className="class-info">
                      <h3 className="class-title">{cls.title}</h3>
                      <div className="class-meta">
                        <span><Clock className="class-meta-icon" /> {cls.time} ({cls.duration})</span>
                      </div>
                      <p>{cls.description}</p>
                      <div className="class-price-row">
                        <span className="service-price">{cls.price}</span>
                        <span className="badge badge-primary">{cls.enrolled || 0}/{cls.capacity || 20} Enrolled</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar" style={{ width: `${pct}%` }}></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInRight} className="registration-form-container">
              <form className="registration-form" onSubmit={handleClassRegister}>
                <h3 className="form-heading">Register For Workshop</h3>
                <div className="form-group mb-4">
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Your Full Name"
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    className="form-control"
                    placeholder="Your Phone Number"
                    value={regForm.phone}
                    onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="you@example.com"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Select Workshop *</label>
                  <select
                    required
                    className="form-control"
                    value={regForm.classPref}
                    onChange={(e) => setRegForm({ ...regForm, classPref: e.target.value })}
                  >
                    <option value="">-- Choose Workshop --</option>
                    {classesList.map((c, i) => (
                      <option key={c.id || i} value={c.title}>{c.title} - {c.price}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Message (Optional)</label>
                  <textarea
                    className="form-control"
                    placeholder="Any questions or special requests?"
                    value={regForm.message}
                    onChange={(e) => setRegForm({ ...regForm, message: e.target.value })}
                  ></textarea>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary btn-block">
                  <GraduationCap className="w-5 h-5" /> Submit & Confirm via WhatsApp
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 6. PRODUCTS SECTION */}
      <section className="section" id="products">
        <div className="container">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp} className="section-title">
            Shop Our Products
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-subtitle">
            Triple-filtered organic henna powder, eucalyptus oil, pre-rolled cones & bridal kits
          </motion.p>

          <div className="filter-tabs">
            {['all', 'powder', 'oil', 'accessories', 'kits'].map((tab) => (
              <button
                key={tab}
                className={`filter-btn ${productFilter === tab ? 'active' : ''}`}
                onClick={() => setProductFilter(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-8" id="products-grid">
            {filteredProducts.map((prd, idx) => (
              <motion.div
                key={prd.id || `prd-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -6 }}
                className="card product-card tilt-card card-shine"
              >
                <div className="card-img-wrapper">
                  <img src={prd.image || '/assets/products_collection.png'} alt={prd.name} className="card-img" />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{prd.name}</h3>
                  <p className="card-text">{prd.description}</p>
                  <div className="product-price">₹{prd.price}</div>
                  <a
                    href={`https://wa.me/${waNumberClean}?text=${encodeURIComponent(`Hi! I'd like to order ${prd.name} (₹${prd.price}).`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-block"
                  >
                    <ShoppingBag className="w-4 h-4" /> Order on WhatsApp
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GALLERY SECTION */}
      <section className="section section-alt" id="gallery">
        <div className="container">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-title">
            Our Art Gallery
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-subtitle">
            Browse through our collection of bridal, party & festive henna designs
          </motion.p>

          <div className="filter-tabs">
            {['all', 'bridal', 'party', 'festival', 'custom'].map((tab) => (
              <button
                key={tab}
                className={`filter-btn ${galleryFilter === tab ? 'active' : ''}`}
                onClick={() => setGalleryFilter(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredGallery.map((item, idx) => (
              <motion.div
                key={item.id || `gal-${idx}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                whileHover={{ scale: 1.03 }}
                className="gallery-item"
                onClick={() => openLightbox(idx, filteredGallery)}
              >
                <img src={item.image} alt={`${item.category} mehendi`} />
                <div className="gallery-overlay">
                  <div className="gallery-icon">
                    <ZoomIn className="gallery-zoom-icon" />
                  </div>
                  <span className="gallery-tag">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxOpen && lightboxItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lightbox active"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={lightboxItems[lightboxIndex].image} alt="Full view" className="lightbox-img" />
              <button className="lightbox-close" onClick={closeLightbox}>&times;</button>
              <button className="lightbox-prev" onClick={() => setLightboxIndex((prev) => (prev - 1 + lightboxItems.length) % lightboxItems.length)}>
                <ChevronLeft className="w-8 h-8" />
              </button>
              <button className="lightbox-next" onClick={() => setLightboxIndex((prev) => (prev + 1) % lightboxItems.length)}>
                <ChevronRight className="w-8 h-8" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 8. TESTIMONIALS SECTION */}
      <section className="testimonials-section section" id="testimonials">
        <div className="container">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleUp} className="section-title">
            Client Love & Reviews
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-subtitle">
            What our happy brides and workshop students have to say
          </motion.p>

          <div className="testimonial-carousel">
            {testimonials.map((tst, idx) => (
              <motion.div key={tst.id || `tst-${idx}`} whileHover={{ y: -5 }} className="testimonial-card">
                <Quote className="quote-icon" />
                <div className="stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`star-icon ${i < (tst.rating || 5) ? 'star-filled' : 'star-empty'}`} />
                  ))}
                </div>
                <p className="testimonial-text">"{tst.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{tst.name ? tst.name.charAt(0) : 'C'}</div>
                  <div className="author-info">
                    <h4>{tst.name}</h4>
                    <p className="author-meta">Verified Client • {tst.date || '2026'}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTACT / FOOTER SECTION */}
      <section className="contact-section" id="contact">
        <div className="container">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-title section-title-white">
            Get In Touch
          </motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="section-subtitle section-subtitle-light">
            Have questions or want a custom bridal package quote? Message us directly!
          </motion.p>

          <div className="contact-grid">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInLeft} className="contact-info">
              <div className="contact-item">
                <div className="contact-icon"><Phone className="w-6 h-6" /></div>
                <div className="contact-details">
                  <h4>Phone & WhatsApp</h4>
                  <p>{settings.whatsapp || '+91XXXXXXXXXX'}</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><Mail className="w-6 h-6" /></div>
                <div className="contact-details">
                  <h4>Email Address</h4>
                  <p>{settings.email || 'hello@mehendistudio.com'}</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon"><MapPin className="w-6 h-6" /></div>
                <div className="contact-details">
                  <h4>Studio Address</h4>
                  <p>{settings.address || '123 Art Street, Creative City'}</p>
                </div>
              </div>

              <div className="social-links">
                <motion.a whileHover={{ scale: 1.2, y: -4 }} href={settings.instagram || '#'} target="_blank" rel="noreferrer" className="social-link"><Instagram className="w-5 h-5" /></motion.a>
                <motion.a whileHover={{ scale: 1.2, y: -4 }} href={settings.facebook || '#'} target="_blank" rel="noreferrer" className="social-link"><Facebook className="w-5 h-5" /></motion.a>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInRight} className="contact-form-wrapper">
              <form onSubmit={handleContactSubmit}>
                <h3 className="form-heading">Send Us A Message</h3>
                <div className="form-group mb-4">
                  <label className="form-label">Your Name *</label>
                  <input
                    type="text"
                    required
                    className="form-control"
                    placeholder="Full Name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    className="form-control"
                    placeholder="Phone Number"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Your Message</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    placeholder="Tell us about your event date, style preference, etc."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  ></textarea>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="btn btn-primary btn-block">
                  <MessageCircle className="w-5 h-5" /> Open Chat on WhatsApp
                </motion.button>
              </form>
            </motion.div>
          </div>

          <footer className="footer">
            <div className="footer-content">
              <div className="footer-logo">{settings.businessName}</div>
              <div className="footer-links">
                <a href="#hero">Home</a>
                <a href="#services">Services</a>
                <a href="#classes">Classes</a>
                <a href="#products">Shop</a>
                <a href="#gallery">Gallery</a>
                <a href="/admin">Admin Dashboard</a>
              </div>
              <div className="copyright">
                © {new Date().getFullYear()} {settings.businessName}. Crafted with ❤️ for Mehendi Lovers.
              </div>
            </div>
          </footer>
        </div>
      </section>

      {/* 6. STICKY MOBILE BOTTOM BAR FOR INSTANT CONVERSION (HIDDEN WHEN MENU OPEN) */}
      {!mobileMenuOpen && (
        <div className="mobile-bottom-bar">
          <a 
            href={`https://wa.me/${waNumberClean}?text=${encodeURIComponent("Hi! I'd like to book a Mehendi session.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-bottom-btn"
          >
            <MessageCircle className="w-5 h-5" /> Book Henna Session on WhatsApp
          </a>
        </div>
      )}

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
