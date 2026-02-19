import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import blogHero from "@/assets/blog-hero.jpg";
import blog1 from "@/assets/blog/blog-1.jpg";
import blog2 from "@/assets/blog/blog-2.jpg";
import blog3 from "@/assets/blog/blog-3.jpg";
import blog4 from "@/assets/blog/blog-4.jpg";
import blog5 from "@/assets/blog/blog-5.jpg";
import blog6 from "@/assets/blog/blog-6.jpg";
import { ArrowRight, Clock, Tag, TrendingUp } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Strategy", "Growth", "Operations", "Leadership"];

const posts = [
  { title: "5 Signs Your Business Needs a Strategy Overhaul", category: "Strategy", date: "Feb 15, 2026", excerpt: "If your business feels stuck, it might be time to rethink your approach. Here are 5 red flags to watch for.", image: blog1, readTime: "6 min read", featured: true },
  { title: "How SMEs Can Compete with Larger Corporations", category: "Growth", date: "Feb 10, 2026", excerpt: "Small doesn't mean weak. Learn strategic advantages that give SMEs the edge.", image: blog2, readTime: "5 min read" },
  { title: "Operational Efficiency: The Silent Profit Driver", category: "Operations", date: "Feb 5, 2026", excerpt: "Most businesses leak profit through inefficiency. Here's how to plug the holes.", image: blog3, readTime: "7 min read" },
  { title: "Building a Leadership Team That Scales", category: "Leadership", date: "Jan 28, 2026", excerpt: "Your team is your most valuable asset. Learn how to build one that grows with you.", image: blog4, readTime: "8 min read" },
  { title: "Revenue Diversification Strategies for 2026", category: "Growth", date: "Jan 20, 2026", excerpt: "Don't put all your eggs in one basket. Explore proven diversification models.", image: blog5, readTime: "6 min read" },
  { title: "The Consulting Process Demystified", category: "Strategy", date: "Jan 15, 2026", excerpt: "What actually happens when you hire a business consultant? A transparent look.", image: blog6, readTime: "4 min read" },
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
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    c === active
                      ? "btn-gold"
                      : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Article - Large Card */}
      {active === "All" && (
        <section className="section-padding pb-0">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection>
              <div className="group relative rounded-2xl overflow-hidden hover-lift cursor-pointer">
                {/* Background Image */}
                <div className="relative h-[450px] md:h-[500px]">
                  <img
                    src={posts[0].image}
                    alt={posts[0].title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gold/20 text-gold border border-gold/30 backdrop-blur-sm">
                      <TrendingUp size={12} className="inline mr-1" />
                      Featured
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-card/10 text-dark-foreground/80 backdrop-blur-sm border border-dark-foreground/10">
                      {posts[0].category}
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-4xl font-serif font-bold text-dark-foreground leading-tight max-w-2xl">
                    {posts[0].title}
                  </h2>
                  <p className="text-dark-foreground/70 mt-3 max-w-xl text-sm md:text-base leading-relaxed">
                    {posts[0].excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-4 text-xs text-dark-foreground/50">
                      <span className="flex items-center gap-1"><Clock size={12} /> {posts[0].date}</span>
                      <span>{posts[0].readTime}</span>
                    </div>
                    <span className="inline-flex items-center gap-2 text-gold font-semibold text-sm group-hover:gap-3 transition-all">
                      Read Article <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="section-padding">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post, i) => (
              <AnimatedSection key={post.title} delay={i * 0.1}>
                <motion.div
                  className="group rounded-2xl overflow-hidden bg-card shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer h-full flex flex-col border border-border/50"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-card/90 text-primary backdrop-blur-sm border border-border/50">
                        {post.category}
                      </span>
                    </div>
                    {/* Read time */}
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-dark/70 text-dark-foreground/80 backdrop-blur-sm">
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {post.date}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-foreground group-hover:text-primary transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mt-3 flex-1 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="mt-5 pt-4 border-t border-border/50">
                      <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold group-hover:text-gold group-hover:gap-3 transition-all duration-300">
                        Read More <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </motion.div>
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
