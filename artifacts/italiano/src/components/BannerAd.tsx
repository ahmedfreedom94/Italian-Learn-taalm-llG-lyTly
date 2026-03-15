import { useEffect, useRef } from "react";

const AD_CLIENT = "ca-app-pub-3322579866946140";
const AD_SLOT = "1119585755";

export default function BannerAd() {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    try {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {}
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(480px, 100vw)",
        background: "#f9f9f9",
        borderTop: "1px solid #e0e0e0",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: "0 -2px 10px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          fontSize: "9px",
          color: "#aaa",
          fontFamily: "sans-serif",
          alignSelf: "flex-start",
          padding: "2px 8px 0",
          letterSpacing: "0.5px",
          textTransform: "uppercase",
        }}
      >
        إعلان
      </div>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", width: "min(480px, 100vw)", height: "50px" }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={AD_SLOT}
        data-ad-format="banner"
        data-full-width-responsive="true"
      />
    </div>
  );
}
