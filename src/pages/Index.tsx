import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import homeHero from "@/assets/home-hero.jpg";
import problemsImg from "@/assets/problems.jpg";
import {
  Target, TrendingUp, Users, Shield, Lightbulb, ArrowRight,
  CheckCircle, ChevronRight, Star, BarChart3, Cog, Rocket,
  XCircle, AlertTriangle, Compass, UserMinus, DollarSign,
} from "lucide-react";
import { motion } from "framer-motion";


const services = [
  { icon: Target, title: "Business Strategy", desc: "Clear roadmaps to scale profitably and sustainably." },
  { icon: Cog, title: "Operational Optimization", desc: "Streamline processes to maximize efficiency and cut waste." },
  { icon: TrendingUp, title: "Revenue Growth", desc: "Data-driven strategies to boost your bottom line." },
  { icon: BarChart3, title: "Process Improvement", desc: "Transform workflows for measurable performance gains." },
  { icon: Rocket, title: "Scaling Advisory", desc: "Expert guidance to take your business to the next level." },
];

const problems = [
  { icon: DollarSign, title: "Revenue Stagnation", desc: "Struggling to grow revenue consistently despite working harder than ever." },
  { icon: AlertTriangle, title: "Operational Chaos", desc: "Overwhelmed by complexity, firefighting issues instead of building systems." },
  { icon: Compass, title: "No Clear Direction", desc: "Lack of a clear strategic vision to guide decisions and growth." },
  { icon: UserMinus, title: "Client Churn", desc: "Difficulty retaining existing clients and acquiring new ones profitably." },
  { icon: XCircle, title: "Profit Leaks", desc: "Inefficient processes silently draining your margins and cash flow." },
];

const steps = [
  { num: "01", title: "Discovery Call", desc: "We learn about your business, goals, and challenges." },
  { num: "02", title: "Strategic Assessment", desc: "Deep-dive analysis of your operations and market position." },
  { num: "03", title: "Custom Roadmap", desc: "A tailored growth strategy built for your unique needs." },
  { num: "04", title: "Implementation", desc: "Hands-on support to execute and optimize the plan." },
];

const testimonials = [
  { name: "Sarah Mitchell", role: "CEO, GreenLeaf Co.", text: "Apex SVC transformed our operations completely. Revenue grew 40% in just 6 months — results we never thought possible.", metric: "40%", metricLabel: "Revenue Growth", initials: "SM" },
  { name: "James Carter", role: "Founder, TechStart", text: "Their strategic clarity gave us the confidence to scale. Best investment we've ever made for our business.", metric: "3x", metricLabel: "Business Scale", initials: "JC" },
  { name: "Maria Gonzalez", role: "COO, BrightPath", text: "Professional, insightful, and results-driven. They truly understand the challenges SMEs face every day.", metric: "95%", metricLabel: "Client Satisfaction", initials: "MG" },
];

