
// ============================================================
// 💜 ANNIVERSARY WEBSITE — Complete Component
// ============================================================
// HOW TO CUSTOMIZE:
// 1. Edit CONTENT object below — replace all placeholder text
// 2. Replace image src="" with your actual photo URLs
// 3. For local photos: import them or use base64 data URIs
// 4. Audio: replace audioSrc in CONTENT with your .mp3 URL
// ============================================================

import { useState, useEffect, useRef } from "react";

// ============================================================
// ✏️ CONTENT — Edit everything here
// ============================================================
const CONTENT = {
  // === BUMBLE CARD ===
  bumble: {
    name: "Shreyansh Singh",
    age: 20,
    distance: "14 km away",
    bio: "Smoker 🚬 | Cat lover 🐈 | Fun and Casual Dates 🔍",
    profileImage: "/photos/profile.jpeg", // Replace with photo URL
  },

  // === HERO SECTION ===
  hero: {
    couplePhoto: "/photos/couple.jpeg", // Replace with couple photo URL
    line1: "A year ago, a random swipe changed my life.",
    line2: "And somehow, it became my favorite story.",
  },

  // === CHAT BUBBLES (Our Beginning) ===
  chatBubbles: [
    { side: "left", text: "Also", time: "12:42 AM" },
    { side: "left", text: "Ok so", time: "12:42 AM" },
    { side: "left", text: "Ik this might be too early for u", time: "12:42 AM" },
    { side: "left", text: "or for  us ", time: "12:43 AM" },
    { side: "left", text: "but", time: "12:43 AM" },
    { side: "left", text: "bhai", time: "12:43 AM" },
    { side: "left", text: "I love you ", time: "12:43 AM" },
    { side: "left", text: "i genuinely do", time: "12:43 AM" },
    { side: "right", text: "😭😭😭", time: "12:44 AM" },
  ],

  // === POLAROID MEMORIES ===
  polaroids: [
    { src: "/photos/month1.jpeg", date: "Month 1", caption: "Our first coffee date ☕" },
    { src: "/photos/month5.jpeg", date: "Month 5", caption: "That spontaneous road trip 🚗" },
    { src: "/photos/month6.jpeg", date: "Month 6", caption: "Movie marathon night 🎬" },
    { src: "/photos/month8.jpeg", date: "Month 8", caption: "Half a year, still smiling 💜" },
    { src: "/photos/month10.jpeg", date: "Month 10", caption: "Adventures with you 🌟" },
    { src: "/photos/month11.jpeg", date: "Month 11", caption: "My favorite place is with you 🌻" },
    { src: "/photos/month12.jpeg", date: "Month 12", caption: "My favorite place is with you 🌻" },
  ],

  // === REASONS I LOVE YOU ===
  reasons: [
    { title: "Your laugh", text: "The way you laugh at your own jokes before you even finish them." },
    { title: "Your kindness", text: "You notice the little things nobody else does." },
    { title: "Your strength", text: "You face hard days with such quiet grace." },
    { title: "Your silly side", text: "The voices you do when you're reading to me." },
    { title: "Your honesty", text: "You always tell me what I need to hear, not just what I want." },
    { title: "Your warmth", text: "Every room feels warmer when you're in it." },
    { title: "Your curiosity", text: "You make me want to learn and explore everything." },
    { title: "Just you", text: "There is no one else in this world quite like you." },
  ],

  // === AUDIO MESSAGE ===
  audio: {
    audioSrc: "", // Replace with your audio file URL
    title: "A message just for you.",
    subtitle: "Press play when you're ready 💜",
  },

  // === FINAL SECTION ===
  finale: {
    closing: "Thank you for every laugh, every memory, and every day.",
    title: "Happy One Year ❤️",
    name: "Forever yours", // Sign off
  },
};

// ============================================================
// UTILITIES
// ============================================================
const useInView = (threshold = 0.2) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
};

