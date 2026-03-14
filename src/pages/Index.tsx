import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Index = () => {
  const featured = products.slice(0, 4);

  return (
    <div>
      <HeroSection />

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-display font-bold">Trending Now</h2>
            <p className="text-muted-foreground mt-2">Curated picks for every style</p>
          </div>
          <Link
            to="/shop"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* AI Stylist CTA */}
      <section className="bg-secondary py-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" /> Powered by AI
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              Not Sure What to Wear?
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8 text-lg">
              Tell us the occasion, your favorite colors, and the season — we'll style the perfect outfit for you.
            </p>
            <Link
              to="/ai-stylist"
              className="inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground px-8 py-3.5 rounded-lg font-semibold shadow-luxury hover:opacity-90 transition-opacity"
            >
              <Sparkles className="w-4 h-4" /> Get AI Recommendations
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="font-display text-2xl font-bold mb-2">
            CLOTH<span className="text-gold-gradient">STYLE</span>
          </h3>
          <p className="text-primary-foreground/60 text-sm">
            © 2026 ClothStyle. AI-Powered Fashion for Everyone.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
