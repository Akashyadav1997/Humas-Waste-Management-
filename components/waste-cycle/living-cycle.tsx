"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Leaf, Mouse, RotateCcw } from "lucide-react";
import { stages, stageNumber } from "./stages";
import { Ecosystem } from "./ecosystem";
import { SegregationDemo } from "./segregation-demo";
import { VisualSequence } from "./visual-sequence";
import { CompostProcess, DigesterCutaway, EnergyDistribution, FarmReturn, KitchenFlow, SegregationStreams } from "./process-diagrams";

const CHAPTER_VH = 120;
const HOLD = 0.78;
const TRANSITION = 0.22;

export function LivingCycle() {
  const rootRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [cinematic, setCinematic] = useState(false);
  const [inJourney, setInJourney] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = rootRef.current!;
    const journey = journeyRef.current!;
    const media = gsap.matchMedia();
    let step = 0;
    let enhanced = false;
    let navigationFrame = 0;
    const headerHeight = () => document.querySelector(".navbar")?.getBoundingClientRect().height ?? 85;
    const applyHeader = () => root.style.setProperty("--cycle-header", `${headerHeight()}px`);

    function goToChapter(hash: string, smooth: boolean) {
      const index = stages.findIndex(stage => `#${stage.id}` === hash);
      if (index < 0) return false;
      const top = enhanced
        ? journey.getBoundingClientRect().top + window.scrollY - headerHeight() + index * step + 2
        : document.getElementById(stages[index].id)!.getBoundingClientRect().top + window.scrollY - headerHeight() - 16;
      window.scrollTo({ top, behavior: smooth && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant" });
      return true;
    }
    function onClick(event: MouseEvent) {
      const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      if (goToChapter(anchor.hash, true)) {
        event.preventDefault();
        history.pushState(null, "", anchor.hash);
      }
    }
    function onHashChange() {
      cancelAnimationFrame(navigationFrame);
      navigationFrame = requestAnimationFrame(() => {
        navigationFrame = requestAnimationFrame(() => goToChapter(location.hash, false));
      });
    }
    applyHeader();
    ScrollTrigger.addEventListener("refreshInit", applyHeader);
    root.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);

    media.add("(min-width: 769px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
      enhanced = true;
      setCinematic(true);
      journey.classList.add("is-cinematic");
      const scenes = gsap.utils.toArray<HTMLElement>(".cycle-scene", journey);
      function measure() {
        applyHeader();
        step = window.innerHeight * (CHAPTER_VH / 100);
        journey.style.height = `${step * stages.length + window.innerHeight - headerHeight()}px`;
      }
      measure();
      ScrollTrigger.addEventListener("refreshInit", measure);
      gsap.set(scenes.slice(1), { autoAlpha: 0 });

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: journey,
          start: () => `top top+=${headerHeight()}`,
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: self => {
            const index = Math.min(stages.length - 1, Math.floor(self.progress * stages.length + 0.11));
            setActive(current => current === index ? current : index);
          },
          onToggle: self => setInJourney(self.isActive),
        },
      });
      timeline.to({}, { duration: stages.length });

      scenes.forEach((scene, index) => {
        const copy = scene.querySelector(".cycle-chapter-copy");
        const picture = scene.querySelector(".cycle-scene-photo");
        const photoFrame = scene.querySelector(".cycle-photo-frame");
        const frames = scene.querySelectorAll(".cycle-sequence-thumb");
        const flows = scene.querySelectorAll(".cycle-flow-draw");
        const start = index === 0 ? 0 : index - TRANSITION;
        if (index > 0) {
          const incoming = scene.querySelectorAll(".cycle-scene-content, .cycle-scene-footer, .cycle-giant-number, .cycle-photo-credit");
          const outgoing = scenes[index - 1].querySelectorAll(".cycle-scene-content, .cycle-scene-footer, .cycle-giant-number, .cycle-photo-credit");
          timeline.fromTo(scene, { autoAlpha: 0 }, { autoAlpha: 1, duration: TRANSITION * 0.62 }, start);
          timeline.to(outgoing, { autoAlpha: 0, duration: TRANSITION * 0.28 }, start);
          timeline.set(incoming, { autoAlpha: 0 }, start);
          timeline.fromTo(incoming, { autoAlpha: 0 }, { autoAlpha: 1, duration: TRANSITION * 0.48, immediateRender: false }, start + TRANSITION * 0.36);
          if (copy) timeline.fromTo(copy, { y: 20 }, { y: 0, duration: TRANSITION * 0.48, immediateRender: false }, start + TRANSITION * 0.36);
        }
        if (picture) {
          timeline.fromTo(picture, { scale: 1.06 }, { scale: 1, duration: index === 0 ? HOLD : 1, immediateRender: index === 0 }, start);
        }
        if (photoFrame && index > 0) {
          // The soil-to-farm transition expands from the same part of the image.
          const from = index === 5 ? "circle(28% at 25% 65%)" : index === 4 ? "inset(0% 35% 0% 0%)" : "inset(14% 0% 0% 0%)";
          const to = index === 5 ? "circle(130% at 25% 65%)" : "inset(0% 0% 0% 0%)";
          timeline.fromTo(photoFrame, { clipPath: from }, { clipPath: to, duration: TRANSITION, ease: "power2.out", immediateRender: false }, start);
        }
        if (frames.length && index > 0) {
          timeline.set(frames, { y: 10, opacity: 0 }, start);
          timeline.to(frames, { y: 0, opacity: 1, duration: .08, stagger: .04 }, index - .16);
        }
        if (flows.length) {
          if (index === 0) timeline.set(flows, { "--draw": 0 }, 0);
          else timeline.fromTo(flows, { "--draw": 1 }, { "--draw": 0, duration: TRANSITION, stagger: 0.02, immediateRender: false }, start);
        }
      });

      gsap.fromTo(".cycle-hero-art-motion", { scale: 1 }, {
        scale: 1.04,
        ease: "none",
        scrollTrigger: { trigger: ".cycle-hero", start: "top top", end: "bottom top", scrub: 0.6 },
      });

      return () => {
        enhanced = false;
        setCinematic(false);
        journey.classList.remove("is-cinematic");
        journey.style.removeProperty("height");
        ScrollTrigger.removeEventListener("refreshInit", measure);
      };
    }, root);

    const observer = new IntersectionObserver(entries => {
      if (!enhanced) entries.forEach(entry => { if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index)); });
    }, { rootMargin: "-20% 0px -45% 0px", threshold: 0 });
    root.querySelectorAll(".cycle-scene").forEach(scene => observer.observe(scene));
    const journeyObserver = new IntersectionObserver(([entry]) => { if (!enhanced) setInJourney(entry.isIntersecting); }, { threshold: 0, rootMargin: "-15% 0px -50% 0px" });
    journeyObserver.observe(journey);
    let frame = requestAnimationFrame(() => { ScrollTrigger.refresh(); onHashChange(); });
    function onLoad() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        frame = requestAnimationFrame(onHashChange);
      });
    }
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    root.setAttribute("data-cycle-ready", "true");
    return () => {
      root.removeAttribute("data-cycle-ready");
      cancelAnimationFrame(frame);
      cancelAnimationFrame(navigationFrame);
      observer.disconnect();
      journeyObserver.disconnect();
      media.revert();
      root.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
      ScrollTrigger.removeEventListener("refreshInit", applyHeader);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return <div className="living-cycle" ref={rootRef}>
    <section className="cycle-hero" id="cycle-start" aria-labelledby="cycle-title">
      <div className="cycle-hero-copy">
        <div className="cycle-eyebrow">The living cycle</div>
        <h1 id="cycle-title">Everything <br />comes <br /><em>full circle.</em></h1>
        <p className="cycle-hero-accent">From waste to worth.</p>
        <p className="cycle-hero-description">Discover how everyday organic waste can become renewable energy, healthier soil and a more sustainable future.</p>
        <div className="cycle-hero-actions"><a className="button" href="#kitchen-waste">Explore the cycle</a><Link className="cycle-text-link" href="/process">Our approach</Link></div>
        <span className="cycle-hero-invitation"><Mouse size={16} aria-hidden="true" />Scroll to follow the story</span>
      </div>
      <div className="cycle-hero-art"><div className="cycle-hero-art-motion"><Ecosystem /></div></div>
      <div className="cycle-hero-bottom"><span>ONE CONNECTED ECOSYSTEM</span><span>Six stages. One living cycle.</span><a href="#cycle-explained">How the cycle connects</a></div>
    </section>

    <nav className={`cycle-rail ${inJourney ? "is-visible" : ""}`} aria-label="Waste cycle chapters" inert={!inJourney}>
      <a href="#cycle-start" aria-label="Back to ecosystem overview" className="cycle-rail-home"><Leaf size={19} /></a>
      {stages.map((stage, index) => <a href={`#${stage.id}`} key={stage.id} aria-label={`${stageNumber(index)} ${stage.label}`} aria-current={active === index ? "step" : undefined}><span>{stageNumber(index)}</span><span className="cycle-rail-tooltip">{stage.label}</span></a>)}
    </nav>

    <div className="cycle-journey" ref={journeyRef}>
      {cinematic && stages.map((stage, index) => <span key={stage.id} id={stage.id} className="cycle-chapter-anchor" style={{ top: `${index * CHAPTER_VH}svh` }} aria-hidden="true" />)}
      <div className="cycle-stage">
        {stages.map((stage, index) => <article className={`cycle-scene cycle-scene--${stage.id}`} key={stage.id} id={cinematic ? `scene-${stage.id}` : stage.id} data-stage={stage.id} data-index={index} aria-labelledby={`${stage.id}-heading`} inert={cinematic && active !== index}>
          <span className="cycle-giant-number" aria-hidden="true">{stageNumber(index)}</span>
          {stage.image && stage.id !== "segregation" && <div className="cycle-photo-frame"><Image className="cycle-scene-photo" src={`/images/waste-cycle/${stage.image}`} alt={stage.alt!} fill sizes="(max-width: 768px) 100vw, 85vw" /></div>}
          <div className="cycle-scene-content">
            <div className="cycle-chapter-copy">
              <p className="cycle-eyebrow">{stageNumber(index)} <span>/</span> {stage.label}</p>
              <h2 id={`${stage.id}-heading`}>{stage.heading}<em>{stage.accent}</em></h2>
              <p className="cycle-chapter-description">{stage.description}</p>
              {index === 0 && <KitchenFlow />}
              {index === 1 && <><p className="cycle-segregation-support">AI / Segregation Education / App reports</p><SegregationStreams /></>}
              {index === 2 && <DigesterCutaway />}
              {index === 3 && <EnergyDistribution />}
              {index === 4 && <CompostProcess />}
              {index === 5 && <><FarmReturn /><a href="#kitchen-waste" className="cycle-back-link"><RotateCcw size={16} />Food brings us back to the beginning</a></>}
              <VisualSequence stageId={stage.id} />
            </div>
            {index === 1 && <SegregationDemo />}
          </div>
          <div className="cycle-scene-footer"><span>{stage.caption}</span><span>{stageNumber(index)} <i>/ {stageNumber(stages.length - 1)}</i></span></div>
          {index === 2 && <span className="cycle-photo-credit">Reference facility in Germany · Thzorro77 · CC BY-SA 4.0</span>}
        </article>)}
      </div>
    </div>

    <section className="cycle-closure" aria-labelledby="cycle-closure-title">
      <div className="cycle-closure-copy"><p className="cycle-eyebrow">The circular promise</p><h2 id="cycle-closure-title">The end is<br />another <em>beginning.</em></h2><p>From your kitchen. Back to the earth.<br />And back to you.</p><div className="cycle-closure-actions"><Link href="/project" className="button white">Explore our project</Link><Link href="/partners" className="cycle-text-link">Partner with us</Link></div><a href="#cycle-start" className="cycle-restart"><RotateCcw size={16} />Restart the journey</a></div>
      <div className="cycle-closure-art"><Ecosystem compact /></div>
    </section>

    <section className="cycle-notes" aria-label="Cycle explanation and image credits">
      <details id="cycle-explained"><summary>The whole cycle, explained</summary><div><p>Kitchen waste is separated at source. Dry recyclables and domestic hazardous materials follow their own appropriate collection routes. Only suitable organic material is collected, checked and prepared for anaerobic digestion.</p><p>Digestion produces two parallel outputs: biogas for cooking, electricity or upgraded biomethane; and digestate that requires appropriate treatment and quality checks before use as organic fertilizer or a soil amendment. Farmers use suitable fertilizer to support crops. Food returns to the kitchen, completing the physical cycle.</p><p>The diagrams on this page are conceptual illustrations of that proposed route. They are not engineering drawings and do not depict an HWAEM facility. AI, segregation education and app reports support the second stage. They are tools for better sorting, not a separate stage in the cycle. The AI example is a preset demonstration.</p><Link href="/process">Read the proposed process architecture</Link></div></details>
      <details><summary>About the imagery & credits</summary><div><p>The ecosystem, digester cutaway and digestate-treatment sequence are AI-generated concept illustrations, not photographs of HWAEM’s proposed facility. Documentary stock photographs support selected chapters; they do not depict HWAEM operations or claim that the pictured gas is biogas. Process diagrams are original vector illustrations.</p><p>Kitchen: <a href="https://www.pexels.com/photo/7262910/">Pexels / 7262910</a>. Energy: <a href="https://www.pexels.com/photo/3722212/">Magda Ehlers</a>. Soil: <a href="https://www.pexels.com/photo/7728884/">Greta Hoffman</a>. Indian farmer: <a href="https://www.pexels.com/photo/13790415/">Mohan Nannapaneni</a>. These images are used under the <a href="https://www.pexels.com/license/">Pexels license</a>.</p><p>A sorting photograph by <a href="https://www.pexels.com/photo/6591432/">cottonbro studio</a> (Pexels) illustrates the separate dry-recyclables route in the segregation image sequence. It does not represent the wet-organic stream.</p><p>Biogas facility: <a href="https://commons.wikimedia.org/wiki/File:Biogasanlage_mit_Kompostierung.jpg">“Biogasanlage mit Kompostierung” by Thzorro77</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Converted to WebP and cropped for display; the image adaptation retains the same license. It is a supporting reference, not the HWAEM site.</p></div></details>
    </section>
  </div>;
}
