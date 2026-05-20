import { useState } from "react";

const cocktails = [
  {
    id: 1,
    name_en: "Lucky Negroni",
    name_gr: "Λάκι Νεγκρόνι",
    desc_en: "Gin, Campari, sweet vermouth, orange peel",
    desc_gr: "Τζιν, Κάμπαρι, γλυκό βερμούτ, φλούδα πορτοκαλιού",
    price: 10,
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    name_en: "Midnight Sour",
    name_gr: "Μίντναϊτ Σάουρ",
    desc_en: "Bourbon, lemon juice, egg white, aromatic bitters",
    desc_gr: "Μπέρμπον, χυμό λεμονιού, ασπράδι αυγού, μπίτερς",
    price: 11,
    image: "https://images.unsplash.com/photo-1470338745628-171cf53de3a8?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    name_en: "Golden Hour",
    name_gr: "Γκόλντεν Άουερ",
    desc_en: "Tequila, passion fruit, lime, chili salt rim",
    desc_gr: "Τεκίλα, passion fruit, λάιμ, τσίλι αλάτι",
    price: 12,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    name_en: "Black Rose",
    name_gr: "Μπλακ Ρόουζ",
    desc_en: "Dark rum, blackberry, rosemary, ginger beer",
    desc_gr: "Σκούρο ρούμι, βατόμουρο, δεντρολίβανο, τζίντζερ μπιρ",
    price: 11,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    name_en: "Lucky Spritz",
    name_gr: "Λάκι Σπριτζ",
    desc_en: "Aperol, prosecco, elderflower, fresh mint",
    desc_gr: "Απερόλ, προσέκο, elderflower, φρέσκος δυόσμος",
    price: 10,
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name_en: "Smoky Mule",
    name_gr: "Σμόουκι Μιούλ",
    desc_en: "Mezcal, ginger beer, lime, smoked salt",
    desc_gr: "Μεζκάλ, τζίντζερ μπιρ, λάιμ, καπνιστό αλάτι",
    price: 12,
    image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?w=400&h=300&fit=crop",
  },
];

const langs = [
  { code: "gr", flag: "https://flagcdn.com/w40/gr.png", label: "Ελληνικά" },
  { code: "en", flag: "https://flagcdn.com/w40/gb.png", label: "English" },
];

export default function SoLucky() {
  const [lang, setLang] = useState("gr");
  const [selected, setSelected] = useState(null);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      fontFamily: "'Georgia', serif",
      color: "#f0ece4",
    }}>

      {/* ── HEADER ── */}
      <header style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(8,8,8,0.96)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.1)",
        padding: "0 28px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>

        {/* Brand — καθαρό και minimal */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Μικρή χρυσή γραμμή διακόσμηση */}
          <div style={{
            width: "3px",
            height: "28px",
            background: "#c9a84c",
            borderRadius: "2px",
          }} />
          <div>
            <div style={{
              fontSize: "18px",
              fontWeight: "700",
              letterSpacing: "0.22em",
              lineHeight: 1,
              color: "#f0ece4",
            }}>
              SO<span style={{ color: "#c9a84c" }}>LUCKY</span>
            </div>
            
          </div>
        </div>

        {/* Flag switcher */}
        <div style={{
          display: "flex",
          gap: "4px",
          padding: "4px",
          background: "rgba(255,255,255,0.03)",
          borderRadius: "50px",
          border: "1px solid rgba(201,168,76,0.12)",
        }}>
          {langs.map(l => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              title={l.label}
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
                background: lang === l.code ? "rgba(201,168,76,0.18)" : "transparent",
                outline: lang === l.code ? "2px solid #c9a84c" : "none",
                outlineOffset: "1px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
                padding: 0,
              }}
            >
              <img
                src={l.flag}
                alt={l.label}
                style={{
                  width: "22px",
                  height: "16px",
                  borderRadius: "2px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </button>
          ))}
        </div>
      </header>

      {/* ── HERO ── */}
      <div style={{
        textAlign: "center",
        padding: "52px 24px 40px",
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
        }}>
          <div style={{ flex: 1, maxWidth: "80px", height: "1px", background: "rgba(201,168,76,0.35)" }} />
          <span style={{
            fontSize: "clamp(13px, 2.5vw, 16px)",
            letterSpacing: "0.35em",
            color: "#c9a84c",
            textTransform: "uppercase",
            fontFamily: "sans-serif",
            fontWeight: "600",
            whiteSpace: "nowrap",
          }}>
            {lang === "en" ? "Special Cocktails" : "Special Cocktails"}
          </span>
          <div style={{ flex: 1, maxWidth: "80px", height: "1px", background: "rgba(201,168,76,0.35)" }} />
        </div>
      </div>

      {/* ── GRID ── */}
      <main style={{
        maxWidth: "760px",
        margin: "0 auto",
        padding: "0 16px 80px",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
          gap: "20px",
        }}>
          {cocktails.map((c) => (
            <div
              key={c.id}
              onClick={() => setSelected(selected === c.id ? null : c.id)}
              style={{
                background: "#111",
                border: `1px solid ${selected === c.id ? "rgba(201,168,76,0.45)" : "rgba(201,168,76,0.08)"}`,
                borderRadius: "18px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "border-color 0.25s, transform 0.25s",
                transform: selected === c.id ? "translateY(-3px)" : "translateY(0)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(201,168,76,0.3)";
                e.currentTarget.style.transform = "translateY(-3px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = selected === c.id
                  ? "rgba(201,168,76,0.45)"
                  : "rgba(201,168,76,0.08)";
                e.currentTarget.style.transform = selected === c.id
                  ? "translateY(-3px)"
                  : "translateY(0)";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "190px", overflow: "hidden" }}>
                <img
                  src={c.image}
                  alt={c.name_en}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "brightness(0.78)",
                    display: "block",
                  }}
                />
                <div style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "70px",
                  background: "linear-gradient(transparent, #111)",
                }} />

                {/* ── PRICE BADGE ── μικρότερο, elegant */}
                <div style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  background: "#c9a84c",
                  borderRadius: "50px",
                  padding: "5px 13px",
                  display: "flex",
                  alignItems: "baseline",
                  gap: "1px",
                }}>
                  <span style={{
                    fontSize: "10px",
                    fontWeight: "700",
                    color: "#080808",
                    fontFamily: "sans-serif",
                  }}>€</span>
                  <span style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    color: "#080808",
                    lineHeight: 1,
                    fontFamily: "sans-serif",
                    letterSpacing: "-0.3px",
                  }}>{c.price}</span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "16px 18px 18px" }}>
                <h3 style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  color: "#f0ece4",
                  margin: "0 0 7px",
                  letterSpacing: "0.04em",
                }}>
                  {lang === "en" ? c.name_en : c.name_gr}
                </h3>
                <p style={{
                  fontSize: "12px",
                  color: "rgba(240,236,228,0.4)",
                  margin: 0,
                  lineHeight: "1.65",
                }}>
                  {lang === "en" ? c.desc_en : c.desc_gr}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── FOOTER ── */}
        <div style={{
          textAlign: "center",
          marginTop: "56px",
          paddingTop: "24px",
          borderTop: "1px solid rgba(201,168,76,0.07)",
        }}>
          <p style={{
            fontSize: "8px",
            letterSpacing: "0.45em",
            color: "rgba(201,168,76,0.3)",
            textTransform: "uppercase",
            margin: 0,
            fontFamily: "sans-serif",
          }}>
            ✦ SoLucky Bar ✦
          </p>
        </div>
      </main>
    </div>
  );
}