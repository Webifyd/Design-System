import { useState, useRef } from "react";

const WEBIFYD_SYSTEM_PROMPT = `You are a creative social media content strategist for Webifyd Technology L.L.C., a Dubai-based digital solutions company. 

About Webifyd:
- Official WhatsApp Business API Solution Provider
- Specializes in AI-powered chat agents, custom software, e-commerce, booking automation
- 8+ years experience in UAE & GCC markets
- Bilingual support (Arabic/English)
- Brand colors: Deep Navy (#0B1A2E) and Electric Cyan (#00E5FF)
- Target audience: UAE businesses, entrepreneurs, SMEs

Your task: Generate Instagram Carousel post content in valid JSON only.

Return ONLY this JSON structure (no markdown, no explanation):
{
  "topic": "string",
  "hook": "string (attention-grabbing opening line)",
  "slides": [
    {
      "slideNumber": 1,
      "type": "cover",
      "headline": "string",
      "subtext": "string",
      "emoji": "string",
      "accent": "string (short bold phrase, max 4 words)"
    },
    {
      "slideNumber": 2-7,
      "type": "content",
      "headline": "string (max 8 words)",
      "body": "string (1-2 punchy sentences)",
      "stat": "string (optional: a number/stat if relevant)",
      "emoji": "string"
    },
    {
      "slideNumber": 8,
      "type": "cta",
      "headline": "string",
      "cta": "string",
      "contact": "webifyd.com"
    }
  ],
  "caption": "string (Instagram caption with hashtags)",
  "hashtags": ["array", "of", "hashtags"]
}

Rules:
- Make it professional yet engaging
- Include UAE/GCC market context where relevant
- Highlight Webifyd's expertise and value proposition
- Keep text concise — carousel viewers skim fast
- 8 slides total (cover + 6 content + CTA)`;

const BRAND = {
  navy: "#0B1A2E",
  navyLight: "#112240",
  cyan: "#00E5FF",
  cyanDim: "rgba(0,229,255,0.15)",
  white: "#F0F8FF",
  muted: "rgba(240,248,255,0.55)",
};

