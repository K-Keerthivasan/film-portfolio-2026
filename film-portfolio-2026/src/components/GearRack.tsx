"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const gearItems = [
  { label: "Sony Alpha 7", image: "/images/gear-alpha7.png" },
  { label: "Sony FX3", image: "/images/gear-fx3.png" },
  { label: "DJI Mic Mini", image: "/images/gear-dji-mic.png" },
];

export default function GearRack() {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!previewRef.current || !imgRef.current) return;

    const setX = gsap.quickSetter(previewRef.current, "x", "px");
    const setY = gsap.quickSetter(previewRef.current, "y", "px");

    const handleMove = (event: MouseEvent) => {
      setX(event.clientX + 20);
      setY(event.clientY - 40);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const showPreview = (src: string) => {
    if (!previewRef.current || !imgRef.current) return;
    imgRef.current.src = src;
    previewRef.current.classList.add("show");
  };

  const hidePreview = () => {
    if (!previewRef.current) return;
    previewRef.current.classList.remove("show");
  };

  return (
    <div className="gear-rack">
      <div className="gear-rack-list">
        {gearItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className="gear-rack-item"
            onMouseEnter={() => showPreview(item.image)}
            onMouseLeave={hidePreview}
            onFocus={() => showPreview(item.image)}
            onBlur={hidePreview}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div ref={previewRef} className="gear-preview" aria-hidden="true">
        <img ref={imgRef} alt="" />
      </div>
    </div>
  );
}
