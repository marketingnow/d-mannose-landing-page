import { useState } from "react";

const mainImages = [
  "https://healthlabsnutra.com/d-mannose-26/hero-holding-product.jpg",
  "https://healthlabsnutra.com/d-mannose-26/product-flatlay-cranberry.jpg",
  "https://healthlabsnutra.com/d-mannose-26/product-flatlay-linen.jpg",
  "https://healthlabsnutra.com/d-mannose-26/product-lifestyle-shelf.jpg",
];

const thumbnails = mainImages.slice(1);

const packages = [
  { name: "1 Bottle — 60 Day Supply", perBottle: "$29.99 per bottle", total: "$29.99", badges: [] },
  { name: "3 Bottles — 180 Day Supply", perBottle: "$23.33 per bottle", total: "$69.99", badges: [{ label: "Free Shipping", bg: "#2E8B2E" }] },
  { name: "6 Bottles — 360 Day Supply", perBottle: "$19.99 per bottle", total: "$119.99", badges: [{ label: "Free Shipping", bg: "#2E8B2E" }, { label: "Best Value", bg: "#C0392B" }] },
];

const benefitTags = ["✓ Clinically Dosed", "✓ No Fillers", "✓ Vegan", "✓ Lab Tested"];

export default function OfferSection() {
  const [activeImage, setActiveImage] = useState(mainImages[0]);
  const [selectedPkg, setSelectedPkg] = useState(0);

  return (
    <section
      id="offer"
      style={{ backgroundColor: "#FFFFFF", borderTop: "3px solid #C0392B", width: "100%" }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "100px 40px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "start",
        }}
        className="offer-grid"
      >
        {/* LEFT — Images */}
        <div className="offer-images">
          <img
            src={activeImage}
            alt="Product"
            style={{ width: "100%", borderRadius: 16, objectFit: "cover", display: "block" }}
          />
          <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
            {thumbnails.map((src) => (
              <img
                key={src}
                src={src}
                alt="Thumbnail"
                onClick={() => setActiveImage(src)}
                style={{
                  width: "30%",
                  borderRadius: 10,
                  objectFit: "cover",
                  cursor: "pointer",
                  border: activeImage === src ? "2px solid #C0392B" : "2px solid transparent",
                  display: "block",
                }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — Purchase Details */}
        <div className="offer-details">
          {/* Eyebrow */}
          <p style={{ fontSize: 12, fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase", letterSpacing: "0.1em", color: "#9A9A9A", marginBottom: 8 }}>
            HealthLabs Nutra — D-Mannose 1000mg
          </p>

          {/* Title */}
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 500, color: "#1C1C1C", marginBottom: 8 }}>
            Extra Strength D-Mannose
          </h2>

          {/* Stars */}
          <div style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ color: "#C0392B", fontSize: 15 }}>★★★★★</span>
            <span style={{ fontSize: 13, color: "#9A9A9A" }}>4.9 out of 5 — 2,847 reviews</span>
          </div>

          {/* Description */}
          <p style={{ fontSize: 15, fontFamily: "'DM Sans', sans-serif", color: "#5C5C6E", lineHeight: 1.75, marginBottom: 24 }}>
            Pure D-Mannose at the clinical 2,000mg daily dose. No fillers, no sweeteners, no gut disruption. Just the ingredient that works.
          </p>

          {/* Benefit Tags */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
            {benefitTags.map((tag) => (
              <span
                key={tag}
                style={{ background: "#FDECEA", color: "#C0392B", fontSize: 12, fontWeight: 500, borderRadius: 20, padding: "4px 12px" }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Package Selector */}
          <p style={{ fontSize: 13, fontWeight: 500, color: "#1C1C1C", marginBottom: 12 }}>Select your package</p>

          {packages.map((pkg, i) => (
            <div
              key={pkg.name}
              onClick={() => setSelectedPkg(i)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "16px 20px",
                border: selectedPkg === i ? "2px solid #C0392B" : "1.5px solid #E8E4E0",
                borderRadius: 10,
                cursor: "pointer",
                marginBottom: 10,
                transition: "all 0.2s ease",
                background: selectedPkg === i ? "rgba(192,57,43,0.03)" : "transparent",
              }}
            >
              {/* Radio */}
              <div
                style={{
                  width: 20,
                  height: 20,
                  minWidth: 20,
                  borderRadius: "50%",
                  border: selectedPkg === i ? "1.5px solid #C0392B" : "1.5px solid #E8E4E0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {selectedPkg === i && (
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#C0392B" }} />
                )}
              </div>

              {/* Details */}
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 15, fontWeight: 600, color: "#1C1C1C" }}>{pkg.name}</p>
                <p style={{ fontSize: 13, color: "#9A9A9A" }}>{pkg.perBottle}</p>
              </div>

              {/* Price + Badges */}
              <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                <span style={{ fontSize: 18, fontWeight: 600, color: "#1C1C1C" }}>{pkg.total}</span>
                {pkg.badges.length > 0 && (
                  <div style={{ display: "flex", gap: 4 }}>
                    {pkg.badges.map((b) => (
                      <span key={b.label} style={{ background: b.bg, color: "#fff", fontSize: 11, fontWeight: 500, borderRadius: 20, padding: "3px 10px", whiteSpace: "nowrap" }}>
                        {b.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Add to Cart */}
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: 56,
              background: "#C0392B",
              color: "#fff",
              fontSize: 17,
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 500,
              letterSpacing: "0.04em",
              borderRadius: 4,
              border: "none",
              cursor: "pointer",
              marginTop: 20,
              transition: "all 0.2s ease",
              textDecoration: "none",
            }}
            className="offer-cta-btn"
          >
            Add to Cart — {packages[selectedPkg].total} →
          </a>

          {/* Trust Strip */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", marginTop: 16, borderTop: "1px solid #F0EDED", paddingTop: 16, fontSize: 12, color: "#AEAEAE" }}>
            <span>🔒 Secure checkout</span>
            <span>↩ 30-day money-back guarantee</span>
            <span>📦 Ships in 24hrs</span>
            <span>✓ Lab tested & verified</span>
          </div>

          {/* Payment Icons */}
          <p style={{ fontSize: 11, color: "#CBCBCB", marginTop: 10 }}>
            Visa · Mastercard · Amex · PayPal · Apple Pay · Google Pay
          </p>
        </div>
      </div>

      <style>{`
        .offer-cta-btn:hover {
          background: #A93226 !important;
          transform: translateY(-1px);
        }
        @media (max-width: 768px) {
          .offer-grid {
            grid-template-columns: 1fr !important;
            padding: 64px 24px !important;
            gap: 40px !important;
          }
          .offer-images {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
