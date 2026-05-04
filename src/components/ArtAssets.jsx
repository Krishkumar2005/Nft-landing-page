/* NFT artwork placeholder images using CSS/SVG */

export function HeroArtCard() {
  return (
    <div style={{
      width: '100%',
      aspectRatio: '1/1.1',
      borderRadius: 16,
      background: 'linear-gradient(135deg, #1e0a3c 0%, #2d1060 100%)',
      border: '1px solid rgba(124,58,237,0.3)',
      overflow: 'hidden',
      position: 'relative',
      boxShadow: '0 20px 60px rgba(100,30,180,0.4)',
    }}>
      <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        {/* Abstract colorful geometric art like the screenshot */}
        <defs>
          <radialGradient id="h1" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="100%" stopColor="#7c3aed" />
          </radialGradient>
          <radialGradient id="h2" cx="70%" cy="70%" r="50%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#3b82f6" />
          </radialGradient>
          <radialGradient id="h3" cx="30%" cy="60%" r="40%">
            <stop offset="0%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
        </defs>
        {/* Background */}
        <rect width="200" height="220" fill="#1a0840" />
        {/* Abstract shapes */}
        <polygon points="80,20 160,40 140,120 60,100" fill="url(#h1)" opacity="0.9" />
        <circle cx="130" cy="80" r="50" fill="url(#h2)" opacity="0.7" />
        <polygon points="40,80 100,60 120,140 30,160" fill="url(#h3)" opacity="0.75" />
        <polygon points="100,40 180,70 160,160 70,130" fill="#ec4899" opacity="0.5" />
        <circle cx="70" cy="140" r="35" fill="#a855f7" opacity="0.6" />
        <rect x="120" y="130" width="50" height="50" rx="8" fill="#3b82f6" opacity="0.55" transform="rotate(20 145 155)" />
        {/* Highlight */}
        <circle cx="100" cy="90" r="15" fill="rgba(255,255,255,0.15)" />
      </svg>
      {/* Card label */}
      <div style={{
        position: 'absolute', bottom: 14, left: 14, right: 14,
        background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
        borderRadius: 8, padding: '8px 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', fontFamily: 'Urbanist, sans-serif' }}>Abstract #142</span>
        <span style={{ fontSize: 10, color: '#a855f7', fontWeight: 600 }}>1.2 ETH</span>
      </div>
    </div>
  )
}

export function SmallArtCard({ variant = 0 }) {
  const variants = [
    { bg: '#0d1b3e', shapes: 'blue', title: 'Deep Ocean' },
    { bg: '#2a0a0a', shapes: 'red', title: 'Fire Storm' },
    { bg: '#0a1a0a', shapes: 'green', title: 'Nature Flow' },
    { bg: '#1a0a2e', shapes: 'purple', title: 'Cosmic Void' },
  ]
  const v = variants[variant % variants.length]

  const colorMap = {
    blue: ['#3b82f6', '#60a5fa', '#1d4ed8'],
    red: ['#ef4444', '#f87171', '#dc2626'],
    green: ['#22c55e', '#4ade80', '#16a34a'],
    purple: ['#a855f7', '#c084fc', '#7c3aed'],
  }
  const [c1, c2, c3] = colorMap[v.shapes]

  return (
    <div style={{ width: '100%', aspectRatio: '1/0.8', borderRadius: 10, overflow: 'hidden', background: v.bg, position: 'relative' }}>
      <svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <rect width="160" height="120" fill={v.bg} />
        <circle cx="80" cy="60" r="50" fill={c1} opacity="0.6" />
        <polygon points="40,20 130,30 110,100 20,90" fill={c2} opacity="0.5" />
        <circle cx="110" cy="40" r="30" fill={c3} opacity="0.7" />
        <rect x="20" y="70" width="60" height="40" rx="6" fill={c1} opacity="0.4" transform="rotate(-10 50 90)" />
      </svg>
    </div>
  )
}

