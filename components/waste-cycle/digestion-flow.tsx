import { Flame, Sprout, Leaf } from "lucide-react";

export function DigestionFlow() {
  return <div className="cycle-digestion" aria-label="Suitable organic waste enters anaerobic digestion, which produces biogas for energy and digestate for treatment into fertilizer.">
    <div className="cycle-digestion-input"><Leaf size={18} aria-hidden="true" /><span>Suitable organics</span><b aria-hidden="true">→</b><strong>Anaerobic digestion</strong></div>
    <svg viewBox="0 0 350 48" fill="none" aria-hidden="true"><path d="M175 0V20H75V48M175 20H275V48" stroke="currentColor" strokeWidth="1.5" /><circle r="3" fill="currentColor"><animateMotion dur="4s" repeatCount="indefinite" path="M175 0V20H75V48" /></circle><circle r="3" fill="currentColor"><animateMotion dur="4s" repeatCount="indefinite" path="M175 0V20H275V48" /></circle></svg>
    <div className="cycle-digestion-outputs"><div><Flame size={22} aria-hidden="true" /><strong>Biogas</strong><span>Renewable energy</span></div><div><Sprout size={22} aria-hidden="true" /><strong>Digestate</strong><span>Treatment → Fertilizer</span></div></div>
  </div>;
}
