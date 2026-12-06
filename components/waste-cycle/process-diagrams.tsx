import type { ReactNode } from "react";

type FigureProps = { caption: string; label: string; children: ReactNode; viewBox: string };

function Figure({ caption, label, children, viewBox }: FigureProps) {
  return (
    <figure className="cycle-diagram">
      <svg viewBox={viewBox} role="img" aria-label={label}>
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Title({ x, y, children }: { x: number; y: number; children: string }) {
  return <text className="cycle-node-title" x={x} y={y} textAnchor="middle">{children}</text>;
}

function Detail({ x, y, children }: { x: number; y: number; children: string }) {
  return <text className="cycle-node-detail" x={x} y={y} textAnchor="middle">{children}</text>;
}

export function KitchenFlow() {
  return (
    <Figure viewBox="0 0 430 96" label="Food preparation, organic scraps, and collection in the green bin, which continues to sorting." caption="Prepare, separate, then the green bin continues to sorting.">
      <rect className="cycle-node-shape" x="8" y="22" width="92" height="52" rx="4" />
      <Title x={54} y={44}>Prepare</Title>
      <Detail x={54} y={60}>Peels & scraps</Detail>
      <path className="cycle-flow-draw" pathLength={1} d="M100 48 H138" />
      <rect className="cycle-node-shape" x="138" y="22" width="92" height="52" rx="4" />
      <Title x={184} y={44}>Collect</Title>
      <Detail x={184} y={60}>Keep it separate</Detail>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M230 48 H268" />
      <rect className="cycle-node-shape cycle-node-shape--forward" x="268" y="16" width="78" height="64" rx="5" />
      <Title x={307} y={42}>Green bin</Title>
      <Detail x={307} y={58}>Organic</Detail>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M346 48 H398" />
      <Detail x={412} y={44}>Sort</Detail>
    </Figure>
  );
}

export function SegregationStreams() {
  return (
    <Figure viewBox="0 0 430 118" label="Three waste streams. Wet organic waste continues to digestion. Dry recyclables and domestic hazardous waste follow their own routes." caption="Only suitable organics continue toward digestion.">
      <rect className="cycle-node-shape cycle-node-shape--forward" x="8" y="8" width="118" height="28" rx="4" />
      <Title x={67} y={26}>Wet / organic</Title>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M126 22 H250" />
      <Title x={318} y={26}>To digestion</Title>
      <rect className="cycle-node-shape" x="8" y="46" width="118" height="28" rx="4" />
      <Title x={67} y={64}>Dry / recyclable</Title>
      <path className="cycle-flow-draw" pathLength={1} d="M126 60 H210" />
      <Detail x={292} y={64}>Own collection route</Detail>
      <rect className="cycle-node-shape" x="8" y="84" width="118" height="28" rx="4" />
      <Title x={67} y={102}>Hazardous</Title>
      <path className="cycle-flow-draw" pathLength={1} d="M126 98 H210" />
      <Detail x={300} y={102}>Authorized handling</Detail>
    </Figure>
  );
}

export function DigesterCutaway() {
  return (
    <Figure viewBox="0 0 460 168" label="Conceptual cutaway of an anaerobic digester. Organic feedstock enters an oxygen-free tank, biogas leaves from the top, and digestate leaves from the base." caption="Conceptual cutaway. Not an HWAEM facility or an engineering drawing.">
      <Detail x={48} y={78}>Feedstock</Detail>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M78 72 H128" />
      <path className="cycle-node-shape" d="M128 36 H248 V132 H128 Z" />
      <ellipse className="cycle-node-shape" cx="188" cy="36" rx="60" ry="14" />
      <path d="M136 92 H240" stroke="currentColor" strokeOpacity="0.35" />
      <circle className="cycle-bubble" cx="162" cy="108" r="3.2" />
      <circle className="cycle-bubble" cx="188" cy="116" r="2.4" style={{ animationDelay: ".8s" }} />
      <circle className="cycle-bubble" cx="214" cy="104" r="2.8" style={{ animationDelay: "1.5s" }} />
      <Title x={188} y={62}>Oxygen-free</Title>
      <Detail x={188} y={78}>Digestion</Detail>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M188 22 V10 H300" />
      <Title x={368} y={14}>Biogas</Title>
      <Detail x={368} y={28}>to energy</Detail>
      <path className="cycle-flow-draw" pathLength={1} d="M188 132 V150 H300" />
      <Title x={372} y={146}>Digestate</Title>
      <Detail x={372} y={160}>to treatment</Detail>
    </Figure>
  );
}

export function EnergyDistribution() {
  return (
    <Figure viewBox="0 0 460 166" label="Biogas can be cleaned for cooking or electricity, or upgraded to biomethane. Upgrading is required before biomethane use." caption="Potential uses. Purification and upgrading come before biomethane.">
      <rect className="cycle-node-shape cycle-node-shape--forward" x="8" y="58" width="78" height="36" rx="4" />
      <Title x={47} y={80}>Biogas</Title>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M86 76 H124" />
      <rect className="cycle-node-shape" x="124" y="50" width="108" height="52" rx="4" />
      <Title x={178} y={72}>Clean gas</Title>
      <Detail x={178} y={88}>for its intended use</Detail>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M232 64 H268 V28 H300" />
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M232 76 H300" />
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M232 88 H268 V124 H300" />
      <rect className="cycle-node-shape" x="300" y="10" width="148" height="32" rx="4" />
      <Title x={374} y={30}>Cooking</Title>
      <rect className="cycle-node-shape" x="300" y="58" width="148" height="32" rx="4" />
      <Title x={374} y={78}>Electricity</Title>
      <rect className="cycle-node-shape" x="300" y="106" width="148" height="48" rx="4" />
      <Title x={374} y={126}>Biomethane</Title>
      <Detail x={374} y={144}>After upgrading</Detail>
    </Figure>
  );
}

export function CompostProcess() {
  return (
    <Figure viewBox="0 0 460 86" label="Digestate is treated, stabilized, and tested before it can be used as organic fertilizer or a soil amendment." caption="Treat, stabilize, and test before anything returns to soil.">
      <rect className="cycle-node-shape" x="6" y="22" width="78" height="42" rx="4" />
      <Title x={45} y={47}>Digestate</Title>
      <path className="cycle-flow-draw" pathLength={1} d="M84 43 H102" />
      <rect className="cycle-node-shape" x="102" y="22" width="78" height="42" rx="4" />
      <Title x={141} y={47}>Treat</Title>
      <path className="cycle-flow-draw" pathLength={1} d="M180 43 H198" />
      <rect className="cycle-node-shape" x="198" y="22" width="70" height="42" rx="4" />
      <Title x={233} y={47}>Test</Title>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M268 43 H286" />
      <rect className="cycle-node-shape cycle-node-shape--forward" x="286" y="16" width="86" height="54" rx="4" />
      <Title x={329} y={38}>Fertilizer</Title>
      <Detail x={329} y={54}>if suitable</Detail>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M372 43 H404" />
      <Detail x={430} y={40}>Soil</Detail>
    </Figure>
  );
}

export function FarmReturn() {
  return (
    <Figure viewBox="0 0 460 108" label="Organic fertilizer supports soil and roots, then crops, harvest, and food returning to the household." caption="Fertilizer, soil, harvest — food returns to the kitchen.">
      <rect className="cycle-node-shape cycle-node-shape--forward" x="8" y="18" width="78" height="40" rx="4" />
      <Title x={47} y={42}>Fertilizer</Title>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M86 38 H104" />
      <rect className="cycle-node-shape" x="104" y="18" width="70" height="40" rx="4" />
      <Title x={139} y={42}>Soil & crops</Title>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M174 38 H192" />
      <rect className="cycle-node-shape" x="192" y="18" width="70" height="40" rx="4" />
      <Title x={227} y={42}>Harvest</Title>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M262 38 H280" />
      <rect className="cycle-node-shape" x="280" y="18" width="78" height="40" rx="4" />
      <Title x={319} y={42}>Kitchen</Title>
      <path className="cycle-flow-draw cycle-flow-forward" pathLength={1} d="M358 38 H390 V78 H250" />
      <Detail x={210} y={96}>Kitchen scraps begin the cycle again</Detail>
    </Figure>
  );
}