const Index = () => {

  return (
    <main>
      {/* Hero */}
      <HeroSection
        bgImage={homeHero}
        title="Helping Small Businesses Scale with Clarity, Strategy & Confidence"
        subtitle="We partner with ambitious business owners to unlock growth, optimize operations, and build sustainable profitability."
      >
        <Link to="/contact" className="btn-gold">
          Book Free Consultation
        </Link>
        <Link to="/services" className="btn-outline-gold">
          Explore Services
        </Link>
      </HeroSection>

      {/* Problem Statement - Split Layout */}
      <section className="section-padding section-dark overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Side */}
            <AnimatedSection direction="left">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <motion.img
                  src={problemsImg}
                  alt="Business challenges"
                  className="w-full h-[400px] lg:h-[550px] object-cover"
                  loading="lazy"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-dark-foreground/90 font-serif text-xl italic">
                    "Every challenge is an opportunity waiting for the right strategy."
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Content Side */}
            <div>
              <AnimatedSection direction="right">
                <span className="text-gradient-gold uppercase tracking-widest text-sm font-semibold">The Challenge</span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-foreground mt-3 leading-tight">
                  Sound Familiar?
                </h2>
                <p className="text-dark-foreground/60 mt-3 leading-relaxed">
                  Most small business owners face the same roadblocks. You're not alone — and there's a way forward.
                </p>
              </AnimatedSection>

              <div className="mt-8 space-y-4">
                {problems.map((p, i) => (
                  <AnimatedSection key={i} delay={i * 0.12} direction="right">
                    <motion.div
                      className="glass-card-dark rounded-xl p-5 flex items-start gap-4 cursor-pointer group"
                      whileHover={{ x: 8, scale: 1.02 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-destructive/15 flex items-center justify-center group-hover:bg-destructive/25 transition-colors">
                        <p.icon size={20} className="text-destructive" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark-foreground text-sm">{p.title}</h4>
                        <p className="text-dark-foreground/50 text-xs mt-1 leading-relaxed">{p.desc}</p>
                      </div>
                    </motion.div>
                  </AnimatedSection>
                ))}
              </div>

              <AnimatedSection delay={0.7} direction="right">
                <Link to="/contact" className="btn-gold mt-8 inline-flex items-center gap-2 text-sm">
                  Get Expert Help <ArrowRight size={16} />
                </Link>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="section-padding section-dark">
        <div className="container mx-auto max-w-5xl text-center">
          <AnimatedSection>
            <span className="text-gradient-gold uppercase tracking-widest text-sm font-semibold">Our Solution</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-foreground mt-4">
              Strategic Consulting That Delivers Results
            </h2>
            <p className="mt-4 text-dark-foreground/70 max-w-2xl mx-auto">
              We don't just advise — we partner with you to implement strategies that drive real, measurable growth.
            </p>
          </AnimatedSection>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Lightbulb, title: "Clarity", desc: "We cut through the noise and bring focus to what matters most." },
              { icon: Shield, title: "Confidence", desc: "Data-backed strategies that give you certainty in your decisions." },
              { icon: TrendingUp, title: "Growth", desc: "Sustainable scaling frameworks proven across industries." },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="glass-card-dark rounded-xl p-8 hover-lift text-center">
                  <item.icon className="mx-auto text-gold mb-4" size={36} />
                  <h3 className="text-xl font-serif font-bold text-dark-foreground">{item.title}</h3>
                  <p className="text-dark-foreground/60 mt-2 text-sm">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <div className="text-center mb-4">
              <span className="text-primary uppercase tracking-widest text-sm font-semibold">What We Do</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-4">Core Services</h2>
              <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
                Tailored solutions designed to solve your most pressing business challenges.
              </p>
            </div>
          </AnimatedSection>

          {/* Top row - 3 cards */}
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {services.slice(0, 3).map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-card rounded-2xl p-8 border border-border/60 hover:border-primary/30 hover:shadow-xl transition-all duration-500 h-full"
                >
                  {/* Service number */}
                  <span className="absolute top-6 right-6 text-5xl font-serif font-bold text-primary/8 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="w-14 h-14 rounded-xl bg-primary/10 group-hover:bg-primary/15 flex items-center justify-center transition-colors duration-300 mb-6">
                    <s.icon className="text-primary group-hover:text-gold transition-colors duration-300" size={28} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground">{s.title}</h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{s.desc}</p>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:text-gold transition-colors duration-300"
                  >
                    Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          {/* Bottom row - 2 cards centered */}
          <div className="mt-6 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services.slice(3).map((s, i) => (
              <AnimatedSection key={i + 3} delay={(i + 3) * 0.12}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-card rounded-2xl p-8 border border-border/60 hover:border-primary/30 hover:shadow-xl transition-all duration-500 h-full"
                >
                  <span className="absolute top-6 right-6 text-5xl font-serif font-bold text-primary/8 select-none">
                    {String(i + 4).padStart(2, "0")}
                  </span>

                  <div className="w-14 h-14 rounded-xl bg-primary/10 group-hover:bg-primary/15 flex items-center justify-center transition-colors duration-300 mb-6">
                    <s.icon className="text-primary group-hover:text-gold transition-colors duration-300" size={28} />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-foreground">{s.title}</h3>
                  <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{s.desc}</p>
                  <Link
                    to="/services"
                    className="mt-6 inline-flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:text-gold transition-colors duration-300"
                  >
                    Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding section-dark">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedCounter end={150} suffix="+" label="Clients Served" />
            <AnimatedCounter end={95} suffix="%" label="Success Rate" />
            <AnimatedCounter end={10} suffix="+" label="Years Experience" />
            <AnimatedCounter end={40} suffix="%" label="Avg. Revenue Growth" />
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding section-cream">
        <div className="container mx-auto max-w-5xl">
          <AnimatedSection>
            <div className="text-center">
              <span className="text-primary uppercase tracking-widest text-sm font-semibold">How It Works</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-4">Our Proven Process</h2>
            </div>
          </AnimatedSection>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="text-center">
                  <div className="text-5xl font-serif font-bold text-gradient-gold">{s.num}</div>
                  <h3 className="text-lg font-serif font-bold text-foreground mt-4">{s.title}</h3>
                  <p className="text-muted-foreground mt-2 text-sm">{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-primary uppercase tracking-widest text-sm font-semibold">Testimonials</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-4">
                What Our Clients Say
              </h2>
              <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
                Real results from real business owners who trusted us with their growth.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <motion.div
                  className={`relative rounded-2xl p-8 h-full flex flex-col ${
                    i === 1
                      ? "section-dark border border-gold/20 md:-mt-4 md:mb-4 shadow-2xl"
                      : "glass-card border border-border/50"
                  }`}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Large quote mark */}
                  <div className={`text-6xl font-serif leading-none mb-2 ${
                    i === 1 ? "text-gold/30" : "text-primary/15"
                  }`}>
                    "
                  </div>

                  {/* Quote */}
                  <p className={`text-base leading-relaxed flex-1 ${
                    i === 1 ? "text-dark-foreground/80" : "text-foreground/80"
                  }`}>
                    {t.text}
                  </p>

                  {/* Metric highlight */}
                  <div className={`mt-6 py-3 px-4 rounded-lg ${
                    i === 1 ? "bg-gold/10 border border-gold/20" : "bg-primary/5 border border-primary/10"
                  }`}>
                    <div className={`text-2xl font-serif font-bold ${
                      i === 1 ? "text-gradient-gold" : "text-primary"
                    }`}>
                      {t.metric}
                    </div>
                    <div className={`text-xs uppercase tracking-wider mt-0.5 ${
                      i === 1 ? "text-dark-foreground/50" : "text-muted-foreground"
                    }`}>
                      {t.metricLabel}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className={`mt-6 pt-5 border-t flex items-center gap-4 ${
                    i === 1 ? "border-gold/15" : "border-border/50"
                  }`}>
                    {/* Avatar */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-sm ${
                      i === 1
                        ? "gradient-gold text-dark"
                        : "bg-primary text-primary-foreground"
                    }`}>
                      {t.initials}
                    </div>
                    <div>
                      <div className={`font-semibold text-sm ${
                        i === 1 ? "text-dark-foreground" : "text-foreground"
                      }`}>
                        {t.name}
                      </div>
                      <div className={`text-xs ${
                        i === 1 ? "text-dark-foreground/50" : "text-muted-foreground"
                      }`}>
                        {t.role}
                      </div>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={12} className="text-gold fill-gold" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section-padding section-dark">
        <div className="container mx-auto max-w-3xl text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-foreground">
              Ready to Transform Your Business?
            </h2>
            <p className="mt-4 text-dark-foreground/70 max-w-xl mx-auto">
              Schedule a free strategy call and discover how we can help you grow profitably.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
                Book Free Consultation <ArrowRight size={18} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Lead Capture */}
      <section className="section-padding section-cream">
        <div className="container mx-auto max-w-xl text-center">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Get Your Free Growth Assessment
            </h2>
            <p className="mt-3 text-muted-foreground text-sm">
              Enter your email and we'll send you a personalized business growth checklist.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-md border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button type="submit" className="btn-gold whitespace-nowrap">
                Get Free Guide
              </button>
            </form>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default Index;
