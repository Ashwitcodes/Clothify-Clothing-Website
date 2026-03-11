import { useState, useMemo } from "react";
import { Sparkles, RefreshCw } from "lucide-react";
import { occasions, seasons, allColors, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import AISizePredictor from "@/components/AISizePredictor";
import { motion, AnimatePresence } from "framer-motion";

const AIStylist = () => {
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [selectedSeason, setSelectedSeason] = useState("");
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [showResults, setShowResults] = useState(false);

  const toggleColor = (c: string) =>
    setSelectedColors((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );

  const recommendations = useMemo(() => {
    if (!selectedOccasion && !selectedSeason && selectedColors.length === 0) return [];

    return products
      .map((p) => {
        let score = 0;
        if (selectedOccasion && p.occasion.includes(selectedOccasion)) score += 3;
        if (selectedSeason && p.season.includes(selectedSeason)) score += 2;
        if (selectedColors.length > 0 && p.colors.some((c) => selectedColors.includes(c)))
          score += 2;
        return { ...p, score };
      })
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [selectedOccasion, selectedSeason, selectedColors]);

  const handleGetRecommendations = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setSelectedOccasion("");
    setSelectedSeason("");
    setSelectedColors([]);
    setShowResults(false);
  };

  const ChipSelector = ({
    title,
    options,
    selected,
    onSelect,
  }: {
    title: string;
    options: string[];
    selected: string | string[];
    onSelect: (v: string) => void;
  }) => (
    <div className="mb-6">
      <h3 className="font-display font-semibold text-sm uppercase tracking-wide text-muted-foreground mb-3">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const isSelected = Array.isArray(selected) ? selected.includes(o) : selected === o;
          return (
            <button
              key={o}
              onClick={() => onSelect(o)}
              className={`px-4 py-2 text-sm rounded-full font-medium transition-all ${
                isSelected
                  ? "bg-accent text-primary-foreground shadow-luxury scale-105"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" /> AI-Powered
          </span>
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-3">
            Your Personal AI Stylist
          </h1>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            Select your occasion, season, and favorite colors — we'll curate the perfect outfits for you.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-xl p-6 md:p-8 mb-8">
            <ChipSelector
              title="What's the occasion?"
              options={occasions}
              selected={selectedOccasion}
              onSelect={(v) => setSelectedOccasion(selectedOccasion === v ? "" : v)}
            />
            <ChipSelector
              title="Which season?"
              options={seasons}
              selected={selectedSeason}
              onSelect={(v) => setSelectedSeason(selectedSeason === v ? "" : v)}
            />
            <ChipSelector
              title="Preferred colors (select multiple)"
              options={allColors}
              selected={selectedColors}
              onSelect={toggleColor}
            />

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleGetRecommendations}
                disabled={!selectedOccasion && !selectedSeason && selectedColors.length === 0}
                className="flex-1 bg-gold-gradient text-primary-foreground py-3 rounded-lg font-semibold flex items-center justify-center gap-2 shadow-luxury disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-4 h-4" /> Get Recommendations
              </button>
              <button
                onClick={handleReset}
                className="px-4 py-3 rounded-lg border border-border text-muted-foreground hover:bg-secondary transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {recommendations.length > 0 ? (
                  <>
                    <h2 className="text-2xl font-display font-bold mb-6">
                      ✨ We Recommend These for You
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-10">
                      {recommendations.map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground text-lg">
                      No matching outfits found. Try different preferences!
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8">
            <AISizePredictor />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIStylist;