const useScrollY = () => {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const el = document.getElementById("main-scroll");
    if (!el) return;
    const handler = () => setScrollY(el.scrollTop);
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, []);
  return scrollY;
};

// ============================================================
// FLOATING PARTICLES
// ============================================================
const FloatingParticles = ({ count = 12, sunflowers = false }) => {
  const particles = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 8 + Math.random() * 16,
      duration: 4 + Math.random() * 6,
      delay: Math.random() * 4,
      emoji: sunflowers
        ? (Math.random() > 0.5 ? "🌻" : "💜")
        : (Math.random() > 0.7 ? "🌻" : Math.random() > 0.5 ? "💜" : "✨"),
    }))
  ).current;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}px`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            opacity: 0.7,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
};

// ============================================================
// SECTION 0 — BUMBLE SWIPE CARD
// ============================================================
const BumbleSection = ({ onMatch }) => {
  const [swipeState, setSwipeState] = useState("idle"); // idle | swiping | matched
  const [startX, setStartX] = useState(null);
  const [dragX, setDragX] = useState(0);
  const [showMatch, setShowMatch] = useState(false);
  const [hearts, setHearts] = useState([]);

  const handleTouchStart = (e) => {
    setStartX(e.touches[0].clientX);
    setSwipeState("dragging");
  };
  const handleTouchMove = (e) => {
    if (startX === null) return;
    const delta = e.touches[0].clientX - startX;
    setDragX(delta);
  };
  const handleTouchEnd = () => {
    if (dragX > 80) triggerMatch();
    else { setDragX(0); setSwipeState("idle"); }
    setStartX(null);
  };
  const handleMouseDown = (e) => {
    setStartX(e.clientX);
    setSwipeState("dragging");
  };
  const handleMouseMove = (e) => {
    if (startX === null) return;
    setDragX(e.clientX - startX);
  };
  const handleMouseUp = () => {
    if (dragX > 80) triggerMatch();
    else { setDragX(0); setSwipeState("idle"); }
    setStartX(null);
  };

  const triggerMatch = () => {
    setSwipeState("matched");
    setDragX(400);
    setShowMatch(true);
    const newHearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 1.5,
      size: 16 + Math.random() * 24,
    }));
    setHearts(newHearts);
    setTimeout(onMatch, 2800);
  };

  const rotation = Math.min(dragX * 0.05, 12);
  const opacity = Math.max(1 - Math.abs(dragX) / 300, 0.3);

  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #1d1017 0%, #2a0a1f 50%, #1a0d2e 100%)",
      position: "relative", overflow: "hidden", userSelect: "none",
    }}>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-20px) rotate(5deg)} }
        @keyframes heartRise { 0%{transform:translateY(0) scale(0);opacity:1} 100%{transform:translateY(-120vh) scale(1);opacity:0} }
        @keyframes matchPop { 0%{transform:scale(0) rotate(-10deg);opacity:0} 60%{transform:scale(1.1) rotate(3deg);opacity:1} 100%{transform:scale(1) rotate(0deg);opacity:1} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes pulse { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes fadeSlide { 0%{opacity:0;transform:translateY(30px)} 100%{opacity:1;transform:translateY(0)} }
        @keyframes starTwinkle { 0%,100%{opacity:0.3;transform:scale(0.8)} 50%{opacity:1;transform:scale(1.2)} }
        @keyframes countUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes waveBar { 0%,100%{height:8px} 50%{height:32px} }
        @keyframes glowPulse { 0%,100%{box-shadow:0 0 20px rgba(180,120,255,0.3)} 50%{box-shadow:0 0 40px rgba(180,120,255,0.7)} }
        @keyframes slideInLeft { from{opacity:0;transform:translateX(-60px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slideInRight { from{opacity:0;transform:translateX(60px)} to{opacity:1;transform:translateX(0)} }
        @keyframes polaroidIn { from{opacity:0;transform:rotate(var(--rot)) translateY(40px)} to{opacity:1;transform:rotate(var(--rot)) translateY(0)} }
        @keyframes cardSlideLeft { from{opacity:0;transform:translateX(-50px) rotate(-2deg)} to{opacity:1;transform:translateX(0) rotate(0deg)} }
        @keyframes cardSlideRight { from{opacity:0;transform:translateX(50px) rotate(2deg)} to{opacity:1;transform:translateX(0) rotate(0deg)} }
        @keyframes starField { 0%{transform:translateY(0)} 100%{transform:translateY(-50px)} }
        @keyframes sunflowerSway { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(3deg)} }
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        html, body { overflow: hidden; }
      `}</style>

      {/* Bumble logo area */}
      <div style={{ position: "absolute", top: 40, display: "flex", alignItems: "center", gap: 8, zIndex: 10 }}>
        <div style={{
          background: "#FFC629", borderRadius: 12, width: 36, height: 36,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20,
        }}>🐝</div>
        <span style={{ color: "#FFC629", fontSize: 22, fontWeight: 700, letterSpacing: -0.5, fontFamily: "Georgia, serif" }}>bumble</span>
      </div>

      {/* Swipe hint */}
      {swipeState === "idle" && (
        <div style={{
          position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)",
          background: "rgba(255,198,41,0.15)", border: "1px solid rgba(255,198,41,0.4)",
          borderRadius: 20, padding: "8px 18px", zIndex: 10,
          color: "#FFC629", fontSize: 13, fontWeight: 500, letterSpacing: 0.3,
          animation: "pulse 2s ease-in-out infinite",
        }}>
          ← swipe right to begin →
        </div>
      )}

      {/* Profile Card */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={swipeState === "dragging" ? handleMouseMove : undefined}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          width: 320, borderRadius: 24, overflow: "hidden",
          background: "rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.15)",
          boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
          transform: `translateX(${dragX}px) rotate(${rotation}deg)`,
          transition: swipeState === "matched" ? "transform 0.5s cubic-bezier(0.34,1.56,0.64,1)" : "none",
          opacity, cursor: "grab", position: "relative", zIndex: 5,
        }}
      >
        {/* Profile photo */}
        <div style={{
          height: 340, background: "linear-gradient(135deg, #3d1a5c 0%, #6b2fa0 40%, #c471ed 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          position: "relative", overflow: "hidden",
        }}>
          {CONTENT.bumble.profileImage ? (
            <img src={CONTENT.bumble.profileImage} alt="Profile"
              style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 80, marginBottom: 8 }}>🌻</div>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: 0 }}>Add your photo here</p>
            </div>
          )}
          {/* Gradient overlay */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
            background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
          }} />
          {/* Name overlay */}
          <div style={{ position: "absolute", bottom: 16, left: 20 }}>
            <p style={{ color: "#fff", fontSize: 24, fontWeight: 700, margin: 0, fontFamily: "Georgia, serif" }}>
              {CONTENT.bumble.name}, {CONTENT.bumble.age}
            </p>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, margin: 0 }}>📍 {CONTENT.bumble.distance}</p>
          </div>
        </div>

        {/* Card content */}
        <div style={{ padding: "16px 20px 20px" }}>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 1.6, margin: "0 0 16px" }}>
            {CONTENT.bumble.bio}
          </p>
          <div style={{
            background: "rgba(255,198,41,0.1)", border: "1px solid rgba(255,198,41,0.3)",
            borderRadius: 12, padding: "10px 14px",
          }}>
            <p style={{ color: "#FFC629", fontSize: 13, margin: 0, fontStyle: "italic" }}>
              💭 "What happens if you swipe right again?"
            </p>
          </div>
        </div>

        {/* Like indicator */}
        {dragX > 30 && (
          <div style={{
            position: "absolute", top: 30, right: 20, background: "#2ed573",
            border: "3px solid #2ed573", borderRadius: 8, padding: "6px 14px",
            color: "#fff", fontSize: 18, fontWeight: 900, opacity: Math.min((dragX - 30) / 60, 1),
          }}>
            LIKE 💚
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 20, marginTop: 28, zIndex: 5 }}>
        {["✕", "❤️", "⭐"].map((icon, i) => (
          <div key={i} onClick={i === 1 ? triggerMatch : undefined} style={{
            width: 56, height: 56, borderRadius: "50%",
            background: i === 1 ? "#FFC629" : "rgba(255,255,255,0.08)",
            border: i === 1 ? "none" : "1px solid rgba(255,255,255,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: i === 1 ? 24 : 20, cursor: "pointer",
            boxShadow: i === 1 ? "0 8px 24px rgba(255,198,41,0.4)" : "none",
          }}>
            {icon}
          </div>
        ))}
      </div>

      {/* IT'S A MATCH overlay */}
      {showMatch && (
        <div style={{
          position: "absolute", inset: 0, background: "rgba(0,0,0,0.85)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          zIndex: 20, backdropFilter: "blur(10px)",
        }}>
          {hearts.map((h) => (
            <div key={h.id} style={{
              position: "absolute", left: `${h.x}%`, bottom: 0,
              fontSize: h.size, animation: `heartRise 2s ease-out ${h.delay}s forwards`,
            }}>❤️</div>
          ))}
          <div style={{ animation: "matchPop 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards", textAlign: "center" }}>
            <p style={{ fontSize: 52, margin: "0 0 4px" }}>💜</p>
            <p style={{ fontSize: 38, fontWeight: 900, color: "#FFC629", margin: 0, fontFamily: "Georgia, serif", letterSpacing: -1 }}>
              It's a Match!
            </p>
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, marginTop: 8 }}>
              You matched with {CONTENT.bumble.name}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================