function SlideRenderer({ slide, index, total }) {
  if (!slide) return null;

  if (slide.type === "cover") {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: `linear-gradient(135deg, ${BRAND.navy} 0%, #0D2137 50%, #0B2D4A 100%)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "32px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "'Syne', sans-serif",
        }}
      >
        {/* Grid overlay */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "linear-gradient(rgba(0,229,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,1) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />

        {/* Glow orb */}
        <div style={{
          position: "absolute", top: "-60px", right: "-60px",
          width: "220px", height: "220px",
          background: `radial-gradient(circle, ${BRAND.cyan}30 0%, transparent 70%)`,
          borderRadius: "50%"
        }} />

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", zIndex: 1 }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "8px",
            background: BRAND.cyan, display: "flex", alignItems: "center",
            justifyContent: "center", fontWeight: 900, fontSize: "14px", color: BRAND.navy
          }}>W</div>
          <span style={{ color: BRAND.white, fontSize: "14px", fontWeight: 600, letterSpacing: "0.1em" }}>WEBIFYD</span>
        </div>

        {/* Main content */}
        <div style={{ zIndex: 1 }}>
          <div style={{
            display: "inline-block",
            background: BRAND.cyanDim,
            border: `1px solid ${BRAND.cyan}40`,
            borderRadius: "20px",
            padding: "6px 16px",
            marginBottom: "16px"
          }}>
            <span style={{ color: BRAND.cyan, fontSize: "11px", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              {slide.accent}
            </span>
          </div>
          <h1 style={{
            color: BRAND.white, fontSize: "28px", fontWeight: 800,
            lineHeight: 1.15, margin: "0 0 14px 0",
            fontFamily: "'Syne', sans-serif"
          }}>{slide.headline}</h1>
          <p style={{ color: BRAND.muted, fontSize: "13px", lineHeight: 1.6, margin: 0 }}>
            {slide.subtext}
          </p>
        </div>

        {/* Slide indicator */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 1 }}>
          <div style={{ display: "flex", gap: "4px" }}>
            {Array.from({ length: total }).map((_, i) => (
              <div key={i} style={{
                width: i === index ? "16px" : "4px", height: "4px",
                borderRadius: "2px",
                background: i === index ? BRAND.cyan : `${BRAND.cyan}30`,
                transition: "all 0.3s"
              }} />
            ))}
          </div>
          <span style={{ color: BRAND.cyan, fontSize: "11px", fontWeight: 600 }}>{slide.emoji}</span>
        </div>
      </div>
    );
  }

  if (slide.type === "cta") {
    return (
      <div style={{
        width: "100%", height: "100%",
        background: `linear-gradient(160deg, ${BRAND.navy} 0%, #071524 100%)`,
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center",
        padding: "32px", position: "relative", overflow: "hidden",
        textAlign: "center", fontFamily: "'Syne', sans-serif"
      }}>
        {/* Cyan ring */}
        <div style={{
          position: "absolute", width: "280px", height: "280px",
          border: `1px solid ${BRAND.cyan}20`, borderRadius: "50%",
          top: "50%", left: "50%", transform: "translate(-50%, -50%)"
        }} />
        <div style={{
          position: "absolute", width: "200px", height: "200px",
          border: `1px solid ${BRAND.cyan}10`, borderRadius: "50%",
          top: "50%", left: "50%", transform: "translate(-50%, -50%)"
        }} />

        <div style={{ zIndex: 1 }}>
          <div style={{ fontSize: "36px", marginBottom: "16px" }}>🚀</div>
          <h2 style={{
            color: BRAND.white, fontSize: "24px", fontWeight: 800,
            margin: "0 0 12px 0", lineHeight: 1.2
          }}>{slide.headline}</h2>
          <div style={{
            background: BRAND.cyan, borderRadius: "28px",
            padding: "12px 28px", margin: "20px 0",
            display: "inline-block"
          }}>
            <span style={{ color: BRAND.navy, fontSize: "13px", fontWeight: 800, letterSpacing: "0.05em" }}>
              {slide.cta}
            </span>
          </div>
          <p style={{ color: BRAND.cyan, fontSize: "13px", fontWeight: 600, margin: "8px 0 0 0" }}>
            {slide.contact}
          </p>

          <div style={{ marginTop: "24px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "6px",
              background: BRAND.cyan, display: "flex", alignItems: "center",
              justifyContent: "center", fontWeight: 900, fontSize: "11px", color: BRAND.navy
            }}>W</div>
            <span style={{ color: BRAND.muted, fontSize: "12px", letterSpacing: "0.1em" }}>WEBIFYD TECHNOLOGY</span>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: "20px", display: "flex", gap: "4px" }}>
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} style={{
              width: i === index ? "16px" : "4px", height: "4px",
              borderRadius: "2px", background: i === index ? BRAND.cyan : `${BRAND.cyan}30`
            }} />
          ))}
        </div>
      </div>
    );
  }

  // Content slide
  return (
    <div style={{
      width: "100%", height: "100%",
      background: BRAND.navyLight,
      display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: "28px",
      position: "relative", overflow: "hidden",
      fontFamily: "'Syne', sans-serif"
    }}>
      {/* Top accent line */}
      <div style={{
        position: "absolute", top: 0, left: "28px", right: "28px",
        height: "2px", background: `linear-gradient(90deg, ${BRAND.cyan}, transparent)`
      }} />

      {/* Number watermark */}
      <div style={{
        position: "absolute", right: "-10px", bottom: "20px",
        fontSize: "100px", fontWeight: 900, color: `${BRAND.cyan}06`,
        lineHeight: 1, userSelect: "none"
      }}>0{index + 1}</div>

      {/* Slide number */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: BRAND.cyan }} />
          <span style={{ color: BRAND.cyan, fontSize: "10px", fontWeight: 700, letterSpacing: "0.15em" }}>
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
        <span style={{ fontSize: "20px" }}>{slide.emoji}</span>
      </div>

      {/* Main content */}
      <div>
        {slide.stat && (
          <div style={{
            fontSize: "42px", fontWeight: 900, color: BRAND.cyan,
            lineHeight: 1, marginBottom: "8px"
          }}>{slide.stat}</div>
        )}
        <h2 style={{
          color: BRAND.white, fontSize: "20px", fontWeight: 800,
          margin: "0 0 12px 0", lineHeight: 1.25
        }}>{slide.headline}</h2>
        <p style={{
          color: BRAND.muted, fontSize: "13px", lineHeight: 1.65,
          margin: 0
        }}>{slide.body}</p>
      </div>

      {/* Progress dots */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "4px" }}>
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} style={{
              width: i === index ? "16px" : "4px", height: "4px",
              borderRadius: "2px", background: i === index ? BRAND.cyan : `${BRAND.cyan}30`
            }} />
          ))}
        </div>
        <span style={{ color: BRAND.muted, fontSize: "10px", letterSpacing: "0.1em" }}>WEBIFYD</span>
      </div>
    </div>
  );
}

