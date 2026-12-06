"use client";

import { useEffect, useRef, useState } from "react";
import { Banana, Battery, BottleWine, Check, Leaf, Recycle, ScanLine, TriangleAlert } from "lucide-react";

const examples = [
  { name: "Banana peel", Icon: Banana, category: "Wet / organic", color: "green", note: "Suitable organic scraps can continue to feedstock checks and digestion." },
  { name: "Plastic bottle", Icon: BottleWine, category: "Dry / recyclable", color: "blue", note: "Keep empty recyclable bottles separate. They do not enter the digester." },
  { name: "Used battery", Icon: Battery, category: "Domestic hazardous", color: "red", note: "Keep batteries separate for an authorized collection route. Never feed them into a digester." },
] as const;

export function SegregationDemo() {
  const [selected, setSelected] = useState(0);
  const [scanning, setScanning] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);
  const example = examples[selected];
  function classify(index: number) {
    if (timeout.current) clearTimeout(timeout.current);
    setSelected(index);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setScanning(!reduced);
    if (!reduced) timeout.current = setTimeout(() => setScanning(false), 650);
  }
  return (
    <div className="cycle-sorter">
      <div className="cycle-demo-header"><ScanLine size={17} aria-hidden="true" /><span>Try a little smarter sorting</span><span className="cycle-demo-badge">Simulated AI demo</span></div>
      <div className="cycle-item-options" aria-label="Choose an example to classify">
        {examples.map(({ name, Icon }, index) => <button key={name} type="button" aria-pressed={selected === index} onClick={() => classify(index)}><Icon size={20} aria-hidden="true" />{name}</button>)}
      </div>
      <div className={`cycle-scan-area ${scanning ? "is-scanning" : ""}`}>
        <div className={`cycle-scan-object ${example.color}`}><example.Icon size={44} strokeWidth={1.35} aria-hidden="true" /><i /><i /><i /><i /></div>
        <div className="cycle-scan-result" role="status" aria-live="polite" aria-atomic="true">{scanning ? <><ScanLine size={17} />Classifying example…</> : <><Check size={17} />{example.name}<strong>{example.category}</strong></>}</div>
      </div>
      <div className="cycle-bins">
        {examples.map(({ color }, index) => {
          const Icon = [Leaf, Recycle, TriangleAlert][index];
          return <div key={color} className={`cycle-bin-wrap ${color} ${selected === index && !scanning ? "is-selected" : ""}`}>
            <div className="cycle-bin-path" aria-hidden="true" />
            <div className="cycle-bin"><div className="cycle-bin-lid" /><Icon size={30} strokeWidth={1.25} aria-hidden="true" /><strong>{["Wet", "Dry", "Hazardous"][index]}</strong><span>{["Organic", "Recyclable", "Special handling"][index]}</span><i className="cycle-bin-wheel" /></div>
            <span className="cycle-bin-match">{selected === index && !scanning ? <><Check size={13} /> Matched</> : ["To digestion", "Own route", "Special route"][index]}</span>
          </div>;
        })}
      </div>
      <p className="cycle-sort-note">{example.note}</p>
      <p className="cycle-demo-disclaimer">Preset examples, not live recognition. HWAEM’s proposed colours; follow local waste-handling requirements.</p>
    </div>
  );
}
