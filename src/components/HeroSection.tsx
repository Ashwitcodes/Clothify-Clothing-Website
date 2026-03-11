import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-fashion.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <img
        src={heroImage}
        alt="Luxury fashion editorial"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 backdrop-blur-sm text-warm-cream text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" /> AI-Powered Styling
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-warm-cream leading-[1.1] mb-6">
              Dress for
              <br />
              <span className="text-gold-gradient">Every Moment</span>
            </h1>
            <p className="text-warm-cream/80 text-lg mb-8 max-w-md leading-relaxed">
              Let our AI stylist recommend the perfect outfit for your occasion, season, and personal style.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/ai-stylist"
                className="inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:opacity-90 transition-opacity shadow-luxury"
              >
                <Sparkles className="w-4 h-4" /> Try AI Stylist
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border border-warm-cream/30 text-warm-cream px-8 py-3.5 rounded-lg font-semibold hover:bg-warm-cream/10 transition-colors backdrop-blur-sm"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
