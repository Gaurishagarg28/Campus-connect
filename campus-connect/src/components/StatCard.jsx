import { useEffect, useRef, useState } from 'react';

export default function StatCard({ label, value }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const startVal = prevRef.current;
    const endVal = Number(value) || 0;
    prevRef.current = endVal;
    if (startVal === endVal) return;

    let frameId;
    const duration = 350;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startVal + (endVal - startVal) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <div className='stat'>
      <h2>{display}</h2>
      <p>{label}</p>
    </div>
  );
}
