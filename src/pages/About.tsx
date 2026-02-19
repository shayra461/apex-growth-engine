import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import aboutHero from "@/assets/about-hero.jpg";
import { Heart, Eye, Compass, Award, Users, Zap } from "lucide-react";

const values = [
  { icon: Heart, title: "Integrity", desc: "Honest, transparent partnerships built on trust." },
  { icon: Eye, title: "Vision", desc: "We see the bigger picture and plan for lasting growth." },
  { icon: Compass, title: "Strategic Focus", desc: "Every action is tied to measurable outcomes." },
  { icon: Award, title: "Excellence", desc: "We deliver premium quality in everything we do." },
  { icon: Users, title: "Partnership", desc: "Your success is our success — we're in it together." },
  { icon: Zap, title: "Innovation", desc: "Modern solutions for modern business challenges." },
];

const About = () => (
  <main>
    <HeroSection
      bgImage={aboutHero}
      title="Built to Empower Growing Businesses"
      subtitle="We bring decades of experience, deep industry knowledge, and a genuine passion for helping small businesses thrive."
    />

    {/* Founder Story */}
    <section className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <AnimatedSection>
          <span className="text-primary uppercase tracking-widest text-sm font-semibold">Our Story</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-4">
            Why We Started Apex SVC Consulting
          </h2>
          <div className="mt-8 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Apex SVC Consulting was born from a simple observation: small businesses are the backbone of the economy, yet they rarely have access to the same caliber of strategic consulting that large corporations enjoy.
            </p>
            <p>
              Our founder spent years working with Fortune 500 companies before realizing that the same proven frameworks — adapted for smaller, more agile organizations — could produce extraordinary results. The mission became clear: bring world-class business strategy to the entrepreneurs and SMEs who need it most.
            </p>
            <p>
              Today, Apex SVC Consulting serves businesses across industries, helping them unlock growth, streamline operations, and build the confidence to scale with purpose.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="section-padding section-dark">
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12">
          <AnimatedSection direction="left">
            <div className="glass-card-dark rounded-xl p-10">
              <h3 className="text-2xl font-serif font-bold text-gradient-gold">Our Mission</h3>
              <p className="mt-4 text-dark-foreground/70 leading-relaxed">
                To empower small businesses with actionable strategies, operational clarity, and the confidence to achieve sustainable, profitable growth.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="glass-card-dark rounded-xl p-10">
              <h3 className="text-2xl font-serif font-bold text-gradient-gold">Our Vision</h3>
              <p className="mt-4 text-dark-foreground/70 leading-relaxed">
                To be the most trusted growth partner for ambitious small businesses worldwide, transforming potential into performance.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Core Values */}
    <section className="section-padding section-cream">
      <div className="container mx-auto max-w-6xl">
        <AnimatedSection>
          <div className="text-center">
            <span className="text-primary uppercase tracking-widest text-sm font-semibold">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mt-4">Core Values</h2>
          </div>
        </AnimatedSection>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-card rounded-xl p-8 hover-lift text-center">
                <v.icon className="mx-auto text-primary" size={36} />
                <h3 className="text-lg font-serif font-bold text-foreground mt-4">{v.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding section-dark text-center">
      <div className="container mx-auto max-w-3xl">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-dark-foreground">
            Let's Build Something Great Together
          </h2>
          <p className="mt-4 text-dark-foreground/70">Ready to see how strategic consulting can transform your business?</p>
          <Link to="/contact" className="btn-gold mt-8 inline-block">
            Book Your Free Consultation
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </main>
);

export default About;
