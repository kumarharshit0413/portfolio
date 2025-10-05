import { useRef, useEffect } from "react";

export default function TiltCard({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onMove(e) {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale(1.02)`;
    }

    function reset() {
      el.style.transform = "perspective(900px) rotateX(0) rotateY(0) scale(1)";
    }

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", reset);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="transition-transform duration-200 shadow-lg rounded-2xl bg-white text-indigo-900 overflow-hidden"
    >
      {children}
    </div>
  );
}
