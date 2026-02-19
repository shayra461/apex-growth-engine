import HeroSection from "@/components/HeroSection";
import AnimatedSection from "@/components/AnimatedSection";
import contactHero from "@/assets/contact-hero.jpg";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <HeroSection
        bgImage={contactHero}
        title="Let's Grow Your Business Together"
        subtitle="Schedule a free strategy call and take the first step toward profitable, sustainable growth."
      />

      <section className="section-padding">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                  Book Your Free Strategy Call
                </h2>
                <p className="mt-2 text-muted-foreground text-sm">
                  Fill in the form below and we'll be in touch within 24 hours.
                </p>
                {submitted ? (
                  <div className="mt-8 glass-card rounded-xl p-10 text-center">
                    <div className="text-primary text-4xl mb-4">✓</div>
                    <h3 className="text-xl font-serif font-bold text-foreground">Thank You!</h3>
                    <p className="text-muted-foreground mt-2">We've received your inquiry and will reach out shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Full Name</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="John Smith" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                        <input required type="email" className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="john@company.com" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Business Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your Company" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
                        <input type="tel" className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary" placeholder="+1 (555) 000-0000" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Main Business Challenge</label>
                      <textarea required rows={4} className="w-full px-4 py-3 rounded-md border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="Tell us about your biggest challenge..." />
                    </div>
                    <button type="submit" className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2">
                      <Send size={16} /> Book Your Free Strategy Call
                    </button>
                  </form>
                )}
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.2}>
                <div className="glass-card rounded-xl p-8 space-y-6">
                  <h3 className="text-xl font-serif font-bold text-foreground">Get in Touch</h3>
                  <div className="flex items-start gap-3">
                    <Mail className="text-primary mt-1" size={20} />
                    <div>
                      <div className="text-sm font-medium text-foreground">Email</div>
                      <div className="text-muted-foreground text-sm">info@apexsvc.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="text-primary mt-1" size={20} />
                    <div>
                      <div className="text-sm font-medium text-foreground">Phone</div>
                      <div className="text-muted-foreground text-sm">+1 (555) 000-0000</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="text-primary mt-1" size={20} />
                    <div>
                      <div className="text-sm font-medium text-foreground">Location</div>
                      <div className="text-muted-foreground text-sm">Business District, Suite 200</div>
                    </div>
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="mt-6 rounded-xl overflow-hidden border border-border h-64 bg-muted flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Google Maps Embed</span>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
