import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import servicesHero from "@/assets/services-hero.jpg";
import { Target, Cog, TrendingUp, BarChart3, Rocket, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Business Strategy Development",
    problem: "You know where you want to go but don't have a clear roadmap to get there.",
    approach: "We conduct a thorough analysis of your market, competitors, and internal capabilities to craft a bespoke strategic plan aligned with your vision.",
    results: "A clear, actionable business strategy with defined milestones, KPIs, and a timeline for execution.",
  },
  {
    icon: Cog,
    title: "Operational Optimization",
    problem: "Inefficient processes are creating bottlenecks, wasting resources, and limiting growth.",
    approach: "We map your current workflows, identify friction points, and redesign operations for peak efficiency.",
    results: "Streamlined operations, reduced costs, and a business that runs like a well-oiled machine.",
  },
  {
    icon: TrendingUp,
    title: "Revenue & Profit Growth Planning",
    problem: "Revenue is stagnant or unpredictable, and profit margins are slipping.",
    approach: "We analyze your revenue streams, pricing models, and market positioning to develop growth-focused strategies.",
    results: "Increased revenue, healthier profit margins, and predictable, scalable income streams.",
  },
  {
    icon: BarChart3,
    title: "Process Improvement",
    problem: "Manual tasks, duplicated efforts, and outdated systems are holding your team back.",
    approach: "We implement lean process methodologies and modern tools to transform how your team works.",
    results: "Higher productivity, fewer errors, and a team empowered to focus on high-value work.",
  },
  {
    icon: Rocket,
    title: "Performance & Scaling Advisory",
    problem: "You're ready to scale but unsure how to do it without breaking what already works.",
    approach: "We build scaling frameworks that preserve your culture and quality while accelerating growth.",
    results: "Confident, controlled expansion with infrastructure built to support long-term success.",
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

    {/* Services Detail */}
    {services.map((s, i) => (
      <section key={i} className={`section-padding ${i % 2 === 0 ? "" : "section-cream"}`}>
        <div className="container mx-auto max-w-5xl">
          <AnimatedSection direction={i % 2 === 0 ? "left" : "right"}>
            <div className="flex items-start gap-4 mb-6">
              <s.icon className="text-primary flex-shrink-0 mt-1" size={32} />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">{s.title}</h2>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-3 gap-8 mt-8">
            {[
              { label: "The Problem", content: s.problem },
              { label: "Our Approach", content: s.approach },
              { label: "Expected Results", content: s.results },
            ].map((card, j) => (
              <AnimatedSection key={j} delay={j * 0.15}>
                <div className="glass-card rounded-xl p-6 hover-lift h-full">
                  <div className="text-xs uppercase tracking-widest text-primary font-semibold mb-3">{card.label}</div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{card.content}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <AnimatedSection delay={0.3}>
            <div className="mt-8">
              <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-gold transition-colors text-sm">
                Discuss This Service <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    ))}

    {/* CTA */}
    <section className="section-padding section-dark text-center">
      <div className="container mx-auto max-w-3xl">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-foreground">
            Not Sure Which Service You Need?
          </h2>
          <p className="mt-4 text-dark-foreground/70">
            Book a free strategy call and we'll help identify the best path forward for your business.
          </p>
          <Link to="/contact" className="btn-gold mt-8 inline-flex items-center gap-2">
            Book Free Strategy Call <ArrowRight size={18} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </main>
);

export default Services;
