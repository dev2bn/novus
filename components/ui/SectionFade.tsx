type Props = { to: string; edge?: "top" | "bottom" };

const stops = [0, 0.013, 0.049, 0.104, 0.175, 0.259, 0.352, 0.45, 0.55, 0.648, 0.741, 0.825, 0.896, 0.951, 1];

export function SectionFade({ to, edge = "bottom" }: Props) {
  const top = edge === "top";
  const steps = stops
    .map((a, i) => `color-mix(in srgb, ${to} ${Math.round(a * 100)}%, transparent) ${Math.round((i / (stops.length - 1)) * 100)}%`)
    .join(", ");
  return (
    <div
      aria-hidden="true"
      data-sf=""
      className={`pointer-events-none absolute inset-x-0 z-[1] h-[calc(12rem+1px)] md:h-[calc(18rem+1px)] ${top ? "-top-px" : "-bottom-px"}`}
      style={{ background: `linear-gradient(to ${top ? "top" : "bottom"}, ${steps})` }}
    />
  );
}