"use client";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Highlights = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      [leftColRef.current, rightColRef.current].forEach((col, i) => {
        gsap.to(col, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="highlights" ref={sectionRef}>
      <h2>Loved by pros. Built for everyone.</h2>
      <h3>The world&apos;s best notebooks, now even better.</h3>

      <div className="masonry">
        {/* LEFT */}
        <div className="left-column" ref={leftColRef}>
          <div>
            <p>A display that makes everything look impossibly good.</p>
            <img src="/screen.png" alt="MacBook display" className="mt-6 rounded-2xl w-full" />
          </div>

          <div>
            <img src="/battery.png" alt="Battery" className="w-16 h-16" />
            <div>
              <p>Up to 24 hrs battery life</p>
              <p className="text-dark-100 text-base mt-2 font-regular">
                Work from morning to night without reaching for a charger.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="right-column" ref={rightColRef}>
          <div className="apple-gradient">
            <img src="/ai.png" alt="Apple Intelligence" className="w-14 h-14 shrink-0" />
            <p>
              Apple <span>Intelligence</span> is built right in. Writing tools,
              image creation, and a smarter Siri — all on device.
            </p>
          </div>

          <div>
            <video
              src="/videos/game.mp4"
              autoPlay
              muted
              playsInline
              loop
              className="rounded-2xl w-full object-cover"
            />
          </div>

          <div>
            <p>
              Built for <span className="green-gradient">gaming</span> like never before.
            </p>
            <img src="/laptop.png" alt="MacBook gaming" className="mt-4 w-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;