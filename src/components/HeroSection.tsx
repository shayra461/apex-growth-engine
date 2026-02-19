import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  bgImage: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

const HeroSection = ({ bgImage, title, subtitle, children }: Props) => (
  <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-32">
    {/* Background with parallax-like effect */}
    <motion.div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
      initial={{ scale: 1.1 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
    <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-transparent" />

    <div className="relative z-10 container mx-auto px-4 text-center max-w-4xl">
      <motion.h1
        className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold text-dark-foreground leading-tight"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p
          className="mt-6 text-lg md:text-xl text-dark-foreground/80 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {subtitle}
        </motion.p>
      )}
      {children && (
        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {children}
        </motion.div>
      )}
    </div>
  </section>
);

export default HeroSection;
