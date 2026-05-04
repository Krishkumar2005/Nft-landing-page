import { motion } from 'framer-motion'
import { useState } from 'react'
import { ChevronRight, Heart, Eye } from 'lucide-react'
import {
  HeroArtCard, BitcoinArtwork, TrendingArt, ArtistAvatar, CommunityArt, SmallArtCard
} from '../components/ArtAssets'
import Countdown from '../components/Countdown'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  })
}

const TRENDING = [
  { id: 1, name: 'Ethereum', artist: 'ArtistName', price: '0.85 ETH', likes: 142, artIndex: 0 },
  { id: 2, name: 'Flower Gold', artist: 'ForeverGold', price: '1.20 ETH', likes: 98, artIndex: 3 },
  { id: 3, name: 'Future Portrait', artist: 'FutureArtist', price: '2.10 ETH', likes: 231, artIndex: 1 },
  { id: 4, name: 'White Matter', artist: 'WhiteMatter', price: '0.60 ETH', likes: 74, artIndex: 4 },
  { id: 5, name: 'Mika Waves', artist: 'MikaArtist', price: '1.80 ETH', likes: 186, artIndex: 5 },
  { id: 6, name: 'Micro World', artist: 'MicroWorld', price: '0.95 ETH', likes: 119, artIndex: 2 },
]

