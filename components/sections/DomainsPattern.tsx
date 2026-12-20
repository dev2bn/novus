export function DomainsPattern() {
  const line = "rgba(255,255,255,0.045)";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ maskImage: "linear-gradient(to bottom, transparent 0, #000 240px)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 240px)" }}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 28% 45%, #000 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 28% 45%, #000 0%, transparent 100%)",
        }}
      />
      <svg className="absolute -top-24 -left-40 hidden h-[900px] w-[900px] md:block" viewBox="0 0 900 900" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1">
        <circle cx="450" cy="450" r="440" />
        <circle cx="450" cy="450" r="330" />
        <circle cx="450" cy="450" r="220" />
        <circle cx="450" cy="450" r="110" />
        <line x1="450" y1="0" x2="450" y2="900" />
        <line x1="0" y1="450" x2="900" y2="450" />
      </svg>
    </div>
  );
}