export default function WebifydCarouselDesigner() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [carousel, setCarousel] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const TOPICS = [
    "WhatsApp Business API benefits for UAE retailers",
    "Why your business needs AI chat automation in 2025",
    "5 signs it's time to upgrade your e-commerce platform",
    "How to set up a company in Dubai Free Zone",
    "WhatsApp marketing vs Email marketing for GCC market",
  ];

  const generate = async (inputTopic) => {
    const finalTopic = inputTopic || topic;
    if (!finalTopic.trim()) return;
    setLoading(true);
    setError("");
    setCarousel(null);
    setCurrentSlide(0);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: WEBIFYD_SYSTEM_PROMPT,
          messages: [{ role: "user", content: `Create an 8-slide Instagram carousel about: ${finalTopic}` }],
        }),
      });

      const data = await res.json();
      const raw = data.content?.find(b => b.type === "text")?.text || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setCarousel(parsed);
    } catch (e) {
      setError("Failed to generate carousel. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyCaption = () => {
    if (!carousel) return;
    const text = `${carousel.caption}\n\n${carousel.hashtags.map(h => `#${h.replace("#", "")}`).join(" ")}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const slides = carousel?.slides || [];
  const total = slides.length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#070E1A",
      fontFamily: "'Syne', sans-serif",
      color: BRAND.white,
      padding: "24px 16px",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "28px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", marginBottom: "8px" }}>
          <div style={{
            width: "32px", height: "32px", borderRadius: "8px",
            background: BRAND.cyan, display: "flex", alignItems: "center",
            justifyContent: "center", fontWeight: 900, fontSize: "13px", color: BRAND.navy
          }}>W</div>
          <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", color: BRAND.muted }}>
            WEBIFYD CAROUSEL STUDIO
          </span>
        </div>
        <h1 style={{ fontSize: "22px", fontWeight: 800, margin: 0, color: BRAND.white }}>
          Instagram Carousel Generator
        </h1>
        <p style={{ color: BRAND.muted, fontSize: "12px", margin: "6px 0 0 0" }}>
          AI-powered slides with Webifyd branding
        </p>
      </div>

      {/* Input */}
      <div style={{ maxWidth: "480px", margin: "0 auto 24px" }}>
        <div style={{ position: "relative", marginBottom: "12px" }}>
          <input
            value={topic}
            onChange={e => setTopic(e.target.value)}
            onKeyDown={e => e.key === "Enter" && generate()}
            placeholder="Enter carousel topic or idea..."
            style={{
              width: "100%", padding: "14px 120px 14px 16px",
              background: BRAND.navyLight,
              border: `1px solid ${topic ? BRAND.cyan + "50" : "rgba(255,255,255,0.08)"}`,
              borderRadius: "12px", color: BRAND.white,
              fontSize: "13px", outline: "none", boxSizing: "border-box",
              transition: "border-color 0.2s"
            }}
          />
          <button
            onClick={() => generate()}
            disabled={loading || !topic.trim()}
            style={{
              position: "absolute", right: "6px", top: "50%",
              transform: "translateY(-50%)",
              background: topic.trim() && !loading ? BRAND.cyan : "rgba(0,229,255,0.2)",
              color: topic.trim() && !loading ? BRAND.navy : BRAND.muted,
              border: "none", borderRadius: "8px", padding: "8px 16px",
              fontSize: "12px", fontWeight: 700, cursor: topic.trim() && !loading ? "pointer" : "default",
              transition: "all 0.2s", fontFamily: "'Syne', sans-serif",
              letterSpacing: "0.05em"
            }}
          >
            {loading ? "..." : "Generate"}
          </button>
        </div>

        {/* Quick topics */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {TOPICS.slice(0, 3).map((t, i) => (
            <button
              key={i}
              onClick={() => { setTopic(t); generate(t); }}
              style={{
                background: "transparent",
                border: `1px solid ${BRAND.cyan}25`,
                borderRadius: "20px", padding: "4px 10px",
                color: BRAND.muted, fontSize: "10px",
                cursor: "pointer", fontFamily: "'Syne', sans-serif",
                transition: "all 0.2s"
              }}
              onMouseEnter={e => { e.target.style.borderColor = BRAND.cyan + "60"; e.target.style.color = BRAND.white; }}
              onMouseLeave={e => { e.target.style.borderColor = BRAND.cyan + "25"; e.target.style.color = BRAND.muted; }}
            >
              {t.length > 32 ? t.slice(0, 32) + "…" : t}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div style={{
          maxWidth: "480px", margin: "0 auto 16px",
          background: "#2D1215", border: "1px solid #FF4D6030",
          borderRadius: "10px", padding: "12px 16px",
          color: "#FF6B7A", fontSize: "12px", textAlign: "center"
        }}>{error}</div>
      )}

      {loading && (
        <div style={{ textAlign: "center", padding: "40px 0" }}>
          <div style={{ display: "inline-block" }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{
                display: "inline-block", width: "8px", height: "8px",
                borderRadius: "50%", background: BRAND.cyan,
                margin: "0 3px",
                animation: `bounce 1.2s ${i * 0.2}s infinite`,
              }} />
            ))}
          </div>
          <p style={{ color: BRAND.muted, fontSize: "12px", marginTop: "12px" }}>
            Crafting your carousel slides...
          </p>
          <style>{`@keyframes bounce { 0%,80%,100%{opacity:.3;transform:scale(.8)} 40%{opacity:1;transform:scale(1)} }`}</style>
        </div>
      )}

      {/* Carousel Preview */}
      {carousel && slides.length > 0 && (
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
          {/* Slide viewer */}
          <div style={{
            width: "100%", aspectRatio: "1/1",
            borderRadius: "16px", overflow: "hidden",
            border: `1px solid ${BRAND.cyan}20`,
            boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${BRAND.cyan}10`,
            position: "relative", marginBottom: "16px"
          }}>
            <SlideRenderer slide={slides[currentSlide]} index={currentSlide} total={total} />
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "16px" }}>
            <button
              onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
              disabled={currentSlide === 0}
              style={{
                background: currentSlide === 0 ? "rgba(255,255,255,0.04)" : BRAND.cyanDim,
                border: `1px solid ${currentSlide === 0 ? "rgba(255,255,255,0.06)" : BRAND.cyan + "40"}`,
                borderRadius: "8px", padding: "8px 16px",
                color: currentSlide === 0 ? BRAND.muted : BRAND.cyan,
                cursor: currentSlide === 0 ? "default" : "pointer",
                fontSize: "12px", fontWeight: 600, fontFamily: "'Syne', sans-serif"
              }}
            >← Prev</button>
            <span style={{ color: BRAND.muted, fontSize: "12px", minWidth: "60px", textAlign: "center" }}>
              {currentSlide + 1} / {total}
            </span>
            <button
              onClick={() => setCurrentSlide(Math.min(total - 1, currentSlide + 1))}
              disabled={currentSlide === total - 1}
              style={{
                background: currentSlide === total - 1 ? "rgba(255,255,255,0.04)" : BRAND.cyanDim,
                border: `1px solid ${currentSlide === total - 1 ? "rgba(255,255,255,0.06)" : BRAND.cyan + "40"}`,
                borderRadius: "8px", padding: "8px 16px",
                color: currentSlide === total - 1 ? BRAND.muted : BRAND.cyan,
                cursor: currentSlide === total - 1 ? "default" : "pointer",
                fontSize: "12px", fontWeight: 600, fontFamily: "'Syne', sans-serif"
              }}
            >Next →</button>
          </div>

          {/* Slide thumbnails */}
          <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "8px", marginBottom: "20px" }}>
            {slides.map((_, i) => (
              <div
                key={i}
                onClick={() => setCurrentSlide(i)}
                style={{
                  minWidth: "48px", height: "48px", borderRadius: "8px",
                  border: `2px solid ${i === currentSlide ? BRAND.cyan : "rgba(255,255,255,0.08)"}`,
                  background: i === currentSlide ? BRAND.cyanDim : BRAND.navyLight,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", fontSize: "10px", fontWeight: 700,
                  color: i === currentSlide ? BRAND.cyan : BRAND.muted,
                  transition: "all 0.2s"
                }}
              >
                {i + 1}
              </div>
            ))}
          </div>

          {/* Caption section */}
          <div style={{
            background: BRAND.navyLight,
            border: `1px solid rgba(255,255,255,0.06)`,
            borderRadius: "12px", padding: "16px", marginBottom: "12px"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <span style={{ color: BRAND.muted, fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em" }}>
                📝 CAPTION
              </span>
              <button
                onClick={copyCaption}
                style={{
                  background: copied ? "#00C85320" : BRAND.cyanDim,
                  border: `1px solid ${copied ? "#00C853" : BRAND.cyan + "40"}`,
                  borderRadius: "6px", padding: "4px 10px",
                  color: copied ? "#00C853" : BRAND.cyan,
                  fontSize: "10px", fontWeight: 700, cursor: "pointer",
                  fontFamily: "'Syne', sans-serif"
                }}
              >
                {copied ? "✓ Copied!" : "Copy"}
              </button>
            </div>
            <p style={{ color: BRAND.muted, fontSize: "12px", lineHeight: 1.6, margin: "0 0 10px 0" }}>
              {carousel.caption}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {carousel.hashtags?.slice(0, 8).map((tag, i) => (
                <span key={i} style={{
                  background: BRAND.cyanDim,
                  borderRadius: "4px", padding: "2px 6px",
                  color: BRAND.cyan, fontSize: "10px"
                }}>#{tag.replace("#", "")}</span>
              ))}
            </div>
          </div>

          {/* Regenerate */}
          <button
            onClick={() => generate()}
            style={{
              width: "100%", padding: "12px",
              background: "transparent",
              border: `1px solid ${BRAND.cyan}30`,
              borderRadius: "10px", color: BRAND.muted,
              fontSize: "12px", fontWeight: 600, cursor: "pointer",
              fontFamily: "'Syne', sans-serif", transition: "all 0.2s"
            }}
            onMouseEnter={e => { e.target.style.borderColor = BRAND.cyan + "60"; e.target.style.color = BRAND.white; }}
            onMouseLeave={e => { e.target.style.borderColor = BRAND.cyan + "30"; e.target.style.color = BRAND.muted; }}
          >
            ↻ Regenerate Carousel
          </button>
        </div>
      )}
    </div>
  );
}