const ARTISTS = [
  { name: 'PerrotFelicia', label: 'PerrotFelicia', idx: 0 },
  { name: 'ColomBran', label: 'ColomBran', idx: 1 },
  { name: 'Jemen Amanda', label: 'Jemen Amanda', idx: 2 },
  { name: 'Era Walker', label: 'Era Walker', idx: 3 },
]

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', 'Art', 'Music', 'Domain Names', 'Photography']

  return (
    <div style={{ background: '#0d0d14' }}>

      {/* ======================== HERO ======================== */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: 80,
      }}>
        {/* Purple glow background */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 70% 80% at 80% 50%, rgba(88,28,220,0.45) 0%, rgba(60,10,120,0.3) 40%, transparent 75%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          top: '10%', right: '5%',
          width: 500, height: 500,
          background: 'radial-gradient(circle, rgba(120,40,200,0.35) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>

            {/* Left: Text */}
            <div>
              <motion.h1
                variants={fadeUp} initial="hidden" animate="show" custom={0}
                style={{
                  fontFamily: 'Urbanist, sans-serif',
                  fontWeight: 900,
                  fontSize: 'clamp(36px, 5vw, 58px)',
                  lineHeight: 1.05,
                  color: '#fff',
                  letterSpacing: '-1px',
                  marginBottom: 20,
                }}
              >
                Discover Rare<br />
                Collections Of<br />
                <span style={{ background: 'linear-gradient(90deg, #a855f7, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Art &amp; NFTs
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp} initial="hidden" animate="show" custom={1}
                style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: 28, maxWidth: 340 }}
              >
                The world's largest digital marketplace for crypto collectibles and non-fungible tokens. Buy, sell, and discover exclusive digital assets.
              </motion.p>

              <motion.div
                variants={fadeUp} initial="hidden" animate="show" custom={2}
                style={{ display: 'flex', gap: 12, marginBottom: 44, flexWrap: 'wrap' }}
              >
                <button className="btn-purple" style={{ fontSize: 13, padding: '11px 26px' }}>
                  Explore Now
                </button>
                <button style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#fff',
                  fontSize: 13,
                  padding: '11px 24px',
                  borderRadius: 6,
                  cursor: 'pointer',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'border-color 0.2s',
                }}>
                  Create NFT <ChevronRight size={14} />
                </button>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeUp} initial="hidden" animate="show" custom={3}
                style={{ display: 'flex', gap: 36 }}
              >
                {[
                  { val: '23k+', label: 'Artwork' },
                  { val: '20k+', label: 'Artist' },
                  { val: '10k+', label: 'Auction' },
                ].map(({ val, label }) => (
                  <div key={label}>
                    <div style={{
                      fontFamily: 'Urbanist, sans-serif',
                      fontWeight: 800,
                      fontSize: 22,
                      color: '#fff',
                    }}>{val}</div>
                    <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Art cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <HeroArtCard />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 28 }}>
                {/* Second card - blue abstract */}
                <div style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(124,58,237,0.25)',
                  boxShadow: '0 12px 40px rgba(80,20,160,0.35)',
                }}>
                  <SmallArtCard variant={0} />
                </div>
                <div style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(124,58,237,0.2)',
                }}>
                  <SmallArtCard variant={2} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ======================== BITCOIN ART WORK (Featured Auction) ======================== */}
      <section style={{ padding: '60px 0', background: '#0d0d14', position: 'relative' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.6fr',
              gap: 40,
              alignItems: 'center',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: 20,
              padding: '36px 40px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Subtle glow */}
            <div style={{
              position: 'absolute', top: '-50%', right: '-10%',
              width: 400, height: 400,
              background: 'radial-gradient(circle, rgba(88,28,220,0.15) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            {/* Artwork */}
            <div style={{ width: 180, height: 180, margin: '0 auto' }}>
              <BitcoinArtwork />
            </div>

            {/* Info */}
            <div>
              <div style={{ marginBottom: 6 }}>
                <span className="tag-label">Digital Art</span>
              </div>
              <h2 style={{
                fontFamily: 'Urbanist, sans-serif',
                fontWeight: 800,
                fontSize: 32,
                color: '#fff',
                marginBottom: 6,
                lineHeight: 1.15,
              }}>
                Bitcoin<br />Art Work
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>Current Bid</div>
                  <div style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 800, fontSize: 16, color: '#a855f7' }}>1.02 ETH</div>
                </div>
                <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.08)' }} />
                <div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 6 }}>Auction Ends In</div>
                  <Countdown initialH={8} initialM={51} initialS={16} />
                </div>
              </div>
              <button className="btn-purple" style={{ padding: '10px 28px' }}>
                View Art Work
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================== TRENDING THIS WEEK ======================== */}
      <section style={{ padding: '60px 0', position: 'relative', background: '#0d0d14' }}>
        {/* Bottom purple glow */}
        <div className="section-glow" />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          {/* Section header */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
            <div>
              <h2 style={{
                fontFamily: 'Urbanist, sans-serif',
                fontWeight: 800,
                fontSize: 26,
                color: '#fff',
                marginBottom: 4,
              }}>Trending This Week</h2>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                Don't miss out on the top trending NFTs this week
              </p>
            </div>
          </div>

          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  padding: '6px 16px',
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: activeFilter === f ? '#7c3aed' : 'rgba(255,255,255,0.05)',
                  color: activeFilter === f ? '#fff' : 'rgba(255,255,255,0.45)',
                  border: activeFilter === f ? 'none' : '1px solid rgba(255,255,255,0.06)',
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Trending grid — 2 columns: labels + artwork pairs like screenshot */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, overflow: 'hidden' }}>
            {TRENDING.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className="nft-card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 20px',
                  borderBottom: i < TRENDING.length - 2 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  borderRight: i % 2 === 0 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
              >
                {/* Rank */}
                <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.2)', width: 20, textAlign: 'center', flexShrink: 0 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Art thumbnail */}
                <div style={{ width: 56, height: 46, borderRadius: 8, overflow: 'hidden', flexShrink: 0 }}>
                  <TrendingArt index={item.artIndex} />
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 2, fontFamily: 'Urbanist, sans-serif', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{item.artist}</div>
                </div>

                {/* Price + likes */}
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#a855f7', fontFamily: 'Urbanist, sans-serif' }}>{item.price}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', marginTop: 2 }}>
                    <Heart size={10} color="rgba(255,255,255,0.3)" />
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{item.likes}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Discover More button */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
            <button className="btn-purple-sm" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              Discover More <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </section>

      {/* ======================== POPULAR ARTISTS ======================== */}
      <section style={{ padding: '60px 0', background: '#0d0d14', position: 'relative', overflow: 'hidden' }}>
        {/* Left purple glow */}
        <div style={{
          position: 'absolute', bottom: -80, left: -80,
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(88,28,220,0.25) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }} />

        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
            <h2 style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 800, fontSize: 26, color: '#fff' }}>
              Popular Artists
            </h2>
            <button className="btn-purple-sm">See All</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {ARTISTS.map(({ name, label, idx }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 14,
                  padding: '20px 16px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.25s',
                }}
                whileHover={{ y: -4, borderColor: 'rgba(124,58,237,0.4)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                  <ArtistAvatar index={idx} />
                </div>
                <div style={{ fontFamily: 'Urbanist, sans-serif', fontWeight: 700, fontSize: 13, color: '#fff', marginBottom: 4 }}>
                  {label}
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
                  {[42, 38, 61, 29][i]}k followers
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 10 }}>
                  <Eye size={11} color="rgba(255,255,255,0.3)" />
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>{[128, 94, 215, 76][i]} NFTs</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== COMMUNITY / JOIN BANNER ======================== */}
      <section style={{ padding: '60px 0', background: '#0d0d14' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: 0,
              borderRadius: 20,
              overflow: 'hidden',
              border: '1px solid rgba(124,58,237,0.2)',
              minHeight: 220,
            }}
          >
            {/* Left - art */}
            <div style={{ position: 'relative' }}>
              <CommunityArt />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(90deg, transparent 60%, #1a0640 100%)',
              }} />
            </div>

            {/* Right - text */}
            <div style={{
              background: 'linear-gradient(135deg, #1a0640 0%, #0f0320 100%)',
              padding: '36px 32px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', top: -40, right: -40,
                width: 200, height: 200,
                background: 'radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} />

              <h3 style={{
                fontFamily: 'Urbanist, sans-serif',
                fontWeight: 800,
                fontSize: 22,
                color: '#fff',
                lineHeight: 1.2,
                marginBottom: 10,
              }}>
                Join The Community<br />
                And Get The Ideal NFT<br />
                Collection
              </h3>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginBottom: 20, lineHeight: 1.6 }}>
                Be part of the fastest growing NFT community. Access exclusive drops, artist collaborations, and early access to new collections.
              </p>
              <div>
                <button className="btn-purple" style={{ padding: '10px 24px' }}>
                  Join Community
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
