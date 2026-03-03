import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

// Animated butterfly SVG
const Butterfly = ({ style }) => (
  <svg viewBox="0 0 40 28" style={{ ...style, overflow: 'visible' }}>
    <ellipse cx="10" cy="10" rx="10" ry="7" fill="#f97316" opacity="0.85" />
    <ellipse cx="10" cy="20" rx="7" ry="5" fill="#fb923c" opacity="0.75" />
    <ellipse cx="30" cy="10" rx="10" ry="7" fill="#f97316" opacity="0.85" />
    <ellipse cx="30" cy="20" rx="7" ry="5" fill="#fb923c" opacity="0.75" />
    <ellipse cx="10" cy="10" rx="4" ry="3" fill="#fbbf24" opacity="0.5" />
    <ellipse cx="30" cy="10" rx="4" ry="3" fill="#fbbf24" opacity="0.5" />
    <line x1="20" y1="2" x2="20" y2="26" stroke="#78350f" strokeWidth="1.2" />
    <path d="M20 4 Q16 0 13 2" stroke="#78350f" strokeWidth="1" fill="none" />
    <path d="M20 4 Q24 0 27 2" stroke="#78350f" strokeWidth="1" fill="none" />
  </svg>
);

// Leaf SVG
const Leaf = ({ style, color = '#4ade80' }) => (
  <svg viewBox="0 0 30 40" style={style}>
    <path d="M15 38 C15 38 2 28 2 15 C2 6 8 1 15 1 C22 1 28 6 28 15 C28 28 15 38 15 38Z" fill={color} opacity="0.9" />
    <path d="M15 38 L15 10" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
    <path d="M15 20 Q10 16 7 13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" fill="none" />
    <path d="M15 20 Q20 16 23 13" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" fill="none" />
  </svg>
);

