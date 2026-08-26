import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

// Both: resets scroll on route change AND renders a back-to-top button.
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-primary text-white
        flex items-center justify-center shadow-glow hover:-translate-y-1 transition-transform duration-300"
    >
      <ArrowUp size={18} />
    </button>
  );
}
