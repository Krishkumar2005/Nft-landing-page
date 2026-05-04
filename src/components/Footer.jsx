import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      background: '#0a0a0f',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      padding: '20px 0 0',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Main footer row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, paddingBottom: 16 }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div style={{
              width: 28, height: 28, borderRadius: 7,
              background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 800, color: '#fff', fontFamily: 'Urbanist, sans-serif',
            }}>N</div>
            <span style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 800, fontSize: 16, color: '#fff' }}>NFTme</span>
          </Link>

          {/* Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
            {['Home', 'Explore', 'About', 'Blog', 'Contact'].map(l => (
              <span key={l} className="footer-link">{l}</span>
            ))}
          </div>

          {/* Social icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {[
              { icon: 'tw', color: '#1da1f2' },
              { icon: 'ig', color: '#e1306c' },
              { icon: 'dc', color: '#7c3aed' },
            ].map(({ icon, color }) => (
              <div
                key={icon}
                style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: 10, fontWeight: 700, color,
                  transition: 'background 0.2s',
                }}
              >
                {icon}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          padding: '12px 0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8,
        }}>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>
            Created with ❤️ by NFTing team
          </span>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <span key={l} style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', cursor: 'pointer' }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
