import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import FilterSidebar, { Filters } from "@/components/FilterSidebar";
import AISizePredictor from "@/components/AISizePredictor";
import { products } from "@/data/products";

const Shop = () => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    category: "",
    color: "",
    size: "",
    priceRange: [0, 100000],
    sortBy: "default",
  });

  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.toLowerCase() || "";

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (filters.category && p.category !== filters.category) return false;
      if (filters.color && !p.colors.includes(filters.color)) return false;
      if (filters.size && !p.sizes.includes(filters.size)) return false;
      if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false;

      if (query) {
        const inName = p.name.toLowerCase().includes(query);
        const inDesc = p.description.toLowerCase().includes(query);
        if (!inName && !inDesc) return false;
      }

      return true;
    });

    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [filters]);

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold">Shop Collection</h1>
            {query && (
              <p className="text-sm text-muted-foreground">Search results for "{query}"</p>
            )}
            <p className="text-muted-foreground mt-1">{filtered.length} products</p>
          </div>
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-sm font-medium"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-8">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            open={mobileFiltersOpen}
            onClose={() => setMobileFiltersOpen(false)}
          />

          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No products match your filters.</p>
                <button
                  onClick={() =>
                    setFilters({ category: "", color: "", size: "", priceRange: [0, 100000], sortBy: "default" })
                  }
                  className="mt-4 text-accent underline text-sm"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}

            <div className="mt-12">
              <AISizePredictor />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
