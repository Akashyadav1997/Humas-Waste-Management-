import Image from "next/image";
import { stages, stageNumber } from "./stages";

export function Ecosystem({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`cycle-ecosystem${compact ? " cycle-ecosystem--closing" : ""}`}>
      <div className="cycle-ecosystem-media">
      <Image src="/images/waste-cycle/ecosystem-six-stages.webp" width={1536} height={1024}
        alt="Concept illustration of a circular community: a household, collection and sorting shed, biogas digesters, energy generator, compost bay and agricultural fields."
        sizes={compact ? "(max-width: 768px) 100vw, 55vw" : "(max-width: 768px) 100vw, 70vw"}
        preload={!compact} className="cycle-ecosystem-image" />
      <svg className="cycle-pathways" viewBox="0 0 1000 667" fill="none" aria-hidden="true">
        <defs><marker id={compact ? "cycle-arrow-end" : "cycle-arrow"} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="currentColor" /></marker></defs>
        <g markerEnd={`url(#${compact ? "cycle-arrow-end" : "cycle-arrow"})`}>
          <path d="M280 290 Q360 335 450 278" />
          <path d="M600 280 Q690 270 740 290" />
          <path d="M860 320 Q965 350 895 420" />
          <path d="M755 322 Q700 390 620 435" />
          <path d="M475 555 Q350 610 250 555" />
          <path className="cycle-return-path" d="M160 455 Q125 355 205 310" />
        </g>
      </svg>
      </div>
      {!compact && stages.map((stage, index) => (
        <a key={stage.id} href={`#${stage.id}`} className="cycle-hotspot" style={{ left: `${stage.x}%`, top: `${stage.y}%` }} aria-label={`${stageNumber(index)}: Explore ${stage.label}`}>
          <span className="cycle-hotspot-number">{stageNumber(index)}</span>
          <span className="cycle-hotspot-label">{stage.short}<small>{index === 1 ? "AI · Education · App" : index === 4 ? "Treated digestate" : ""}</small></span>
        </a>
      ))}
      <span className="cycle-art-caption">Concept ecosystem · illustrative</span>
    </div>
  );
}
