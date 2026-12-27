import './henna-noor.css';

export const metadata = {
  title: 'Henna & Noor | Artisanal Bridal Mehendi & Studio Academy',
  description:
    'Bespoke Rajasthani bridal storytelling and hands-on offline certification classes in Jaipur and South Delhi. 100% organic Sojat henna.',
  keywords: [
    'Henna & Noor', 'mehendi', 'henna', 'bridal mehendi', 'mehendi classes',
    'Rajasthani bridal', 'Indo-Arabic', 'Jaipur mehendi studio', 'South Delhi'
  ],
  openGraph: {
    title: 'Henna & Noor | Artisanal Bridal Mehendi & Studio Craft',
    description:
      'Bespoke Rajasthani bridal storytelling and hands-on offline certification classes in Jaipur and South Delhi.',
    type: 'website',
    locale: 'en_IN'
  }
};

// Mobile-first: device width, zoom allowed (accessibility), notch tak content
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#FFF8F6'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Red+Hat+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* Reveal animations content ko opacity:0 se shuru karte hain. Agar JS
            block ho jaaye (slow network, data saver, extension) to page khaali
            dikhega — yeh noscript sab kuch wapas visible kar deta hai. */}
        <noscript>
          <style>{`
            [style*="opacity:0"], [style*="opacity: 0"] {
              opacity: 1 !important;
              transform: none !important;
            }
            .mobile-bottom-bar { transform: none !important; }
          `}</style>
        </noscript>
      </head>
      <body suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
