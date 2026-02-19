import { Link } from "react-router-dom";
import { CalendarCheck } from "lucide-react";
import { useState, useEffect } from "react";

const FloatingCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <Link
      to="/contact"
      className="fixed bottom-6 right-6 z-50 btn-gold flex items-center gap-2 rounded-full shadow-2xl animate-scale-in"
    >
      <CalendarCheck size={18} />
      <span className="hidden sm:inline">Book Consultation</span>
    </Link>
  );
};

export default FloatingCTA;
