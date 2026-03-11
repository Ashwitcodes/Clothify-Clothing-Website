import { useState } from "react";
import { Ruler, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const AISizePredictor = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [predictedSize, setPredictedSize] = useState("");
  const [showResult, setShowResult] = useState(false);

  const predictSize = () => {
    const h = parseInt(height);
    const w = parseInt(weight);
    if (!h || !w || !bodyType) return;

    const bmi = w / ((h / 100) ** 2);
    let size: string;

    if (bodyType === "slim") {
      if (bmi < 18.5) size = "XS";
      else if (bmi < 22) size = "S";
      else if (bmi < 25) size = "M";
      else size = "L";
    } else if (bodyType === "athletic") {
      if (bmi < 20) size = "S";
      else if (bmi < 24) size = "M";
      else if (bmi < 27) size = "L";
      else size = "XL";
    } else {
      if (bmi < 22) size = "M";
      else if (bmi < 26) size = "L";
      else if (bmi < 30) size = "XL";
      else size = "XXL";
    }

    setPredictedSize(size);
    setShowResult(true);
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Ruler className="w-5 h-5 text-accent" />
        <h3 className="font-display font-semibold text-lg">AI Size Predictor</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-5">
        Enter your measurements and let AI suggest the perfect size.
      </p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Height (cm)</label>
          <input
            type="number"
            placeholder="170"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full bg-secondary rounded-md px-3 py-2 text-sm border border-border focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Weight (kg)</label>
          <input
            type="number"
            placeholder="65"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-secondary rounded-md px-3 py-2 text-sm border border-border focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      <div className="mb-4">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Body Type</label>
        <div className="flex gap-2">
          {["slim", "athletic", "curvy"].map((bt) => (
            <button
              key={bt}
              onClick={() => setBodyType(bt)}
              className={`flex-1 py-2 text-sm rounded-md font-medium capitalize transition-colors ${
                bodyType === bt
                  ? "bg-accent text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {bt}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={predictSize}
        disabled={!height || !weight || !bodyType}
        className="w-full bg-gold-gradient text-primary-foreground py-2.5 rounded-md font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
      >
        <Sparkles className="w-4 h-4" /> Predict My Size
      </button>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-4 rounded-lg bg-accent/10 border border-accent/20 text-center"
          >
            <p className="text-sm text-muted-foreground">Your recommended size:</p>
            <p className="text-3xl font-display font-bold text-accent mt-1">{predictedSize}</p>
            <p className="text-xs text-muted-foreground mt-2">
              Based on {height}cm, {weight}kg, {bodyType} body type
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AISizePredictor;