// SECTION 1 — HERO
// ============================================================
const HeroSection = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 300); }, []);

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #2d1b4e 0%, #4a2060 40%, #6b3fa0 100%)",
      position: "relative", overflow: "hidden", padding: "40px 24px",
    }}>
      <FloatingParticles count={16} sunflowers />
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 380 }}>
        {/* Couple photo */}
        <div style={{
          width: 180, height: 180, borderRadius: "50%", margin: "0 auto 32px",
          background: "linear-gradient(135deg, #9b59b6, #c471ed)",
          border: "4px solid rgba(255,255,255,0.3)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden", animation: "glowPulse 3s ease-in-out infinite",
          opacity: visible ? 1 : 0, transition: "opacity 0.8s ease 0.2s",
        }}>
          {CONTENT.hero.couplePhoto ? (
            <img src={CONTENT.hero.couplePhoto} alt="Us"
              style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 48 }}>💑</div>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, margin: 0 }}>Your photo</p>
            </div>
          )}
        </div>

        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 1s ease 0.5s" }}>
          <p style={{
            fontSize: 24, lineHeight: 1.5, color: "#fff", fontFamily: "Georgia, serif",
            fontStyle: "italic", margin: "0 0 16px", textShadow: "0 2px 20px rgba(0,0,0,0.4)",
          }}>
            "{CONTENT.hero.line1}"
          </p>
        </div>
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: "all 1s ease 1s" }}>
          <p style={{
            fontSize: 18, lineHeight: 1.5, color: "rgba(255,220,255,0.85)", fontFamily: "Georgia, serif",
            fontStyle: "italic", margin: "0 0 32px",
          }}>
            "{CONTENT.hero.line2}"
          </p>
        </div>

        <div style={{
          opacity: visible ? 1 : 0, transition: "opacity 1s ease 1.5s",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <div style={{ width: 40, height: 1, background: "rgba(255,255,255,0.4)" }} />
          <span style={{ fontSize: 20 }}>🌻</span>
          <div style={{ width: 40, height: 1, background: "rgba(255,255,255,0.4)" }} />
        </div>

        <div style={{
          marginTop: 40, opacity: visible ? 1 : 0, transition: "opacity 1s ease 2s",
          animation: visible ? "float 3s ease-in-out infinite" : "none",
        }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: 0 }}>scroll to explore our story ↓</p>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// SECTION 2 — CHAT BUBBLES
// ============================================================
const ChatSection = () => {
  const [ref, inView] = useInView(0.1);

  return (
    <section ref={ref} style={{
      minHeight: "100vh", padding: "60px 20px",
      background: "linear-gradient(180deg, #1e0f2e 0%, #2d1b4e 100%)",
      position: "relative",
    }}>
      <div style={{ maxWidth: 400, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(180,120,255,0.7)", margin: "0 0 8px" }}>Chapter One</p>
          <h2 style={{ fontSize: 28, color: "#fff", margin: 0, fontFamily: "Georgia, serif", fontStyle: "italic" }}>Where it all began</h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginTop: 8 }}>The first conversation that changed everything</p>
        </div>

        {/* Phone frame */}
        <div style={{
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 24, padding: "16px 0", overflow: "hidden",
          backdropFilter: "blur(20px)",
        }}>
          {/* Chat header */}
          <div style={{
            padding: "0 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%",
              background: "linear-gradient(135deg, #9b59b6, #c471ed)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
            }}>🌻</div>
            <div>
              <p style={{ color: "#fff", fontWeight: 600, margin: 0, fontSize: 15 }}>{CONTENT.bumble.name}</p>
              <p style={{ color: "#FFC629", fontSize: 12, margin: 0 }}>bumble match 🐝</p>
            </div>
          </div>

          {/* Messages */}
          <div style={{ padding: "16px 12px", display: "flex", flexDirection: "column", gap: 8 }}>
            {CONTENT.chatBubbles.map((msg, i) => (
              <div key={i} style={{
                display: "flex", justifyContent: msg.side === "right" ? "flex-end" : "flex-start",
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : (msg.side === "right" ? "translateX(40px)" : "translateX(-40px)"),
                transition: `all 0.5s ease ${i * 0.15}s`,
              }}>
                <div style={{
                  maxWidth: "75%",
                  background: msg.side === "right"
                    ? "linear-gradient(135deg, #7c3aed, #a855f7)"
                    : "rgba(255,255,255,0.1)",
                  borderRadius: msg.side === "right" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  padding: "10px 14px",
                  border: msg.side === "left" ? "1px solid rgba(255,255,255,0.1)" : "none",
                }}>
                  <p style={{ color: "#fff", fontSize: 14, margin: 0, lineHeight: 1.5 }}>{msg.text}</p>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 10, margin: "4px 0 0", textAlign: msg.side === "right" ? "right" : "left" }}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, fontStyle: "italic" }}>
            Replace these with your actual first messages 💌
          </p>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// SECTION 3 — POLAROID MEMORIES
// ============================================================
const PolaroidCard = ({ src, date, caption, rotation, delay }) => {
  const [ref, inView] = useInView(0.2);
  return (
    <div ref={ref} style={{
      "--rot": `${rotation}deg`,
      display: "inline-block",
      transform: inView ? `rotate(${rotation}deg)` : `rotate(${rotation}deg) translateY(50px)`,
      opacity: inView ? 1 : 0,
      transition: `all 0.7s cubic-bezier(0.34,1.56,0.64,1) ${delay}s`,
    }}>
      <div style={{
        background: "#fff", padding: "12px 12px 40px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.4), 0 5px 15px rgba(0,0,0,0.2)",
        borderRadius: 4, width: 160,
      }}>
        <div style={{
          width: "100%", height: 140, background: "linear-gradient(135deg, #e8d5f0, #c4a8e0)",
          marginBottom: 8, borderRadius: 2, overflow: "hidden",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {src ? (
            <img src={src} alt={caption} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32 }}>📷</div>
              <p style={{ color: "rgba(100,60,140,0.6)", fontSize: 10, margin: 0 }}>Add photo</p>
            </div>
          )}
        </div>
        <p style={{ fontSize: 10, color: "#9b8ab0", textAlign: "center", margin: "0 0 2px", fontFamily: "Georgia, serif", fontStyle: "italic" }}>{date}</p>
        <p style={{ fontSize: 11, color: "#5a4a6a", textAlign: "center", margin: 0, fontFamily: "Georgia, serif" }}>{caption}</p>
      </div>
    </div>
  );
};

const PhotoSection = () => {
  const rotations = [-4, 3, -2, 5, -3, 2];
  return (
    <section style={{
      minHeight: "100vh", padding: "60px 20px",
      background: "linear-gradient(180deg, #2d1b4e 0%, #4a2060 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <FloatingParticles count={8} />
      <div style={{ maxWidth: 400, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(180,120,255,0.7)", margin: "0 0 8px" }}>Our Memories</p>
          <h2 style={{ fontSize: 28, color: "#fff", margin: 0, fontFamily: "Georgia, serif", fontStyle: "italic" }}>Moments in time</h2>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
          {CONTENT.polaroids.map((p, i) => (
            <PolaroidCard key={i} {...p} rotation={rotations[i % rotations.length]} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================
// SECTION 5 — REASONS I LOVE YOU
// ============================================================
const ReasonsSection = () => {
  return (
    <section style={{
      padding: "60px 20px",
      background: "linear-gradient(180deg, #1e0f2e 0%, #3d1a5c 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <FloatingParticles count={6} />
      <div style={{ maxWidth: 400, margin: "0 auto", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <p style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "rgba(180,120,255,0.7)", margin: "0 0 8px" }}>From the heart</p>
          <h2 style={{ fontSize: 28, color: "#fff", margin: 0, fontFamily: "Georgia, serif", fontStyle: "italic" }}>Why I love you</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {CONTENT.reasons.map((r, i) => {
            const [ref, inView] = useInView(0.3);
            const isLeft = i % 2 === 0;
            return (
              <div key={i} ref={ref} style={{
                background: i % 3 === 0
                  ? "linear-gradient(135deg, rgba(168,85,247,0.15), rgba(236,72,153,0.15))"
                  : i % 3 === 1
                    ? "linear-gradient(135deg, rgba(251,191,36,0.1), rgba(168,85,247,0.15))"
                    : "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 16, padding: "18px 20px",
                backdropFilter: "blur(10px)",
                opacity: inView ? 1 : 0,
                transform: inView ? "none" : `translateX(${isLeft ? -40 : 40}px)`,
                transition: `all 0.6s ease ${i * 0.08}s`,
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span style={{ fontSize: 20, flexShrink: 0 }}>
                    {["🌻", "💜", "✨", "🌸", "💫", "🌟", "🎵", "❤️"][i % 8]}
                  </span>
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, color: "#e2b8ff", margin: "0 0 4px", fontFamily: "Georgia, serif" }}>
                      {r.title}
                    </p>
                    <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, margin: 0, lineHeight: 1.6, fontStyle: "italic" }}>
                      {r.text}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ============================================================
// SECTION 7 — VOICE MESSAGE
// ============================================================
const AudioSection = () => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ref, inView] = useInView(0.3);
  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  const togglePlay = () => {
    if (!CONTENT.audio.audioSrc) {
      setPlaying(!playing);
      if (!playing) {
        intervalRef.current = setInterval(() => {
          setProgress(p => { if (p >= 100) { clearInterval(intervalRef.current); setPlaying(false); return 0; } return p + 0.5; });
        }, 50);
      } else {
        clearInterval(intervalRef.current);
      }
      return;
    }
    if (audioRef.current) {
      if (playing) audioRef.current.pause();
      else audioRef.current.play();
      setPlaying(!playing);
    }
  };

  const bars = Array.from({ length: 28 }, (_, i) => ({
    height: playing ? (20 + Math.random() * 20) : (4 + Math.sin(i * 0.8) * 12),
    delay: i * 0.04,
  }));

  return (
    <section ref={ref} style={{
      minHeight: "60vh", padding: "60px 20px",
      background: "linear-gradient(180deg, #2d1b4e 0%, #1e0f2e 100%)",
      display: "flex", alignItems: "center",
    }}>
      {CONTENT.audio.audioSrc && (
        <audio ref={audioRef} src={CONTENT.audio.audioSrc}
          onTimeUpdate={() => audioRef.current && setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100)}
          onEnded={() => setPlaying(false)} />
      )}
      <div style={{ maxWidth: 400, margin: "0 auto", width: "100%", textAlign: "center" }}>
        <div style={{
          opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(30px)",
          transition: "all 0.8s ease",
        }}>
          <span style={{ fontSize: 40, display: "block", marginBottom: 16 }}>🎙️</span>
          <h2 style={{ fontSize: 26, color: "#fff", fontFamily: "Georgia, serif", fontStyle: "italic", margin: "0 0 8px" }}>
            {CONTENT.audio.title}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, margin: "0 0 36px" }}>
            {CONTENT.audio.subtitle}
          </p>

          {/* Audio player */}
          <div style={{
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 24, padding: 24, backdropFilter: "blur(20px)",
            boxShadow: playing ? "0 0 40px rgba(168,85,247,0.3)" : "none",
            transition: "box-shadow 0.5s ease",
          }}>
            {/* Waveform */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 3, height: 48, marginBottom: 20 }}>
              {bars.map((bar, i) => (
                <div key={i} style={{
                  width: 3, borderRadius: 2,
                  background: i < (bars.length * progress / 100)
                    ? "linear-gradient(180deg, #a855f7, #ec4899)"
                    : "rgba(255,255,255,0.2)",
                  transition: "height 0.15s ease",
                  animation: playing ? `waveBar ${0.4 + (i % 5) * 0.1}s ease-in-out ${bar.delay}s infinite alternate` : "none",
                  height: playing ? undefined : `${bar.height}px`,
                }} />
              ))}
            </div>

            {/* Progress bar */}
            <div style={{
              height: 3, background: "rgba(255,255,255,0.1)", borderRadius: 2,
              overflow: "hidden", marginBottom: 20,
            }}>
              <div style={{
                height: "100%", width: `${progress}%`,
                background: "linear-gradient(90deg, #a855f7, #ec4899)",
                transition: "width 0.1s linear",
              }} />
            </div>

            {/* Play button */}
            <button onClick={togglePlay} style={{
              width: 64, height: 64, borderRadius: "50%",
              background: playing
                ? "linear-gradient(135deg, #ec4899, #a855f7)"
                : "linear-gradient(135deg, #a855f7, #ec4899)",
              border: "none", cursor: "pointer", fontSize: 24,
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto",
              boxShadow: playing
                ? "0 0 30px rgba(168,85,247,0.6)"
                : "0 8px 24px rgba(168,85,247,0.4)",
              transition: "all 0.3s ease",
              color: "#fff",
            }}>
              {playing ? "⏸" : "▶"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// SECTION 8 — FINALE
// ============================================================
const FinaleSection = () => {
  const [ref, inView] = useInView(0.2);
  const [count365, setCount365] = useState(0);
  const [count8760, setCount8760] = useState(0);
  const [count525600, setCount525600] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const stars = useRef(Array.from({ length: 60 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 100,
    size: 1 + Math.random() * 2.5, delay: Math.random() * 4,
    duration: 2 + Math.random() * 3,
  }))).current;

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount365(Math.floor(365 * eased));
      setCount8760(Math.floor(8760 * eased));
      setCount525600(Math.floor(525600 * eased));
      if (progress < 1) requestAnimationFrame(animate);
      else setTimeout(() => setShowMessage(true), 500);
    };
    const timer = setTimeout(() => requestAnimationFrame(animate), 400);
    return () => clearTimeout(timer);
  }, [inView]);

  return (
    <section ref={ref} style={{
      minHeight: "100vh", padding: "60px 24px",
      background: "linear-gradient(180deg, #0a0515 0%, #0d0820 50%, #0a0515 100%)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      position: "relative", overflow: "hidden",
    }}>
      {/* Stars */}
      {stars.map((s) => (
        <div key={s.id} style={{
          position: "absolute", left: `${s.x}%`, top: `${s.y}%`,
          width: s.size, height: s.size, borderRadius: "50%",
          background: "#fff",
          animation: `starTwinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
        }} />
      ))}

      {/* Sunflower silhouette */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 100,
        display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 8,
        zIndex: 1, overflow: "hidden",
      }}>
        {[...Array(12)].map((_, i) => (
          <div key={i} style={{
            fontSize: [28, 36, 32, 40, 28, 36, 32, 40, 28, 36, 32, 24][i],
            animation: `sunflowerSway ${2 + (i % 3) * 0.5}s ease-in-out ${i * 0.15}s infinite`,
            opacity: 0.6,
          }}>🌻</div>
        ))}
      </div>

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 360 }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 40 }}>
          {[
            { value: count365.toLocaleString(), label: "Days" },
            { value: count8760.toLocaleString(), label: "Hours" },
            { value: count525600.toLocaleString(), label: "Minutes" },
          ].map((stat, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 16, padding: "16px 8px",
              opacity: inView ? 1 : 0, transition: `opacity 0.5s ease ${i * 0.2}s`,
            }}>
              <p style={{
                fontSize: stat.value.length > 4 ? 16 : 24, fontWeight: 800, color: "#e2b8ff",
                margin: "0 0 4px", fontFamily: "Georgia, serif",
                fontFeatureSettings: "'tnum'",
              }}>
                {stat.value}
              </p>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", margin: 0, letterSpacing: 1, textTransform: "uppercase" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Message */}
        <div style={{
          opacity: showMessage ? 1 : 0,
          transform: showMessage ? "none" : "translateY(20px)",
          transition: "all 1s ease",
        }}>
          <p style={{
            fontSize: 18, color: "rgba(255,220,255,0.9)", fontFamily: "Georgia, serif",
            fontStyle: "italic", lineHeight: 1.7, margin: "0 0 32px",
          }}>
            "{CONTENT.finale.closing}"
          </p>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20,
          }}>
            <div style={{ width: 60, height: 1, background: "rgba(255,255,255,0.3)" }} />
            <span style={{ fontSize: 24 }}>🌻</span>
            <div style={{ width: 60, height: 1, background: "rgba(255,255,255,0.3)" }} />
          </div>

          <h1 style={{
            fontSize: 36, color: "#fff", fontFamily: "Georgia, serif",
            fontStyle: "italic", margin: "0 0 12px",
            textShadow: "0 0 40px rgba(168,85,247,0.6)",
          }}>
            {CONTENT.finale.title}
          </h1>

          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.4)", fontStyle: "italic", margin: "0 0 40px" }}>
            — {CONTENT.finale.name}
          </p>

          {/* Heart particles */}
          <div style={{ fontSize: 28, letterSpacing: 8, animation: "float 3s ease-in-out infinite" }}>
            💜🌻💜
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================
// ROOT APP
// ============================================================
export default function AnniversaryApp() {
  const [phase, setPhase] = useState("bumble"); // bumble | main

  return (
    <div style={{
      width: "100%", maxWidth: 430, margin: "0 auto",
      fontFamily: "'Segoe UI', sans-serif",
      background: "#0a0515",
      minHeight: "100vh",
    }}>
      {phase === "bumble" ? (
        <BumbleSection onMatch={() => setPhase("main")} />
      ) : (
        <div id="main-scroll" style={{
          height: "100vh", overflowY: "auto", overflowX: "hidden",
          scrollBehavior: "smooth", WebkitOverflowScrolling: "touch",
        }}>
          <HeroSection />
          <ChatSection />
          <PhotoSection />
          <ReasonsSection />
          <AudioSection />
          <FinaleSection />
        </div>
      )}
    </div>
  );
}
