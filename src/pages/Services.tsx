import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import servicesHero from "@/assets/services-hero.jpg";
import {
  Target, Cog, TrendingUp, BarChart3, Rocket, ArrowRight,
  CheckCircle2, Sparkles, Zap, ChevronRight,
} from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Business Strategy Development",
    tagline: "Chart Your Course",
    problem: "You know where you want to go but don't have a clear roadmap to get there.",
    approach: "We conduct a thorough analysis of your market, competitors, and internal capabilities to craft a bespoke strategic plan aligned with your vision.",
    results: [
      "Clear, actionable business strategy",
      "Defined milestones & KPIs",
      "Execution timeline & roadmap",
    ],
    color: "from-gold/20 to-gold-dark/10",
  },
  {
    icon: Cog,
    title: "Operational Optimization",
    tagline: "Run Like Clockwork",
    problem: "Inefficient processes are creating bottlenecks, wasting resources, and limiting growth.",
    approach: "We map your current workflows, identify friction points, and redesign operations for peak efficiency.",
    results: [
      "Streamlined operations",
      "Reduced overhead costs",
      "Faster team execution",
    ],
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: TrendingUp,
    title: "Revenue & Profit Growth",
    tagline: "Scale Your Income",
    problem: "Revenue is stagnant or unpredictable, and profit margins are slipping.",
    approach: "We analyze your revenue streams, pricing models, and market positioning to develop growth-focused strategies.",
    results: [
      "Increased revenue streams",
      "Healthier profit margins",
      "Predictable, scalable income",
    ],
    color: "from-gold/20 to-gold-dark/10",
  },
  {
    icon: BarChart3,
    title: "Process Improvement",
    tagline: "Work Smarter",
    problem: "Manual tasks, duplicated efforts, and outdated systems are holding your team back.",
    approach: "We implement lean process methodologies and modern tools to transform how your team works.",
    results: [
      "Higher team productivity",
      "Fewer errors & waste",
      "Focus on high-value work",
    ],
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Rocket,
    title: "Performance & Scaling Advisory",
    tagline: "Grow With Confidence",
    problem: "You're ready to scale but unsure how to do it without breaking what already works.",
    approach: "We build scaling frameworks that preserve your culture and quality while accelerating growth.",
    results: [
      "Controlled, confident expansion",
      "Scalable infrastructure",
      "Long-term success framework",
    ],
    color: "from-gold/20 to-gold-dark/10",
  },
];

