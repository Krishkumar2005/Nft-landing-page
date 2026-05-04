import { useState, useEffect } from 'react'

export default function Countdown({ initialH = 8, initialM = 51, initialS = 16 }) {
  const [time, setTime] = useState({ h: initialH, m: initialM, s: initialS })

  useEffect(() => {
    const id = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev
        s--
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) { h = 0; m = 0; s = 0 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(id)
  }, [])

  const pad = n => String(n).padStart(2, '0')

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {[
        { val: pad(time.h), label: 'Hr' },
        { val: pad(time.m), label: 'Min' },
        { val: pad(time.s), label: 'Sec' },
      ].map(({ val, label }, i) => (
        <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {i > 0 && <span className="colon">:</span>}
          <div className="timer-box">
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', fontFamily: 'Urbanist, sans-serif', lineHeight: 1 }}>{val}</div>
            <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', marginTop: 3, fontWeight: 500 }}>{label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
