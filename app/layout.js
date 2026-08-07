import './globals.css';

export const metadata = {
  title: 'Nilu Mehendi Art | Premium Bridal & Party Henna Designs',
  description: 'Exquisite bridal mehendi, party designs, professional workshops & premium organic mehendi products. Book your mehendi experience today!',
  keywords: ['mehendi', 'henna', 'bridal mehendi', 'mehendi class', 'mehendi powder', 'mehendi oil'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
