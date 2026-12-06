"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import slides from "@/content/smart-waste-slides.json";

export function PresentationViewer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isOpen]);

  function move(direction: number) {
    setIndex((current) => Math.max(0, Math.min(slides.length - 1, current + direction)));
  }

  function open() {
    setIndex(0);
    dialogRef.current?.showModal();
    setIsOpen(true);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    // Keep the slide selector's native arrow-key behaviour.
    if (event.target instanceof HTMLSelectElement) return;
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "Home") setIndex(0);
      if (event.key === "End") setIndex(slides.length - 1);
    }
  }

  return (
    <section className="section digital-tinted presentation-section" aria-labelledby="presentation-title">
      <div className="container presentation-card">
        <div className="presentation-intro">
          <div className="micro eyebrow">THE APP, SLIDE BY SLIDE</div>
          <h2 id="presentation-title" className="section-heading">A closer look at<br /><em>smarter segregation.</em></h2>
          <p>Explore the Smart Waste Segregation App concept, from account setup and your first scan to waste identification and disposal guidance.</p>
          <span className="presentation-count">{slides.length} slides · App concept walkthrough</span>
          <button type="button" className="button" onClick={open} aria-haspopup="dialog">
            <Maximize2 size={18} aria-hidden="true" /> View presentation
          </button>
        </div>
        <button type="button" className="presentation-cover" onClick={open} aria-label="Open Smart Waste Segregation presentation" aria-haspopup="dialog">
          <Image src={slides[0].src} alt="Smart Waste Segregation Mobile Application presentation cover" width={1920} height={1080} sizes="(max-width: 768px) 100vw, 650px" />
          <span><Maximize2 size={16} aria-hidden="true" /> Open full-screen presentation</span>
        </button>
      </div>

      <dialog ref={dialogRef} className="presentation-dialog" aria-labelledby="viewer-title" onClose={() => setIsOpen(false)} onKeyDown={handleKeyDown}>
        {isOpen && (
          <div className="presentation-viewer">
            <header className="presentation-toolbar">
              <div>
                <span className="micro">SMART WASTE SEGREGATION</span>
                <h2 id="viewer-title">App concept presentation</h2>
              </div>
              <button type="button" className="presentation-close" onClick={() => dialogRef.current?.close()} aria-label="Close presentation" autoFocus>
                <X size={22} aria-hidden="true" /><span>Close</span>
              </button>
            </header>
            <div className="presentation-stage"
              onTouchStart={(event) => { touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null; }}
              onTouchCancel={() => { touchStart.current = null; }}
              onTouchEnd={(event) => {
                if (touchStart.current !== null) {
                  const distance = event.changedTouches[0].clientX - touchStart.current;
                  if (Math.abs(distance) > 60) move(distance < 0 ? 1 : -1);
                }
                touchStart.current = null;
              }}
            >
              <button type="button" className="presentation-arrow" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous slide" title="Previous slide">
                <ChevronLeft size={28} aria-hidden="true" />
              </button>
              <div className="presentation-slide">
                <Image key={slide.src} src={slide.src} alt={`Slide ${index + 1}: ${slide.title}`} width={1920} height={1080} sizes="100vw" unoptimized loading="eager" />
              </div>
              <button type="button" className="presentation-arrow" onClick={() => move(1)} disabled={index === slides.length - 1} aria-label="Next slide" title="Next slide">
                <ChevronRight size={28} aria-hidden="true" />
              </button>
              <p className="sr-only">{slide.text}</p>
            </div>
            <footer className="presentation-controls">
              <div className="presentation-slide-info" aria-live="polite" aria-atomic="true">
                <strong>{index + 1} / {slides.length}</strong>
                <span>{slide.title}</span>
              </div>
              <div className="presentation-navigation">
                <label className="sr-only" htmlFor="presentation-slide">Go to slide</label>
                <select id="presentation-slide" value={index} onChange={(event) => setIndex(Number(event.target.value))}>
                  {slides.map((item, position) => <option key={item.src} value={position}>{position + 1}. {item.title}</option>)}
                </select>
              </div>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
