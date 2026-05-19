"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Showcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="showcase" ref={sectionRef}>
      <div className="media">
        <video src="/videos/feature-1.mp4" autoPlay muted playsInline loop />
        <div className="mask">
          <img src="/mask-logo.svg" alt="Apple mask" />
        </div>
      </div>

      <div className="content" ref={contentRef}>
        <div className="wrapper">
          <div>
            <h2>
              Built for the
              <br />
              way you work.
            </h2>
          </div>

          <div className="flex flex-col gap-6 max-w-sm">
            <h3>Screaming fast. Whisper quiet.</h3>
            <p>
              MacBook Pro features up to Apple M4 Max — our most powerful chip
              ever. Extraordinary performance, blazing-fast memory, and all-day
              battery life.
            </p>
            <a href="#" className="text-primary font-semibold hover:underline">
              Learn more →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;