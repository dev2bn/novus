import type { ElementType } from "react";

type Props = { children: string; as?: ElementType; className?: string };

export function HoverText({ children, as: Tag = "p", className = "" }: Props) {
  return (
    <Tag className={`group/t ${className}`}>
      {children.split(" ").map((word, i) => (
        <span
          key={i}
          className="inline-block transition-[opacity,filter] duration-700 ease-out hover:opacity-100! hover:blur-none! hover:duration-150 group-hover/t:opacity-35 group-hover/t:grayscale"
        >
          {word}&nbsp;
        </span>
      ))}
    </Tag>
  );
}