export function BitcoinArtwork() {
  return (
    <div style={{ width: '100%', aspectRatio: '1/1', borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id="planet" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="40%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#1e0a3c" />
          </radialGradient>
        </defs>
        <rect width="180" height="180" fill="#0d0520" />
        {/* Stars */}
        {[...Array(30)].map((_, i) => (
          <circle key={i} cx={Math.sin(i * 137) * 80 + 90} cy={Math.cos(i * 97) * 80 + 90} r="0.8" fill="white" opacity={0.3 + (i % 5) * 0.1} />
        ))}
        {/* Planet */}
        <circle cx="90" cy="90" r="65" fill="url(#planet)" />
        {/* Planet ring */}
        <ellipse cx="90" cy="90" rx="85" ry="22" fill="none" stroke="rgba(196,132,252,0.4)" strokeWidth="8" />
        {/* Craters */}
        <circle cx="70" cy="75" r="10" fill="rgba(0,0,0,0.25)" />
        <circle cx="105" cy="95" r="7" fill="rgba(0,0,0,0.2)" />
        <circle cx="80" cy="110" r="5" fill="rgba(0,0,0,0.18)" />
        {/* Highlight */}
        <circle cx="72" cy="68" r="18" fill="rgba(255,255,255,0.1)" />
      </svg>
    </div>
  )
}

export function TrendingArt({ index }) {
  const arts = [
    // Ethereum-style: white/grey pills
    <svg key={0} viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="180" height="140" fill="#1a1a2e" />
      <ellipse cx="90" cy="70" rx="35" ry="50" fill="#e2e8f0" opacity="0.9" />
      <ellipse cx="90" cy="70" rx="28" ry="40" fill="#f8fafc" opacity="0.95" />
      <ellipse cx="90" cy="85" rx="35" ry="20" fill="rgba(200,200,220,0.4)" />
      <ellipse cx="55" cy="65" rx="22" ry="30" fill="#cbd5e1" opacity="0.8" transform="rotate(-15 55 65)" />
      <ellipse cx="125" cy="75" rx="18" ry="26" fill="#94a3b8" opacity="0.7" transform="rotate(10 125 75)" />
    </svg>,
    // Human portrait / bust
    <svg key={1} viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="180" height="140" fill="#0f0518" />
      <radialGradient id="fg1" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#581c87" />
        <stop offset="100%" stopColor="#1e0533" />
      </radialGradient>
      {/* Silhouette of face/bust */}
      <ellipse cx="90" cy="55" rx="28" ry="32" fill="#4a1770" opacity="0.9" />
      <rect x="65" y="80" width="50" height="50" rx="5" fill="#3b0f5a" opacity="0.85" />
      <ellipse cx="90" cy="50" rx="20" ry="24" fill="#6d28d9" opacity="0.7" />
      <circle cx="82" cy="50" r="5" fill="#1e0533" />
      <circle cx="98" cy="50" r="5" fill="#1e0533" />
      <path d="M 82 64 Q 90 70 98 64" stroke="#1e0533" strokeWidth="2" fill="none" />
      {/* Glow */}
      <circle cx="90" cy="50" r="35" fill="rgba(139,92,246,0.08)" />
    </svg>,
    // Black sphere
    <svg key={2} viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="180" height="140" fill="#050510" />
      <defs>
        <radialGradient id="sphere" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#1e1e2e" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
      </defs>
      <circle cx="90" cy="70" r="55" fill="url(#sphere)" />
      <circle cx="72" cy="55" r="12" fill="rgba(255,255,255,0.06)" />
      {/* Spikes/protrusions */}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a, i) => (
        <line key={i}
          x1={90 + Math.cos(a * Math.PI / 180) * 52}
          y1={70 + Math.sin(a * Math.PI / 180) * 52}
          x2={90 + Math.cos(a * Math.PI / 180) * 65}
          y2={70 + Math.sin(a * Math.PI / 180) * 65}
          stroke="rgba(139,92,246,0.6)" strokeWidth="1.5"
        />
      ))}
    </svg>,
    // Flower/plant organic
    <svg key={3} viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="180" height="140" fill="#0a0f05" />
      <defs>
        <radialGradient id="flower" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#c2a060" />
          <stop offset="100%" stopColor="#78450a" />
        </radialGradient>
      </defs>
      {/* Stem */}
      <path d="M90 130 Q 80 90 90 60" stroke="#2d5a1b" strokeWidth="4" fill="none" />
      {/* Leaves */}
      <ellipse cx="75" cy="95" rx="20" ry="10" fill="#3a7d24" opacity="0.9" transform="rotate(-30 75 95)" />
      <ellipse cx="108" cy="85" rx="18" ry="9" fill="#4a9030" opacity="0.85" transform="rotate(25 108 85)" />
      {/* Flower head */}
      {[0,45,90,135,180,225,270,315].map((a, i) => (
        <ellipse key={i}
          cx={90 + Math.cos(a * Math.PI / 180) * 22}
          cy={55 + Math.sin(a * Math.PI / 180) * 22}
          rx="14" ry="8"
          fill="url(#flower)"
          transform={`rotate(${a} ${90 + Math.cos(a * Math.PI / 180) * 22} ${55 + Math.sin(a * Math.PI / 180) * 22})`}
          opacity="0.9"
        />
      ))}
      <circle cx="90" cy="55" r="16" fill="#d4a017" />
      <circle cx="90" cy="55" r="10" fill="#f59e0b" />
    </svg>,
    // Red alien/mask face
    <svg key={4} viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="180" height="140" fill="#0f0505" />
      <defs>
        <radialGradient id="face" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="60%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </radialGradient>
      </defs>
      {/* Face */}
      <ellipse cx="90" cy="72" rx="42" ry="50" fill="url(#face)" />
      {/* Eyes - dark hollow */}
      <ellipse cx="76" cy="60" rx="10" ry="14" fill="#1a0000" />
      <ellipse cx="104" cy="60" rx="10" ry="14" fill="#1a0000" />
      {/* Eye glow */}
      <ellipse cx="76" cy="60" rx="5" ry="7" fill="#ff4444" opacity="0.6" />
      <ellipse cx="104" cy="60" rx="5" ry="7" fill="#ff4444" opacity="0.6" />
      {/* Mouth */}
      <path d="M 72 90 Q 90 105 108 90" stroke="#1a0000" strokeWidth="3" fill="none" />
      {/* Highlight */}
      <ellipse cx="78" cy="55" rx="8" ry="5" fill="rgba(255,255,255,0.12)" />
    </svg>,
    // Sleek black object / mouse-like
    <svg key={5} viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <rect width="180" height="140" fill="#050510" />
      <defs>
        <linearGradient id="sleek" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4c1d95" />
          <stop offset="50%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
        <radialGradient id="sleekH" cx="30%" cy="25%" r="50%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.2)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <ellipse cx="90" cy="80" rx="65" ry="42" fill="url(#sleek)" />
      <ellipse cx="90" cy="80" rx="65" ry="42" fill="url(#sleekH)" />
      <ellipse cx="90" cy="80" rx="65" ry="42" fill="none" stroke="rgba(139,92,246,0.4)" strokeWidth="1" />
      {/* Reflection */}
      <ellipse cx="72" cy="68" rx="20" ry="12" fill="rgba(255,255,255,0.06)" transform="rotate(-15 72 68)" />
    </svg>,
  ]
  return arts[index % arts.length]
}

