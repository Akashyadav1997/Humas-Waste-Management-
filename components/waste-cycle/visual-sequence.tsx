"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";

type View = { image: string; title: string; explanation: string; alt: string; kind: string; focus?: string; zoom?: number };
const ecosystem = "ecosystem-six-stages.webp";
const concept = "Concept illustration";
const photo = "Illustrative stock photograph";
const kitchen: View = { image: "kitchen-waste.webp", title: "Prepare & separate", explanation: "Separate vegetable peels and suitable food scraps while preparing a meal. Keeping plastics and other contaminants out at the source makes the next stage more effective.", alt: "Vegetable scraps being separated at a kitchen worktop", kind: photo };
const collection: View = { image: ecosystem, title: "Keep streams apart", explanation: "Separate containers keep wet organics, dry recyclables and domestic hazardous waste apart. The proposed green, blue and red categories are shown in the ecosystem; local collection requirements still apply.", alt: "Concept of separate green, blue and red bins next to a household", kind: concept, focus: "23% 40%", zoom: 2.1 };
const digester: View = { image: "digestion-cutaway.webp", title: "Inside the digester", explanation: "Prepared organic feedstock enters the sealed tank. Microorganisms work without oxygen. Biogas is collected above the slurry; digestate leaves through a separate lower outlet. These are parallel outputs.", alt: "Cutaway of a sealed digester showing feedstock inlet, slurry, gas headspace and two separate outlets", kind: concept };
const treatment: View = { image: "digestate-treatment.webp", title: "Treat, mature & test", explanation: "Digestate needs appropriate treatment and stabilization. Separation, maturation and quality checks are illustrated here. Only suitable material proceeds to use as organic fertilizer or a soil amendment.", alt: "Concept sequence of digestate separation, compost maturation bays, sample testing and cultivated soil", kind: concept };
const soil: View = { image: "organic-compost.webp", title: "Return nutrients", explanation: "Suitable, treated material can return organic matter and nutrients to the soil. This soil-handling photograph illustrates the application; it is not a photograph of HWAEM fertilizer.", alt: "Gloved hands inspecting soil outdoors", kind: photo };
const farmer: View = { image: "farmers-agriculture.webp", title: "Nourish the next crop", explanation: "Farmers connect soil care with food production. Appropriate fertilizer use can support soil health and crops. This farmer in Amaravati illustrates that human connection; no HWAEM partnership is implied.", alt: "Indian farmer standing in an agricultural field in Amaravati", kind: "Documentary photograph · Amaravati, India" };

const sequences: Record<string, readonly View[]> = {
  "kitchen-waste": [kitchen, collection, { image: ecosystem, title: "Collect suitable organics", explanation: "Source-separated organic waste moves to collection and feedstock checks. The sorting shed and vehicle are a concept of that connection, before material enters digestion.", alt: "Concept sorting and collection shed with a waste collection vehicle", kind: concept, focus: "53% 28%", zoom: 1.9 }],
  segregation: [collection, { image: "waste-segregation.webp", title: "Separate other routes", explanation: "Dry recyclable materials have their own collection route. Batteries and domestic hazardous materials need authorized handling. Neither stream belongs in the organic digester.", alt: "A person separating plastic bottles into a dedicated recycling container", kind: photo }, { ...digester, title: "Only organics continue", explanation: "After sorting and feedstock checks, only suitable organic waste continues toward digestion. AI, education and app reports support this segregation stage." }],
  biogas: [{ image: "biogas-facility.webp", title: "See the infrastructure", explanation: "This real anaerobic digestion and composting site shows the scale of processing infrastructure. It is a reference facility in Sundern, Germany, not HWAEM’s proposed site.", alt: "Aerial view of anaerobic digestion and composting infrastructure in Germany", kind: "Thzorro77 · CC BY-SA 4.0 · Germany" }, digester, { ...treatment, title: "Two useful outputs", explanation: "Biogas follows the energy route. Digestate follows a separate treatment route, illustrated here. Energy production does not turn biogas into compost: both routes begin at digestion." }],
  "renewable-energy": [{ ...digester, title: "Recover the gas", explanation: "Biogas is collected from the digester headspace and cleaned for its intended use. The upper outlet in this cutaway is separate from the lower digestate outlet." }, { image: "renewable-energy.webp", title: "Put energy to work", explanation: "Suitably cleaned biogas can fuel cooking. A real stove flame illustrates this application; the fuel in this stock photograph is not verified as biogas.", alt: "Blue flames beneath a pot on a cooking stove", kind: photo }, { image: ecosystem, title: "Generate or upgrade", explanation: "Biogas can also fuel suitable electricity-generation equipment. With additional purification and upgrading, it can become biomethane. These are potential applications, not current HWAEM operations.", alt: "Concept of an enclosed energy generator connected to a biogas facility", kind: concept, focus: "87% 62%", zoom: 2.1 }],
  "organic-compost": [treatment, soil, farmer],
  farmers: [soil, farmer, { ...kitchen, title: "Food returns home", explanation: "The harvest becomes food for our kitchens. Keeping the next meal’s suitable scraps separate starts the cycle again: a physical return from soil to food to organic waste." }],
};

