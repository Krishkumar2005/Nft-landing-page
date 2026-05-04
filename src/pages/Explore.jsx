import { motion } from 'framer-motion'
import { useState } from 'react'
import { Heart, Search } from 'lucide-react'
import { TrendingArt, ArtistAvatar } from '../components/ArtAssets'

const ALL_NFTS = [
  { id: 1, name: 'Cosmic Void #01', artist: 'CosmicArt', price: '2.4 ETH', likes: 342, artIndex: 3 },
  { id: 2, name: 'Red Mask', artist: 'ShadowForm', price: '1.8 ETH', likes: 218, artIndex: 4 },
  { id: 3, name: 'White Sphere', artist: 'PureShape', price: '0.9 ETH', likes: 154, artIndex: 0 },
  { id: 4, name: 'Dark Matter', artist: 'Blackhole', price: '3.2 ETH', likes: 421, artIndex: 2 },
  { id: 5, name: 'Golden Flower', artist: 'NaturArt', price: '1.4 ETH', likes: 189, artIndex: 3 },
  { id: 6, name: 'Alien Bust', artist: 'FutureFace', price: '2.0 ETH', likes: 276, artIndex: 1 },
  { id: 7, name: 'Smooth Jet', artist: 'VoidWalker', price: '0.75 ETH', likes: 98, artIndex: 5 },
  { id: 8, name: 'Plasma Ring', artist: 'RingMaster', price: '1.6 ETH', likes: 203, artIndex: 2 },
]

export default function Explore() {
  const [liked, setLiked] = useState({})

  return (
    <div style={{ background: '#0d0d14', minHeight: '100vh', paddingTop: 80 }}>
      {/* Header */}
      <div style={{
        padding: '50px 0 36px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(88,28,220,0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="tag-label" style={{ marginBottom: 14 }}>Discover</div>
          <h1 style={{
            fontFamily: 'Urbanist, sans-serif', fontWeight: 900, fontSize: 44,
            color: '#fff', marginBottom: 12, letterSpacing: '-1px',
          }}>
            Explore <span style={{ background: 'linear-gradient(90deg,#a855f7,#7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>All NFTs</span>
          </h1>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.4)', maxWidth: 400, margin: '0 auto' }}>
            Browse thousands of rare digital artworks from the world's best creators
          </p>

          {/* Search bar */}
          <div style={{
            maxWidth: 400, margin: '24px auto 0',
            display: 'flex', alignItems: 'center', gap: 10,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 10, padding: '10px 16px',
          }}>
            <Search size={15} color="rgba(255,255,255,0.3)" />
            <input
              placeholder="Search NFTs, artists..."
              style={{
                background: 'none', border: 'none', outline: 'none',
                color: '#fff', fontSize: 13, flex: 1,
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
          {ALL_NFTS.map((nft, i) => (
            <motion.div
              key={nft.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 14,
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'all 0.25s',
              }}
              whileHover={{ y: -6, borderColor: 'rgba(124,58,237,0.4)' }}
            >
              {/* Art */}
              <div style={{ position: 'relative' }}>
                <TrendingArt index={nft.artIndex} />
                <button
                  onClick={() => setLiked(p => ({ ...p, [nft.id]: !p[nft.id] }))}
                  style={{
                    position: 'absolute', top: 10, right: 10,
                    background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 6, padding: '5px 8px',
                    display: 'flex', alignItems: 'center', gap: 4,
                    cursor: 'pointer',
                  }}
                >
                  <Heart size={12} fill={liked[nft.id] ? '#a855f7' : 'none'} color={liked[nft.id] ? '#a855f7' : 'rgba(255,255,255,0.6)'} />
                  <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>{nft.likes}</span>
                </button>
              </div>

              {/* Info */}
              <div style={{ padding: '14px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <ArtistAvatar index={i % 4} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', fontFamily: 'Urbanist, sans-serif' }}>{nft.name}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>by {nft.artist}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>Current Bid</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: '#a855f7', fontFamily: 'Urbanist, sans-serif' }}>{nft.price}</div>
                  </div>
                  <button className="btn-purple-sm">Place Bid</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
