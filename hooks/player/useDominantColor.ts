"use client";

import { useEffect, useState } from "react";
import ColorThief from "colorthief";

export function useDominantColor(imageUrl: string | null) {
  const [color, setColor] = useState("rgb(20,20,20)");

  useEffect(() => {
    if (!imageUrl) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageUrl;

    img.onload = () => {
      try {
        const thief = new ColorThief();
        const [r, g, b] = thief.getColor(img);
        setColor(`rgb(${r}, ${g}, ${b})`);
      } catch (err) {
        console.warn("Color extraction failed, using fallback");
        setColor("rgb(30,30,30)");
      }
    };

    img.onerror = () => {
      console.warn("Image load failed");
      setColor("rgb(30,30,30)");
    };
  }, [imageUrl]);

  return color;
}
