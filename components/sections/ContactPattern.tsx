export function ContactPattern() {
  const line = "rgba(9,11,14,0.06)";
  const top = "linear-gradient(to bottom, transparent 0, #000 240px)";
  const side = "radial-gradient(ellipse 75% 100% at 18% 60%, #000 0%, transparent 100%)";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ maskImage: top, WebkitMaskImage: top }}>
      <div className="absolute -right-32 -bottom-52 h-[560px] w-[760px] rounded-full opacity-[0.14] blur-[130px]" style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }} />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(-38deg, ${line} 0, ${line} 1px, transparent 1px, transparent 34px)`,
          maskImage: side,
          WebkitMaskImage: side,
        }}
      />
      <svg className="absolute top-1/2 -left-48 hidden h-[640px] w-[640px] -translate-y-1/2 md:block" viewBox="0 0 640 640" fill="none" stroke="rgba(9,11,14,0.1)" strokeWidth="1">
        <circle cx="320" cy="320" r="310" />
        <circle cx="320" cy="320" r="230" strokeDasharray="2 8" />
        <path d="M320 10 A310 310 0 0 1 630 320" strokeOpacity="0.9" />
      </svg>
    </div>
  );
}