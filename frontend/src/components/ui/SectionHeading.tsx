export function SectionHeading({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <div className="fade-up" style={{ marginBottom: 36, maxWidth: 680 }}>
      <p className="kicker">{kicker}</p>
      <h2 style={{ margin: "0 0 10px", fontSize: "clamp(28px, 4vw, 42px)" }}>{title}</h2>
      {text ? <p className="muted" style={{ margin: 0, lineHeight: 1.7 }}>{text}</p> : null}
    </div>
  );
}