const Services = () => (
  <main>
    <HeroSection
      bgImage={servicesHero}
      title="Strategic Consulting Designed for Growth"
      subtitle="Every service we offer is engineered to solve real business challenges and deliver measurable outcomes."
    >
      <Link to="/contact" className="btn-gold">Get Started Today</Link>
    </HeroSection>

    {/* Services Overview Strip */}
    <section className="section-padding section-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />
      <div className="container mx-auto max-w-6xl relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-gold uppercase tracking-widest text-sm font-semibold">What We Do</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-foreground mt-4">
              Five Pillars of <span className="text-gradient-gold">Business Growth</span>
            </h2>
            <p className="mt-4 text-dark-foreground/60 max-w-2xl mx-auto">
              Each service is designed to solve a specific growth challenge — together, they form a complete transformation framework.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {services.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.a
                href={`#service-${i}`}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="block glass-card-dark rounded-2xl p-6 text-center border border-gold/10 hover:border-gold/30 transition-colors duration-500 group cursor-pointer"
              >
                <div className="w-12 h-12 mx-auto rounded-xl gradient-gold flex items-center justify-center mb-4">
                  <s.icon className="text-dark" size={22} />
                </div>
                <span className="text-dark-foreground text-sm font-semibold leading-tight block">{s.title}</span>
                <ChevronRight className="mx-auto mt-3 text-gold/40 group-hover:text-gold transition-colors" size={16} />
              </motion.a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Detailed Service Sections */}
    {services.map((s, i) => {
      const isEven = i % 2 === 0;
      return (
        <section
          key={i}
          id={`service-${i}`}
          className={`section-padding relative overflow-hidden ${isEven ? "section-cream" : ""}`}
        >
          {/* Background accent */}
          <div className={`absolute ${isEven ? "top-0 right-0" : "bottom-0 left-0"} w-[400px] h-[400px] rounded-full bg-gradient-to-br ${s.color} blur-3xl pointer-events-none opacity-60`} />

          <div className="container mx-auto max-w-6xl relative z-10">
            <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${!isEven ? "lg:[direction:rtl]" : ""}`}>
              {/* Left: Info Side */}
              <div className={!isEven ? "lg:[direction:ltr]" : ""}>
                <AnimatedSection direction={isEven ? "left" : "right"}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg gradient-gold flex items-center justify-center">
                      <s.icon className="text-dark" size={20} />
                    </div>
                    <span className="text-gold-dark uppercase tracking-widest text-xs font-bold">{s.tagline}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground leading-tight">
                    {s.title}
                  </h2>
                  <div className="w-16 h-1 gradient-gold rounded-full mt-6 mb-6" />
                </AnimatedSection>

                <AnimatedSection delay={0.15} direction={isEven ? "left" : "right"}>
                  <div className="space-y-6">
                    {/* Problem */}
                    <div className="relative pl-6 border-l-2 border-destructive/30">
                      <span className="text-xs uppercase tracking-widest text-destructive font-bold">The Challenge</span>
                      <p className="text-muted-foreground mt-1 leading-relaxed">{s.problem}</p>
                    </div>

                    {/* Approach */}
                    <div className="relative pl-6 border-l-2 border-primary/40">
                      <span className="text-xs uppercase tracking-widest text-primary font-bold">Our Approach</span>
                      <p className="text-muted-foreground mt-1 leading-relaxed">{s.approach}</p>
                    </div>
                  </div>
                </AnimatedSection>
              </div>

              {/* Right: Results Card */}
              <div className={!isEven ? "lg:[direction:ltr]" : ""}>
                <AnimatedSection direction={isEven ? "right" : "left"} delay={0.2}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="relative group"
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="glass-card rounded-2xl p-8 md:p-10 relative border border-border/50 group-hover:border-gold/20 transition-colors duration-500">
                      <div className="flex items-center gap-2 mb-6">
                        <Sparkles className="text-gold" size={18} />
                        <span className="text-sm font-bold uppercase tracking-widest text-gold-dark">Expected Results</span>
                      </div>

                      <div className="space-y-4">
                        {s.results.map((result, j) => (
                          <motion.div
                            key={j}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + j * 0.1 }}
                            className="flex items-start gap-3"
                          >
                            <CheckCircle2 className="text-primary mt-0.5 shrink-0" size={20} />
                            <span className="text-foreground font-medium">{result}</span>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-8 pt-6 border-t border-border/50">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-2 text-primary font-semibold hover:text-gold transition-colors group/link"
                        >
                          <span>Discuss This Service</span>
                          <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              </div>
            </div>
          </div>
        </section>
      );
    })}

    {/* Why Choose Us Strip */}
    <section className="section-padding section-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <AnimatedSection>
          <div className="text-center mb-14">
            <span className="text-gold uppercase tracking-widest text-sm font-semibold">The Apex Difference</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-foreground mt-4">
              Why Businesses <span className="text-gradient-gold">Trust Us</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { icon: Zap, title: "Fast Results", desc: "Tangible improvements within the first 90 days of engagement." },
            { icon: Target, title: "Tailored Strategy", desc: "No cookie-cutter frameworks — every plan is custom-built for you." },
            { icon: Rocket, title: "Growth Focused", desc: "We measure success by your bottom line, not hours billed." },
          ].map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="glass-card-dark rounded-2xl p-8 text-center border border-gold/10 hover:border-gold/30 transition-colors duration-500 h-full"
              >
                <div className="w-14 h-14 mx-auto rounded-xl gradient-gold flex items-center justify-center mb-5">
                  <item.icon className="text-dark" size={26} />
                </div>
                <h3 className="text-lg font-serif font-bold text-dark-foreground">{item.title}</h3>
                <p className="text-dark-foreground/60 mt-3 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding relative overflow-hidden bg-gradient-to-br from-primary/90 to-dark">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsla(var(--gold),0.15),transparent_60%)] pointer-events-none" />
      <div className="container mx-auto max-w-3xl relative z-10 text-center">
        <AnimatedSection>
          <Sparkles className="mx-auto text-gold mb-6" size={32} />
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-foreground">
            Not Sure Which Service You Need?
          </h2>
          <p className="mt-6 text-dark-foreground/70 text-lg max-w-xl mx-auto">
            Book a free strategy call and we'll help identify the best path forward for your business.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-gold inline-flex items-center gap-2 justify-center">
              Book Free Strategy Call <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn-outline-gold inline-flex items-center gap-2 justify-center">
              Learn About Us
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </main>
);

export default Services;
