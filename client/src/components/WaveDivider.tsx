/*
Design: Optimismo Mediterráneo Orgánico
- Divisores SVG ondulados que evocan el mar
- Transiciones fluidas entre secciones
*/

interface WaveDividerProps {
  className?: string;
  flip?: boolean;
  color?: string;
}

export default function WaveDivider({ className = "", flip = false, color = "currentColor" }: WaveDividerProps) {
  return (
    <div className={`w-full ${className}`} style={{ transform: flip ? "scaleY(-1)" : "none" }}>
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,0 C150,80 350,80 600,50 C850,20 1050,80 1200,50 L1200,120 L0,120 Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
