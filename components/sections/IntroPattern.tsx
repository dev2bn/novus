export function IntroPattern() {
  const dot = "rgba(11,11,12,0.14)";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ maskImage: "linear-gradient(to bottom, transparent 0, #000 240px)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 240px)" }}>
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${dot} 1px, transparent 1.5px)`,
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 60% 70% at 22% 55%, #000 0%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 70% at 22% 55%, #000 0%, transparent 100%)",
        }}
      />
      <svg className="absolute top-1/2 -left-32 hidden h-[760px] w-[760px] -translate-y-1/2 md:block" viewBox="0 0 760 760" fill="none" stroke="rgba(11,11,12,0.09)" strokeWidth="1">
        <rect x="120" y="120" width="520" height="520" transform="rotate(12 380 380)" />
        <rect x="200" y="200" width="360" height="360" transform="rotate(-8 380 380)" />
        <line x1="0" y1="380" x2="760" y2="380" />
      </svg>
    </div>
  );
}