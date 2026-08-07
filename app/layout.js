import './globals.css';

export const metadata = {
  title: 'Nilu Mehendi Art | Bridal & Party Mehendi, Classes aur Organic Products',
  description:
    'Bridal mehendi, party designs, professional mehendi classes aur 100% natural henna products. Gehra mahogany rang ki guarantee. Abhi WhatsApp par book karein.',
  keywords: [
    'mehendi', 'henna', 'bridal mehendi', 'mehendi classes', 'mehendi design',
    'natural henna', 'mehendi powder', 'mehendi artist', 'Nilu Mehendi Art'
  ],
  openGraph: {
    title: 'Nilu Mehendi Art | Haathon Par Khilti Asli Mehendi',
    description:
      '100% natural henna, 5+ saal ka tajurba, 500+ khush dulhanein. Bridal mehendi, classes aur organic products.',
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
  themeColor: '#FAF0F2'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600;700;800&display=swap"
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
