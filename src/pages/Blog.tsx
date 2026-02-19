import { Link } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import blogHero from "@/assets/blog-hero.jpg";
import { ArrowRight, Clock, Tag } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Strategy", "Growth", "Operations", "Leadership"];

const posts = [
  { title: "5 Signs Your Business Needs a Strategy Overhaul", category: "Strategy", date: "Feb 15, 2026", excerpt: "If your business feels stuck, it might be time to rethink your approach. Here are 5 red flags to watch for.", featured: true },
  { title: "How SMEs Can Compete with Larger Corporations", category: "Growth", date: "Feb 10, 2026", excerpt: "Small doesn't mean weak. Learn strategic advantages that give SMEs the edge." },
  { title: "Operational Efficiency: The Silent Profit Driver", category: "Operations", date: "Feb 5, 2026", excerpt: "Most businesses leak profit through inefficiency. Here's how to plug the holes." },
  { title: "Building a Leadership Team That Scales", category: "Leadership", date: "Jan 28, 2026", excerpt: "Your team is your most valuable asset. Learn how to build one that grows with you." },
  { title: "Revenue Diversification Strategies for 2026", category: "Growth", date: "Jan 20, 2026", excerpt: "Don't put all your eggs in one basket. Explore proven diversification models." },
  { title: "The Consulting Process Demystified", category: "Strategy", date: "Jan 15, 2026", excerpt: "What actually happens when you hire a business consultant? A transparent look." },
];

const Blog = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <main>
      <HeroSection
        bgImage={blogHero}
        title="Insights for Ambitious Business Owners"
        subtitle="Expert articles, strategies, and resources to help you grow your business with confidence."
      />

      {/* Categories */}
      <section className="section-padding pb-0">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection>
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                    c === active
                      ? "btn-gold"
                      : "bg-muted text-muted-foreground hover:bg-primary/10"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured */}
      {active === "All" && (
        <section className="section-padding pb-0">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection>
              <div className="glass-card rounded-xl p-8 md:p-12 hover-lift">
                <span className="text-xs uppercase tracking-widest text-primary font-semibold">Featured Article</span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mt-3">
                  {posts[0].title}
                </h2>
                <p className="text-muted-foreground mt-3 max-w-2xl">{posts[0].excerpt}</p>
                <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock size={14} /> {posts[0].date}</span>
                  <span className="flex items-center gap-1"><Tag size={14} /> {posts[0].category}</span>
                </div>
                <button className="mt-6 inline-flex items-center gap-2 text-primary font-semibold hover:text-gold transition-colors text-sm">
                  Read Article <ArrowRight size={16} />
                </button>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="section-padding">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <AnimatedSection key={post.title} delay={i * 0.1}>
                <div className="glass-card rounded-xl overflow-hidden hover-lift group h-full flex flex-col">
                  <div className="h-48 bg-primary/10 flex items-center justify-center">
                    <span className="text-primary/30 text-6xl font-serif font-bold">{post.title[0]}</span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Clock size={12} /> {post.date}</span>
                      <span className="flex items-center gap-1"><Tag size={12} /> {post.category}</span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-2 flex-1">{post.excerpt}</p>
                    <button className="mt-4 inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:text-gold transition-colors">
                      Read More <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-padding section-dark text-center">
        <div className="container mx-auto max-w-xl">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-dark-foreground">
              Subscribe to Our Newsletter
            </h2>
            <p className="mt-3 text-dark-foreground/70 text-sm">
              Get weekly insights delivered straight to your inbox. No spam, just value.
            </p>
            <form className="mt-8 flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-md border border-gold/20 bg-dark-card text-dark-foreground focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button type="submit" className="btn-gold whitespace-nowrap">Subscribe</button>
            </form>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding section-cream text-center">
        <div className="container mx-auto max-w-3xl">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
              Want Personalized Advice?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Our team is ready to help you create a custom growth strategy for your business.
            </p>
            <Link to="/contact" className="btn-gold mt-8 inline-flex items-center gap-2">
              Book Free Consultation <ArrowRight size={18} />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
};

export default Blog;
