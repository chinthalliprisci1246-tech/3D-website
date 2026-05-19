"use client";
import { PresentationControls } from "@react-three/drei";
import { useRef } from "react";
import MacbookModel14 from "../Macbook-14";
import MacbookModel16 from "../Macbook-16";
interface Props {
  size: number;
  isMobile: boolean;
}

export default function ModelSwitcher({ size, isMobile }: Props) {
  const smallMacbookRef = useRef<null>(null);
  const largeMacbookRef = useRef<null>(null);

  const showLargeMacbook = size === 16;

  return (
    <PresentationControls
      global
      rotation={[0, 0, 0]}
      polar={[-0.3, 0.3]}
      azimuth={[-1, 1]}
    >
      <group ref={showLargeMacbook ? largeMacbookRef : smallMacbookRef}>
        {showLargeMacbook ? (
          <MacbookModel16 scale={isMobile ? 0.06 : 0.09} />
        ) : (
          <MacbookModel14 scale={isMobile ? 0.07 : 0.1} />
        )}
      </group>
    </PresentationControls>
  );
}