function Picture({ view, thumbnail = false }: { view: View; thumbnail?: boolean }) {
  return <Image src={`/images/waste-cycle/${view.image}`} alt={thumbnail ? "" : view.alt} fill sizes={thumbnail ? "150px" : "(max-width: 768px) 92vw, 800px"} style={{ objectFit: "cover", transform: `scale(${view.zoom ?? 1})`, transformOrigin: view.focus ?? "center" }} />;
}

export function VisualSequence({ stageId }: { stageId: string }) {
  const views = sequences[stageId];
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const view = views[selected];
  function open(index: number) {
    setSelected(index);
    dialog.current?.showModal();
  }
  return <div className="cycle-visual-sequence">
    <p className="cycle-sequence-label"><span>See how it works</span><span><Maximize2 size={12} aria-hidden="true" /> Explore the images</span></p>
    <div className="cycle-sequence-thumbs">{views.map((item, index) => <button type="button" className="cycle-sequence-thumb" key={item.title} onClick={event => { opener.current = event.currentTarget; open(index); }} aria-label={`Explore image ${index + 1}: ${item.title}`} aria-haspopup="dialog"><span className="cycle-thumb-image"><Picture view={item} thumbnail /><span aria-hidden="true">{index + 1}</span></span><strong>{item.title}</strong></button>)}</div>
    <dialog ref={dialog} className="cycle-image-dialog" aria-labelledby={`${stageId}-visual-title`} onClose={() => opener.current?.focus({ preventScroll: true })} onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="cycle-dialog-inner">
        <header><span>THE LIVING CYCLE <span>/ A closer look</span></span><button type="button" className="cycle-dialog-close" onClick={() => dialog.current?.close()} aria-label="Close image explanation"><X size={23} aria-hidden="true" /></button></header>
        <div className="cycle-dialog-body">
          <div className="cycle-detail-image" key={view.image + view.title}><Picture view={view} />{view.image === "digestion-cutaway.webp" && <div className="cycle-image-callouts" aria-hidden="true"><span style={{ left: "5%", top: "24%" }}>Organic input</span><span style={{ left: "43%", top: "12%" }}>Oxygen-free tank</span><span style={{ right: "3%", top: "3%" }}>Biogas → energy</span><span style={{ right: "2%", bottom: "5%" }}>Digestate → treatment</span></div>}</div>
          <div className="cycle-detail-copy" aria-live="polite" aria-atomic="true"><span className="cycle-detail-counter">IMAGE {selected + 1} OF {views.length}</span><h3 id={`${stageId}-visual-title`}>{view.title}</h3><p>{view.explanation}</p><small>{view.kind}</small><div className="cycle-detail-controls"><button type="button" disabled={selected === 0} onClick={() => setSelected(i => i - 1)}>Previous image</button><button type="button" disabled={selected === views.length - 1} onClick={() => setSelected(i => i + 1)}>Next image</button></div></div>
        </div>
        <nav aria-label="Images in this chapter" className="cycle-detail-nav">{views.map((item, index) => <button key={item.title} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index}><span>{index + 1}</span>{item.title}</button>)}</nav>
      </div>
    </dialog>
  </div>;
}
