export default function NotFound() {
  return (
    <div style={{ padding: '60px 20px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h2 style={{ fontSize: '2rem', color: '#1C1917' }}>404 - Page Not Found</h2>
      <p style={{ color: '#5A5254', margin: '16px 0' }}>The page you are looking for does not exist.</p>
      <a href="/" style={{ padding: '10px 24px', backgroundColor: '#1C1917', color: '#FFF', borderRadius: '9999px', textDecoration: 'none', fontWeight: 'bold' }}>
        Return Home
      </a>
    </div>
  );
}
