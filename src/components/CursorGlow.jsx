import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only enable on devices with fine pointer (desktop)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', leave);
    };
  }, []);

  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return null;

  return (
    <div
      className="cursor-glow"
      style={{
        left: `${pos.x - 10}px`,
        top: `${pos.y - 10}px`,
        opacity: visible ? 1 : 0,
      }}
    />
  );
}
