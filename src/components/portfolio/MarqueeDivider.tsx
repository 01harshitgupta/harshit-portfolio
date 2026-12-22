interface MarqueeDividerProps {
  text?: string;
}

export default function MarqueeDivider({
  text = "BUILDING SYSTEMS — SHIPPING FAST",
}: MarqueeDividerProps) {
  const items = Array.from({ length: 8 }, (_, i) => i);
  return (
    <div className="pf-marquee-wrap" aria-hidden="true">
      <div className="pf-marquee-track">
        {items.map((idx) => (
          <span key={idx} className="pf-marquee-item">
            <span>{text}</span>
            <span className="pf-marquee-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
