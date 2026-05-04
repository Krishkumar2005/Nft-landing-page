import { motion } from 'framer-motion'
import { ArtistAvatar } from '../components/ArtAssets'

export default function About() {
  return (
    <div style={{ background: '#0d0d14', minHeight: '100vh', paddingTop: 80 }}>
      {/* Hero */}
      <div style={{
        padding: '60px 0 40px', textAlign: 'center', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 70% 80% at 50% 20%, rgba(88,28,220,0.3) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="tag-label" style={{ marginBottom: 14 }}>About Us</div>
          <h1 style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 900, fontSize: 44, color: '#fff', letterSpacing: '-1px', marginBottom: 14 }}>
            The World's Premier<br />
            <span style={{ background: 'linear-gradient(90deg,#a855f7,#7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>NFT Marketplace</span>
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', maxWidth: 480, margin: '0 auto', lineHeight: 1.7 }}>
            NFTing was founded in 2022 with one mission: make digital art accessible to everyone. We've since grown into the world's largest NFT marketplace.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 80px' }}>
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 60 }}
        >
          {[
            { val: '23k+', label: 'Artworks', color: '#a855f7' },
            { val: '20k+', label: 'Artists', color: '#7c3aed' },
            { val: '$2.4B', label: 'Volume', color: '#a855f7' },
            { val: '180+', label: 'Countries', color: '#7c3aed' },
          ].map(({ val, label, color }, i) => (
            <div key={label} style={{
              background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 14, padding: '24px', textAlign: 'center',
            }}>
              <div style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 900, fontSize: 32, color, marginBottom: 4 }}>{val}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{label}</div>
            </div>
          ))}
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(88,28,220,0.06))',
            border: '1px solid rgba(124,58,237,0.2)', borderRadius: 20, padding: 40, marginBottom: 60,
          }}
        >
          <div className="tag-label" style={{ marginBottom: 16 }}>Our Mission</div>
          <h2 style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 800, fontSize: 28, color: '#fff', marginBottom: 14, lineHeight: 1.2 }}>
            Empowering Creators in the<br />Digital Economy
          </h2>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, maxWidth: 600 }}>
            We believe every creator deserves fair compensation. Our smart contract technology ensures artists receive royalties on every secondary sale — forever. We've paid out over $140M in creator royalties since launch.
          </p>
        </motion.div>

        {/* Team */}
        <div style={{ marginBottom: 60 }}>
          <h2 style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 800, fontSize: 26, color: '#fff', marginBottom: 6 }}>Meet the Team</h2>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 24 }}>The people building the future of digital art</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { role: 'CEO & Co-Founder', name: 'Alex Johnson', idx: 0 },
              { role: 'CTO & Co-Founder', name: 'Maya Rodriguez', idx: 1 },
              { role: 'Head of Design', name: 'Sam Park', idx: 2 },
              { role: 'Head of Growth', name: 'Priya Mehta', idx: 3 },
            ].map(({ role, name, idx }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                style={{
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)',
                  borderRadius: 14, padding: 20, textAlign: 'center',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                  <ArtistAvatar index={idx} />
                </div>
                <div style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 700, fontSize: 14, color: '#fff', marginBottom: 4 }}>{name}</div>
                <div style={{ fontSize: 11, color: '#a855f7', fontWeight: 500 }}>{role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
