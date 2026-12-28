import type { SVGProps } from "react";

type Direction = "right" | "left" | "down" | "external" | "plus";
const paths: Record<Direction, string> = {
  right: "M4.5 12h15m-6-6 6 6-6 6",
  left: "M19.5 12h-15m6-6-6 6 6 6",
  down: "M12 4.5v15m-6-6 6 6 6-6",
  external: "M7 17 17 7M7 7h10v10",
  plus: "M12 5v14M5 12h14",
};

export default function ReferenceArrow({
  direction = "right", className = "size-4", ...props
}: SVGProps<SVGSVGElement> & { direction?: Direction }) {
  return (
    <svg {...props} className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">
      <path d={paths[direction]} />
    </svg>
  );
}
