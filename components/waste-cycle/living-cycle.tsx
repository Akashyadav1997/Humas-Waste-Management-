"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Leaf, Mouse, RotateCcw, Flame, Zap, Fuel, Smartphone, Gamepad2, ScanLine } from "lucide-react";
import { stages, stageNumber } from "./stages";
import { Ecosystem } from "./ecosystem";
import { SegregationDemo } from "./segregation-demo";
import { ImpactDashboard } from "./impact-dashboard";
import { DigestionFlow } from "./digestion-flow";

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
    root.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);

    media.add("(min-width: 769px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)", () => {
      enhanced = true;
      setCinematic(true);
      journey.classList.add("is-cinematic");
      const scenes = gsap.utils.toArray<HTMLElement>(".cycle-scene", journey);
      function measure() {
        step = window.innerHeight * 1.15;
        journey.style.height = `${step * stages.length + window.innerHeight - headerHeight()}px`;
      }
      measure();
      ScrollTrigger.addEventListener("refreshInit", measure);
      gsap.set(scenes.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      const timeline = gsap.timeline({ scrollTrigger: {
        trigger: journey, start: () => `top top+=${headerHeight()}`, end: "bottom bottom", scrub: .45,
        invalidateOnRefresh: true,
        onUpdate: self => setActive(Math.min(6, Math.floor(self.progress * 7 + .22))),
        onToggle: self => setInJourney(self.isActive),
      } });
      timeline.to({}, { duration: 7 });
      scenes.forEach((scene, index) => {
        const copy = scene.querySelector(".cycle-chapter-copy");
        const picture = scene.querySelector(".cycle-scene-photo");
        if (index > 0) {
          timeline.to(scene, { clipPath: "inset(0% 0% 0% 0%)", duration: .28, ease: "power2.inOut" }, index - .28);
          timeline.to(scenes[index - 1], { opacity: 0, duration: .22, ease: "none" }, index - .22);
          timeline.fromTo(copy, { y: 35, opacity: 0 }, { y: 0, opacity: 1, duration: .27, ease: "power2.out" }, index - .18);
        }
        if (picture) timeline.fromTo(picture, { scale: index === 0 ? 1.1 : 1.055, yPercent: 1 }, { scale: 1, yPercent: -1, duration: .95, ease: "none" }, index);
      });
      gsap.to(".cycle-hero-art", { scale: 1.055, opacity: .3, ease: "none", scrollTrigger: { trigger: ".cycle-hero", start: "top top", end: "bottom top", scrub: true } });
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
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(navigationFrame);
      observer.disconnect(); journeyObserver.disconnect(); media.revert();
      root.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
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
      <div className="cycle-hero-art"><Ecosystem /></div>
      <div className="cycle-hero-bottom"><span>ONE CONNECTED ECOSYSTEM</span><span>Seven chapters. Endless possibility.</span><a href="#cycle-explained">How the cycle connects</a></div>
    </section>

    <nav className={`cycle-rail ${inJourney ? "is-visible" : ""}`} aria-label="Waste cycle chapters" inert={!inJourney}>
      <a href="#cycle-start" aria-label="Back to ecosystem overview" className="cycle-rail-home"><Leaf size={19} /></a>
      {stages.map((stage, index) => <a href={`#${stage.id}`} key={stage.id} aria-label={`${stageNumber(index)} ${stage.label}`} aria-current={active === index ? "step" : undefined}><span>{stageNumber(index)}</span><span className="cycle-rail-tooltip">{stage.label}</span></a>)}
    </nav>

    <div className="cycle-journey" ref={journeyRef}>
      {cinematic && stages.map((stage, index) => <span key={stage.id} id={stage.id} className="cycle-chapter-anchor" style={{ top: `${index * 115}svh` }} aria-hidden="true" />)}
      <div className="cycle-stage">
        {stages.map((stage, index) => <article className={`cycle-scene cycle-scene--${stage.id}`} key={stage.id} id={cinematic ? `scene-${stage.id}` : stage.id} data-stage={stage.id} data-index={index} aria-labelledby={`${stage.id}-heading`} inert={cinematic && active !== index}>
          <span className="cycle-giant-number" aria-hidden="true">{stageNumber(index)}</span>
          {stage.image && <div className="cycle-photo-frame"><Image className="cycle-scene-photo" src={`/images/waste-cycle/${stage.image}`} alt={stage.alt!} fill sizes="(max-width: 768px) 100vw, 85vw" /></div>}
          <div className="cycle-scene-content">
            <div className="cycle-chapter-copy">
              <p className="cycle-eyebrow">{stageNumber(index)} <span>/</span> {stage.label}</p>
              <h2 id={`${stage.id}-heading`}>{stage.heading}<em>{stage.accent}</em></h2>
              <p className="cycle-chapter-description">{stage.description}</p>
              {index === 0 && <div className="cycle-chapter-detail"><Leaf size={21} aria-hidden="true" /><span>Keep it separate.<br /><strong>Keep its potential.</strong></span></div>}
              {index === 1 && <div className="cycle-tech-options"><span><Smartphone size={16} />Mobile guidance</span><span><Gamepad2 size={16} />Learning through play</span><span><ScanLine size={16} />AI-assisted conveyors</span><small>Potential tools in the proposed approach.</small></div>}
              {index === 2 && <DigestionFlow />}
              {index === 3 && <div className="cycle-energy-uses"><span><Flame />Cooking</span><span><Zap />Electricity</span><span><Fuel />Biomethane</span></div>}
              {index === 4 && <div className="cycle-soil-note"><span>FROM DIGESTATE TO SOIL</span><p>Treat. Stabilize. Test. Return.</p></div>}
              {index === 5 && <a href="#kitchen-waste" className="cycle-back-link"><RotateCcw size={16} />Food brings us back to the beginning</a>}
            </div>
            {index === 1 && <SegregationDemo />}
            {index === 6 && <ImpactDashboard />}
          </div>
          <div className="cycle-scene-footer"><span>{stage.caption}</span><span>{stageNumber(index)} <i>/ 07</i></span></div>
          {index === 2 && <span className="cycle-photo-credit">Reference facility in Germany · Thzorro77 · CC BY-SA 4.0</span>}
        </article>)}
      </div>
    </div>

    <section className="cycle-closure" aria-labelledby="cycle-closure-title">
      <div className="cycle-closure-copy"><p className="cycle-eyebrow">The circular promise</p><h2 id="cycle-closure-title">The end is<br />another <em>beginning.</em></h2><p>From your kitchen. Back to the earth.<br />And back to you.</p><div className="cycle-closure-actions"><Link href="/project" className="button white">Explore our project</Link><Link href="/partners" className="cycle-text-link">Partner with us</Link></div><a href="#cycle-start" className="cycle-restart"><RotateCcw size={16} />Restart the journey</a></div>
      <div className="cycle-closure-art"><Ecosystem compact /></div>
    </section>

    <section className="cycle-notes" aria-label="Cycle explanation and image credits">
      <details id="cycle-explained"><summary>The whole cycle, explained</summary><div><p>Kitchen waste is separated at source. Dry recyclables and domestic hazardous materials follow their own appropriate collection routes. Only suitable organic material is collected, checked and prepared for anaerobic digestion.</p><p>Digestion produces two parallel outputs: biogas for cooking, electricity or upgraded biomethane; and digestate that requires appropriate treatment and quality checks before use as organic fertilizer or a soil amendment. Farmers use suitable fertilizer to support crops. Food returns to the kitchen, completing the physical cycle.</p><p>Reporting sits across every stage as a digital feedback layer. It is not a material processing step. This page describes HWAEM’s proposed approach; the AI example and all dashboard figures are illustrative.</p><Link href="/process">Read the proposed process architecture</Link></div></details>
      <details><summary>About the imagery & credits</summary><div><p>The ecosystem is a commissioned AI-generated concept illustration, not a photograph of HWAEM’s proposed facility. Documentary stock photographs illustrate the process; they do not depict HWAEM operations or claim that the pictured gas is biogas.</p><p>Kitchen: <a href="https://www.pexels.com/photo/7262910/">Pexels / 7262910</a>. Sorting: <a href="https://www.pexels.com/photo/6591432/">cottonbro studio</a>. Energy: <a href="https://www.pexels.com/photo/3722212/">Magda Ehlers</a>. Soil: <a href="https://www.pexels.com/photo/7728884/">Greta Hoffman</a>. Indian farmer: <a href="https://www.pexels.com/photo/13790415/">Mohan Nannapaneni</a>. These images are used under the <a href="https://www.pexels.com/license/">Pexels license</a>.</p><p>Biogas facility: <a href="https://commons.wikimedia.org/wiki/File:Biogasanlage_mit_Kompostierung.jpg">“Biogasanlage mit Kompostierung” by Thzorro77</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Converted to WebP and cropped for display; the image adaptation retains the same license.</p></div></details>
    </section>
  </div>;
}
