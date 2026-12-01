import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Round "back to top" arrow. Appears after scrolling down a bit and sits
// just above the WhatsApp button in the bottom-right corner.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollUp = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollUp}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-24 right-7 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-hope-orange text-white shadow-lg transition-all duration-300 hover:bg-hope-orange-light hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy focus-visible:ring-offset-2 motion-reduce:transition-none ${
        visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}
