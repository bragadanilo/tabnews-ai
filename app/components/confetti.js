"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function CelebrationConfetti() {
  const [viewport, setViewport] = useState(null);

  useEffect(() => {
    const update = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!viewport) return null;

  return (
    <Confetti
      width={viewport.width}
      height={viewport.height}
      numberOfPieces={400}
      recycle={false}
    />
  );
}
