"use client";
import React, { useEffect, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MacbookModel } from "./models/Macbook";

gsap.registerPlugin(ScrollTrigger);

const featureList = [
  {
    icon: "/feature-icon1.svg",
    title: "Apple Intelligence",
    desc: "A personal intelligence system that puts powerful AI to work in ways that matter most.",
    pos: "top-[8%] left-[4%]",
  },
  {
    icon: "/feature-icon2.svg",
    title: "Liquid Retina XDR",
    desc: "Up to 1000 nits sustained brightness, P3 wide color, and ProMotion 120Hz.",
    pos: "top-[8%] right-[4%]",
  },
  {
    icon: "/feature-icon3.svg",
    title: "24-hr Battery",
    desc: "The longest battery life ever in a MacBook Pro — go all day without a charger.",
    pos: "bottom-[22%] left-[2%]",
  },
  {
    icon: "/feature-icon4.svg",
    title: "6K Display Support",
    desc: "Connect up to three Pro Display XDR monitors simultaneously.",
    pos: "bottom-[22%] right-[2%]",
  },
  {
    icon: "/feature-icon5.svg",
    title: "Thunderbolt 5",
    desc: "Wi-Fi 6E, HDMI 2.1, and Thunderbolt 5 — blazing connectivity built in.",
    pos: "top-[45%] right-[1%]",
  },
];

const Features = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
        }
      );

      boxRefs.current.forEach((box, i) => {
        if (!box) return;
        gsap.fromTo(
          box,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: i * 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef}>
      <h2 ref={headingRef}>Every detail, engineered to amaze.</h2>

      <div className="relative w-full">
        <div id="f-canvas">
          <Canvas camera={{ position: [0, 0, 3.5], fov: 55 }}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 5, 5]} intensity={1.2} />
            <directionalLight position={[-5, -2, -3]} intensity={0.5} />
            <Environment preset="studio" />
            <MacbookModel scale={0.085} position={[0, -0.3, 0]} />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
          </Canvas>
        </div>

        {featureList.map((feat, i) => (
          <div
            key={feat.title}
            ref={(el) => { boxRefs.current[i] = el; }}
            className={`box ${feat.pos}`}
          >
            <img src={feat.icon} alt={feat.title} className="w-10 h-10 mb-3" />
            <p className="text-white font-semibold text-base mb-1">{feat.title}</p>
            <p className="text-dark-100 text-sm leading-snug">{feat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;