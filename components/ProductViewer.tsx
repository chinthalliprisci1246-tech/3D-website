"use client";

import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import ModelSwitcher from "./models/three/ModelSwitcher";
import StudioLight from "./models/three/StudioLight";
import { useMediaQuery } from "react-responsive";

export default function ProductViewer() {

  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const [color, setColor] = useState("black");
  const [size, setSize] = useState(16);

  return (
    <section
      id="product-viewer"
       className="w-full min-h-screen flex flex-col items-center justify-center px-6">
    
      <div className="space-y-10 text-center">

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold">
          Take a closer look.
        </h1>
       <div className="w-full h-[40vh] lg:h-[60vh] xl:h-[70vh]">
        <Canvas
          className=""
          camera={{ position: [0, 0, 3], fov: 60 }}
        >

          {/* LIGHTS */}
          <StudioLight />
          <directionalLight position={[3,3,3]} intensity={1} />

          {/* MODEL */}
          <ModelSwitcher size={size} isMobile={isMobile} />


          {/* CONTROLS */}
          <OrbitControls enableZoom={false} enablePan={false} />

        </Canvas>
      </div>

        <p className="text-white text-2xl font-medium">
          MacBook Pro {size} in {color}
        </p>

        <div className="flex items-center justify-center gap-6">

          {/* COLOR */}
          <div className="flex gap-4 bg-gray-200 py-2 px-3 rounded-full">

            <button
              onClick={() => setColor("black")}
              className="w-12 h-12 rounded-full bg-black border"
            />

            <button
              onClick={() => setColor("silver")}
              className="w-12 h-12 rounded-full bg-gray-400 border"
            />

          </div>

          {/* SIZE */}
          <div className="flex gap-4 bg-gray-200 py-2 px-3 rounded-full">

            <button
              onClick={() => setSize(14)}
              className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center"
            >
              14
            </button>

            <button
              onClick={() => setSize(16)}
              className="w-12 h-12 rounded-full bg-gray-400 text-black flex items-center justify-center"
            >
              16
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