// Bird SVG
const Bird = ({ style }) => (
  <svg viewBox="0 0 30 16" style={style}>
    <path d="M15 8 Q8 2 2 4" stroke="#374151" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M15 8 Q22 2 28 4" stroke="#374151" strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

export default function Login() {
  const navigate = useNavigate();
  const [formData, setData] = useState({ email: '', password: '' });
  const [focused, setFocused] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => setMounted(true), 80);
  }, []);

  const handleChange = e => setData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const response = await fetch('http://localhost:8080/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    console.log(data);
    if (response.ok) { localStorage.setItem('token', data.token); navigate('/dashboard'); }
    else alert(data.message);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,400&family=Lato:wght@300;400&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { overflow: hidden; }

        :root {
          --green-deep: #14532d;
          --green-mid: #166534;
          --green-light: #4ade80;
          --cream: #fefce8;
          --brown: #92400e;
          --brown-light: #d97706;
          --soil: #78350f;
          --mist: rgba(255,255,255,0.6);
        }

        .nature-root {
          position: fixed; inset: 0;
          display: flex; align-items: center; justify-content: center;
          background: linear-gradient(
            180deg,
            #dbeafe 0%,
            #e0f2fe 18%,
            #d1fae5 40%,
            #a7f3d0 65%,
            #6ee7b7 85%,
            #34d399 100%
          );
          font-family: 'Lato', sans-serif;
          overflow: hidden;
        }

        /* === SCENE ELEMENTS === */

        /* Sun glow */
        .sun {
          position: absolute;
          top: -60px; right: 10%;
          width: 180px; height: 180px;
          background: radial-gradient(circle, #fef08a 0%, #fde68a 40%, transparent 70%);
          border-radius: 50%;
          animation: sunGlow 5s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes sunGlow {
          0%,100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.08); opacity: 1; }
        }

        /* Rolling hills */
        .hills {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 55%;
          pointer-events: none;
        }
        .hill {
          position: absolute;
          border-radius: 50% 50% 0 0;
        }
        .hill1 {
          width: 70%; height: 320px;
          bottom: 0; left: -10%;
          background: linear-gradient(180deg, #16a34a 0%, #15803d 100%);
        }
        .hill2 {
          width: 60%; height: 260px;
          bottom: 0; right: -8%;
          background: linear-gradient(180deg, #22c55e 0%, #16a34a 100%);
        }
        .hill3 {
          width: 45%; height: 200px;
          bottom: 0; left: 30%;
          background: linear-gradient(180deg, #4ade80 0%, #22c55e 100%);
        }

        /* Ground strip */
        .ground {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 90px;
          background: linear-gradient(180deg, #15803d 0%, #14532d 100%);
        }

        /* Mist / fog at base */
        .mist {
          position: absolute;
          bottom: 60px; left: 0; right: 0;
          height: 80px;
          background: linear-gradient(180deg, transparent, rgba(255,255,255,0.25));
          pointer-events: none;
        }

        /* Trees */
        .tree {
          position: absolute;
          bottom: 0;
          display: flex; flex-direction: column; align-items: center;
        }
        .tree-crown {
          border-radius: 50% 50% 40% 40%;
          position: relative;
        }
        .tree-trunk {
          background: #92400e;
          border-radius: 2px;
        }

        /* Floating leaves */
        .floating-leaf {
          position: absolute;
          animation: leafFall linear infinite;
          pointer-events: none;
        }
        @keyframes leafFall {
          0% { transform: translateY(-60px) rotate(0deg) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 0.8; }
          100% { transform: translateY(100vh) rotate(360deg) translateX(80px); opacity: 0; }
        }

        /* Birds */
        .bird {
          position: absolute;
          animation: birdFly linear infinite;
          pointer-events: none;
        }
        @keyframes birdFly {
          0% { transform: translateX(-80px) translateY(0); }
          25% { transform: translateX(25vw) translateY(-20px); }
          50% { transform: translateX(50vw) translateY(10px); }
          75% { transform: translateX(75vw) translateY(-10px); }
          100% { transform: translateX(110vw) translateY(5px); }
        }

        /* Butterflies */
        .butterfly {
          position: absolute;
          animation: butterflyFloat ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes butterflyFloat {
          0%,100% { transform: translate(0, 0) rotate(-5deg); }
          25% { transform: translate(30px, -25px) rotate(5deg); }
          50% { transform: translate(60px, 5px) rotate(-3deg); }
          75% { transform: translate(20px, -15px) rotate(8deg); }
        }
        @keyframes wingFlap {
          0%,100% { transform: scaleX(1); }
          50% { transform: scaleX(0.3); }
        }

        /* Flowers */
        .flower {
          position: absolute;
          bottom: 0;
          display: flex; flex-direction: column; align-items: center;
        }
        .flower-head {
          border-radius: 50%;
          position: relative;
        }
        .flower-stem {
          background: #16a34a;
          border-radius: 2px;
        }

        /* Grass blades */
        .grass-patch {
          position: absolute;
          bottom: 0;
          display: flex; gap: 2px; align-items: flex-end;
        }
        .blade {
          background: #22c55e;
          border-radius: 50% 50% 0 0;
          transform-origin: bottom center;
          animation: sway ease-in-out infinite;
        }
        @keyframes sway {
          0%,100% { transform: rotate(-6deg); }
          50% { transform: rotate(6deg); }
        }

        /* === SIGN IN BOX === */
        .login-center {
          position: relative; z-index: 20;
          display: flex; align-items: center; justify-content: center;
          width: 100%; height: 100%;
          position: fixed; inset: 0;
          pointer-events: none;
        }

        .login-card {
          pointer-events: all;
          width: 400px;
          background: rgba(255, 253, 240, 0.88);
          backdrop-filter: blur(18px);
          border-radius: 24px;
          border: 1.5px solid rgba(255,255,255,0.7);
          box-shadow:
            0 32px 80px rgba(20, 83, 45, 0.22),
            0 8px 24px rgba(20, 83, 45, 0.12),
            inset 0 1px 0 rgba(255,255,255,0.9);
          padding: 44px 40px 40px;
          opacity: ${mounted ? 1 : 0};
          transform: ${mounted ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.97)'};
          transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1);
        }

        /* leaf decorations on card corners */
        .card-leaf-tl {
          position: absolute; top: -18px; left: 18px;
          animation: leafSway 3s ease-in-out infinite;
          transform-origin: bottom center;
        }
        .card-leaf-tr {
          position: absolute; top: -14px; right: 22px;
          animation: leafSway 3.5s ease-in-out infinite 0.5s;
          transform-origin: bottom center;
        }
        @keyframes leafSway {
          0%,100% { transform: rotate(-10deg); }
          50% { transform: rotate(10deg); }
        }

        .leaf-divider {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 28px;
        }
        .divider-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, transparent, #86efac, transparent);
        }
        .divider-dot {
          width: 6px; height: 6px;
          background: #22c55e;
          border-radius: 50%;
        }

        .greeting {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          font-size: 13px;
          color: #16a34a;
          letter-spacing: 0.5px;
          margin-bottom: 4px;
          opacity: 0.85;
        }

        .title {
          font-family: 'Playfair Display', serif;
          font-size: 34px;
          font-weight: 700;
          color: #14532d;
          line-height: 1.1;
          margin-bottom: 28px;
          letter-spacing: -0.5px;
        }
        .title span {
          color: #16a34a;
        }

        .field-group {
          margin-bottom: 18px;
        }

        .field-label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #166534;
          margin-bottom: 7px;
        }

        .field-wrap {
          position: relative;
        }

        .field-icon {
          position: absolute;
          left: 14px; top: 50%;
          transform: translateY(-50%);
          font-size: 16px;
          pointer-events: none;
        }

        .nature-input {
          width: 100%;
          padding: 13px 14px 13px 42px;
          background: rgba(255,255,255,0.7);
          border: 1.5px solid rgba(134,239,172,0.5);
          border-radius: 12px;
          font-family: 'Lato', sans-serif;
          font-size: 15px;
          color: #14532d;
          outline: none;
          transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
        }
        .nature-input:focus {
          border-color: #22c55e;
          background: rgba(255,255,255,0.95);
          box-shadow: 0 0 0 3px rgba(74,222,128,0.2), 0 2px 8px rgba(20,83,45,0.08);
        }
        .nature-input::placeholder {
          color: #a7f3d0;
          font-weight: 300;
        }

        .submit-btn {
          width: 100%;
          margin-top: 10px;
          padding: 15px;
          background: linear-gradient(135deg, #22c55e 0%, #16a34a 60%, #14532d 100%);
          border: none;
          border-radius: 14px;
          color: white;
          font-family: 'Lato', sans-serif;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(22,163,74,0.4), 0 2px 6px rgba(20,83,45,0.2);
          transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
        }
        .submit-btn::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%);
          border-radius: inherit;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 28px rgba(22,163,74,0.5), 0 4px 10px rgba(20,83,45,0.2);
          filter: brightness(1.05);
        }
        .submit-btn:active {
          transform: translateY(0);
          box-shadow: 0 4px 12px rgba(22,163,74,0.35);
        }
        .btn-leaf { margin-left: 8px; }

        .footer-note {
          margin-top: 20px;
          text-align: center;
          font-size: 12px;
          color: #6b7280;
          font-weight: 300;
          letter-spacing: 0.3px;
        }
        .footer-note a {
          color: #16a34a;
          text-decoration: none;
          font-weight: 400;
        }
      `}</style>

      <div className="nature-root">
        {/* Sun */}
        <div className="sun" />

        {/* Birds */}
        {[
          { top: '12%', delay: '0s', dur: '18s', scale: 1 },
          { top: '18%', delay: '-7s', dur: '22s', scale: 0.7 },
          { top: '8%', delay: '-13s', dur: '15s', scale: 0.85 },
        ].map((b, i) => (
          <div key={i} className="bird" style={{ top: b.top, animationDelay: b.delay, animationDuration: b.dur }}>
            <Bird style={{ width: `${28 * b.scale}px`, height: `${16 * b.scale}px`, opacity: 0.6 }} />
          </div>
        ))}

        {/* Floating leaves */}
        {[
          { left: '8%', delay: '0s', dur: '9s', color: '#4ade80', size: 20 },
          { left: '22%', delay: '-3s', dur: '12s', color: '#22c55e', size: 16 },
          { left: '75%', delay: '-6s', dur: '10s', color: '#86efac', size: 22 },
          { left: '88%', delay: '-1.5s', dur: '8s', color: '#4ade80', size: 14 },
          { left: '55%', delay: '-8s', dur: '14s', color: '#16a34a', size: 18 },
        ].map((l, i) => (
          <div key={i} className="floating-leaf" style={{ left: l.left, animationDuration: l.dur, animationDelay: l.delay }}>
            <Leaf style={{ width: l.size, height: l.size * 1.3 }} color={l.color} />
          </div>
        ))}

        {/* Butterflies */}
        {[
          { left: '15%', top: '35%', dur: '7s', delay: '0s', size: 36 },
          { left: '70%', top: '25%', dur: '9s', delay: '-3s', size: 28 },
          { left: '82%', top: '50%', dur: '6s', delay: '-5s', size: 22 },
        ].map((b, i) => (
          <div key={i} className="butterfly" style={{ left: b.left, top: b.top, animationDuration: b.dur, animationDelay: b.delay }}>
            <Butterfly style={{ width: b.size, height: b.size * 0.7 }} />
          </div>
        ))}

        {/* Hills */}
        <div className="hills">
          <div className="hill hill1" />
          <div className="hill hill2" />
          <div className="hill hill3" />
        </div>

        {/* Trees */}
        {[
          { left: '3%', crownW: 90, crownH: 120, crownColor: '#15803d', trunkW: 16, trunkH: 50 },
          { left: '10%', crownW: 70, crownH: 95, crownColor: '#166534', trunkW: 12, trunkH: 40 },
          { left: '78%', crownW: 85, crownH: 110, crownColor: '#16a34a', trunkW: 14, trunkH: 45 },
          { left: '88%', crownW: 60, crownH: 80, crownColor: '#14532d', trunkW: 10, trunkH: 35 },
        ].map((t, i) => (
          <div key={i} className="tree" style={{ left: t.left }}>
            <div className="tree-crown" style={{ width: t.crownW, height: t.crownH, background: `radial-gradient(ellipse at 40% 35%, ${t.crownColor}cc, ${t.crownColor} 60%)`, boxShadow: `inset -8px -8px 20px rgba(0,0,0,0.15)` }} />
            <div className="tree-trunk" style={{ width: t.trunkW, height: t.trunkH }} />
          </div>
        ))}

        {/* Flowers */}
        {[
          { left: '20%', petals: '#f472b6', center: '#fbbf24', stemH: 30, size: 18 },
          { left: '23%', petals: '#818cf8', center: '#fde68a', stemH: 24, size: 14 },
          { left: '72%', petals: '#fb7185', center: '#fef08a', stemH: 32, size: 16 },
          { left: '75%', petals: '#a78bfa', center: '#fbbf24', stemH: 26, size: 12 },
          { left: '60%', petals: '#f9a8d4', center: '#fde68a', stemH: 28, size: 15 },
        ].map((f, i) => (
          <div key={i} className="flower" style={{ left: f.left }}>
            <div style={{ position: 'relative', width: f.size, height: f.size }}>
              {/* petals */}
              {[0,60,120,180,240,300].map(angle => (
                <div key={angle} style={{
                  position: 'absolute',
                  width: f.size * 0.55, height: f.size * 0.55,
                  background: f.petals,
                  borderRadius: '50%',
                  left: '50%', top: '50%',
                  transformOrigin: '0 0',
                  transform: `translate(-50%,-50%) rotate(${angle}deg) translateY(-${f.size * 0.35}px)`,
                  opacity: 0.85,
                }} />
              ))}
              {/* center */}
              <div style={{
                position: 'absolute', left: '50%', top: '50%',
                transform: 'translate(-50%,-50%)',
                width: f.size * 0.45, height: f.size * 0.45,
                background: f.center,
                borderRadius: '50%',
                zIndex: 1,
              }} />
            </div>
            <div className="flower-stem" style={{ width: 3, height: f.stemH }} />
          </div>
        ))}

        {/* Grass patches */}
        {[14, 30, 62, 78, 45].map((left, i) => (
          <div key={i} className="grass-patch" style={{ left: `${left}%` }}>
            {[8,14,10,16,9,12].map((h, j) => (
              <div key={j} className="blade" style={{
                width: 4, height: h,
                background: j % 2 === 0 ? '#22c55e' : '#16a34a',
                animationDuration: `${2 + j * 0.3}s`,
                animationDelay: `${j * 0.1}s`,
              }} />
            ))}
          </div>
        ))}

        {/* Ground */}
        <div className="ground" />
        <div className="mist" />

        {/* ===  CENTERED LOGIN CARD === */}
        <div className="login-center">
          <div className="login-card">
            {/* Corner leaf decorations */}
            <div className="card-leaf-tl">
              <Leaf style={{ width: 28, height: 38, transform: 'rotate(-30deg)' }} color="#22c55e" />
            </div>
            <div className="card-leaf-tr">
              <Leaf style={{ width: 22, height: 30, transform: 'rotate(40deg) scaleX(-1)' }} color="#4ade80" />
            </div>

            <div className="greeting">Welcome back, nature lover 🌿</div>
            <div className="title">Sign <span>In</span></div>

            <div className="leaf-divider">
              <div className="divider-line" />
              <div className="divider-dot" />
              <div className="divider-line" />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="field-group">
                <label className="field-label">Email</label>
                <div className="field-wrap">
                  <span className="field-icon">🌱</span>
                  <input
                    className="nature-input"
                    type="text"
                    name="email"
                    value={formData.email}
                    placeholder="you@earth.com"
                    onChange={handleChange}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Password</label>
                <div className="field-wrap">
                  <span className="field-icon">🍃</span>
                  <input
                    className="nature-input"
                    type="password"
                    name="password"
                    value={formData.password}
                    placeholder="••••••••••"
                    onChange={handleChange}
                    onFocus={() => setFocused('password')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              </div>

              <button type="submit" className="submit-btn">
                Enter the Garden <span className="btn-leaf">🌿</span>
              </button>
            </form>

            <div className="footer-note">
              New here? <a href="/signup">Plant your roots →</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}