import { categories, allColors, allSizes } from "@/data/products";
import { X } from "lucide-react";

type Filters = {
  category: string;
  color: string;
  size: string;
  priceRange: [number, number];
  sortBy: string;
};

type Props = {
  filters: Filters;
  setFilters: (f: Filters) => void;
  open: boolean;
  onClose: () => void;
};

const priceRanges: { label: string; range: [number, number] }[] = [
  { label: "All Prices", range: [0, 100000] },
  { label: "Under ₹3,000", range: [0, 3000] },
  { label: "₹3,000 - ₹6,000", range: [3000, 6000] },
  { label: "₹6,000 - ₹10,000", range: [6000, 10000] },
  { label: "Above ₹10,000", range: [10000, 100000] },
];

const FilterSidebar = ({ filters, setFilters, open, onClose }: Props) => {
  const update = (key: keyof Filters, value: unknown) =>
    setFilters({ ...filters, [key]: value });

  const FilterSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="mb-6">
      <h4 className="font-display font-semibold text-sm mb-3 tracking-wide uppercase text-muted-foreground">
        {title}
      </h4>
      {children}
    </div>
  );

  const content = (
    <div className="space-y-2">
      <FilterSection title="Category">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update("category", "")}
            className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
              !filters.category ? "bg-accent text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => update("category", filters.category === c ? "" : c)}
              className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
                filters.category === c ? "bg-accent text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Color">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update("color", "")}
            className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
              !filters.color ? "bg-accent text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            All
          </button>
          {allColors.map((c) => (
            <button
              key={c}
              onClick={() => update("color", filters.color === c ? "" : c)}
              className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
                filters.color === c ? "bg-accent text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => update("size", "")}
            className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
              !filters.size ? "bg-accent text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            All
          </button>
          {allSizes.map((s) => (
            <button
              key={s}
              onClick={() => update("size", filters.size === s ? "" : s)}
              className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
                filters.size === s ? "bg-accent text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price">
        <div className="flex flex-col gap-2">
          {priceRanges.map((pr) => (
            <button
              key={pr.label}
              onClick={() => update("priceRange", pr.range)}
              className={`text-left px-3 py-2 text-xs rounded-md font-medium transition-colors ${
                filters.priceRange[0] === pr.range[0] && filters.priceRange[1] === pr.range[1]
                  ? "bg-accent text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80"
              }`}
            >
              {pr.label}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Sort By">
        <select
          value={filters.sortBy}
          onChange={(e) => update("sortBy", e.target.value)}
          className="w-full bg-secondary text-foreground text-sm rounded-md px-3 py-2 border border-border focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block w-64 shrink-0">{content}</div>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/50" onClick={onClose} />
          <div className="absolute right-0 top-0 h-full w-80 bg-background p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-lg font-semibold">Filters</h3>
              <button onClick={onClose}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
};

export default FilterSidebar;
export type { Filters };