export function ArtistAvatar({ index }) {
  const colors = [
    ['#7c3aed', '#a855f7'],
    ['#2563eb', '#60a5fa'],
    ['#db2777', '#f472b6'],
    ['#d97706', '#fbbf24'],
  ]
  const initials = ['PT', 'CL', 'JA', 'ER']
  const [c1, c2] = colors[index % colors.length]
  return (
    <div style={{
      width: 52, height: 52, borderRadius: '50%',
      background: `linear-gradient(135deg, ${c1}, ${c2})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 14, fontWeight: 700, color: '#fff',
      fontFamily: 'Urbanist, sans-serif',
      border: '2px solid rgba(124,58,237,0.6)',
      flexShrink: 0,
    }}>
      {initials[index % initials.length]}
    </div>
  )
}

export function CommunityArt() {
  return (
    <div style={{ width: '100%', aspectRatio: '1/0.7', borderRadius: 12, overflow: 'hidden' }}>
      <svg viewBox="0 0 260 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="comm" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>
        <rect width="260" height="180" fill="#0d1b3e" />
        <rect x="0" y="0" width="260" height="180" fill="url(#comm)" opacity="0.7" />
        {/* Abstract wave pattern */}
        <path d="M0 120 Q65 80 130 100 Q195 120 260 80 L260 180 L0 180Z" fill="rgba(255,255,255,0.08)" />
        <path d="M0 140 Q65 100 130 120 Q195 140 260 100 L260 180 L0 180Z" fill="rgba(255,255,255,0.05)" />
        {/* Geometric shapes */}
        <polygon points="80,30 160,50 140,120 40,110" fill="rgba(255,255,255,0.12)" />
        <circle cx="180" cy="50" r="35" fill="rgba(255,255,255,0.08)" />
      </svg>
    </div>
  )
}
