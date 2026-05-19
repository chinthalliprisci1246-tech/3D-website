"use client";
import React, { useEffect, useRef } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 2;
    }
  }, []);

  return (
    <section id="hero "className="min-h-screen pt-16 flex flex-col items-center justify-center text-center px-5" >
      <h1 className="text-xl font-bold text-white  lg:pt-5 ">MacBook Pro</h1>
      <img src="/title.png" alt="MacBook Title" />

      <video
        ref={videoRef}
        src="/videos/hero.mp4"
        autoPlay
        muted
        playsInline
        
      />
      <button className="bg-white rounded-lg px-8 hover:bg-fuchsia-400 text-black cursor-pointer">Buy</button>
      <p>From $1599 or $133/mo for 12 months</p>
    </section>
  );
};

export default Hero;
