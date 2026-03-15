import { useState, useEffect, useRef } from "react";

const AD_CLIENT = "ca-app-pub-3322579866946140";
const AD_SLOT = "9965740765";

type Props = { onClose: () => void };

export default function InterstitialAd({ onClose }: Props) {
  const [countdown, setCountdown] = useState(5);
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    try {
      if (adRef.current && (window as any).adsbygoogle) {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.88)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Ad container */}
      <div
        style={{
          width: "min(340px, 92vw)",
          background: "#fff",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          position: "relative",
          minHeight: "280px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header label */}
        <div
          style={{
            background: "#f1f1f1",
            padding: "6px 14px",
            fontSize: "11px",
            color: "#777",
            fontFamily: "sans-serif",
            borderBottom: "1px solid #e0e0e0",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <span style={{ fontWeight: 600 }}>إعلان</span>
          <span style={{ marginLeft: "auto", fontSize: "10px" }}>Ad</span>
        </div>

        {/* Google Ad */}
        <div style={{ flex: 1, minHeight: "250px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{ display: "block", width: "100%", minHeight: "250px" }}
            data-ad-client={AD_CLIENT}
            data-ad-slot={AD_SLOT}
            data-ad-format="rectangle"
            data-full-width-responsive="true"
          />
        </div>
      </div>

      {/* Skip / Countdown button */}
      <div style={{ marginTop: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {countdown > 0 ? (
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              border: "3px solid rgba(255,255,255,0.4)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: "700",
              fontFamily: "sans-serif",
              background: "rgba(255,255,255,0.1)",
            }}
          >
            {countdown}
          </div>
        ) : (
          <button
            onClick={onClose}
            style={{
              background: "#fff",
              color: "#222",
              border: "none",
              borderRadius: "28px",
              padding: "12px 32px",
              fontSize: "15px",
              fontWeight: "700",
              fontFamily: "sans-serif",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "transform 0.1s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <span style={{ fontSize: "18px" }}>✕</span>
            تخطي الإعلان
          </button>
        )}
      </div>

      {/* Bottom note */}
      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", marginTop: "12px", fontFamily: "sans-serif" }}>
        {countdown > 0 ? `يمكنك التخطي بعد ${countdown} ثواني` : ""}
      </p>
    </div>
  );
}
