"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Performance = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // images stagger in
      gsap.fromTo(
        wrapperRef.current?.querySelectorAll("img") ?? [],
        { opacity: 0, scale: 0.85 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // text paragraphs fade up
      gsap.to(contentRef.current?.querySelectorAll("p") ?? [], {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="performance" ref={sectionRef}>
      <h2>Relentlessly powerful performance.</h2>

      <div className="wrapper" ref={wrapperRef}>
        <div className="p1"><img src="/performance1.png" alt="" /></div>
        <div className="p2"><img src="/performance2.png" alt="" /></div>
        <div className="p3"><img src="/performance3.png" alt="" /></div>
        <div className="p4"><img src="/performance4.png" alt="" /></div>
        <div className="p5"><img src="/performance5.jpg" alt="" /></div>
        <div className="p6"><img src="/performance6.png" alt="" /></div>
        <div className="p7"><img src="/performance7.png" alt="" /></div>
      </div>

      <div className="content" ref={contentRef}>
        <p>Apple M4 chip. Up to 4x faster CPU than the fastest Intel MacBook Pro.</p>
        <p>Up to 120GB unified memory — the most ever in a Mac laptop.</p>
        <p>Hardware-accelerated ray tracing for stunning graphics.</p>
      </div>
    </section>
  );
};

export default Performance;