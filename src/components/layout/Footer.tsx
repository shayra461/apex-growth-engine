import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.svg";

const Footer = () => (
  <footer className="section-dark border-t border-gold/10">
    <div className="container mx-auto px-4 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-4">
          <img src={logo} alt="Apex SVC Consulting" className="h-20 w-auto" />
          <p className="text-dark-foreground/70 text-sm leading-relaxed">
            Helping small businesses scale with clarity, strategy, and confidence. Your growth partner.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gradient-gold font-serif text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              { label: "Services", to: "/services" },
              { label: "Blog", to: "/blog" },
              { label: "Contact", to: "/contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-dark-foreground/60 hover:text-gold text-sm transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-gradient-gold font-serif text-lg mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-dark-foreground/60">
            <li>Business Strategy</li>
            <li>Operational Optimization</li>
            <li>Revenue Growth Planning</li>
            <li>Process Improvement</li>
            <li>Performance Advisory</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-gradient-gold font-serif text-lg mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-dark-foreground/60">
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-gold" />
              info@apexsvc.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold" />
              +1 (555) 000-0000
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-gold mt-0.5" />
              Business District, Suite 200
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-gold/10 text-center text-sm text-dark-foreground/40">
        © {new Date().getFullYear()} Apex SVC Consulting. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
