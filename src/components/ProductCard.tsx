import { Heart, ShoppingBag, Star } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/store/useStore";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";

const ProductCard = ({ product }: { product: Product }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useStore();
  const wishlisted = isInWishlist(product.id);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0]);

  const handleAddToCart = () => {
    addToCart(product, selectedSize);
    toast.success(`${product.name} (${selectedSize}) added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative bg-card rounded-lg overflow-hidden border border-border hover:shadow-luxury transition-all duration-500"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300" />

        <button
          onClick={() => {
            toggleWishlist(product);
            toast(wishlisted ? "Removed from wishlist" : "Added to wishlist");
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110"
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-rose text-rose" : "text-foreground"}`} />
        </button>

        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex gap-1 mb-2 flex-wrap">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`px-2 py-1 text-xs rounded font-medium transition-colors ${
                  selectedSize === s
                    ? "bg-accent text-primary-foreground"
                    : "bg-background/80 backdrop-blur-sm text-foreground hover:bg-background"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={handleAddToCart}
            className="w-full bg-gold-gradient text-primary-foreground py-2.5 rounded-md text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <ShoppingBag className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-1">
          <Star className="w-3.5 h-3.5 fill-accent text-accent" />
          <span className="text-xs text-muted-foreground">{product.rating}</span>
        </div>
        <h3 className="font-medium text-sm leading-tight mb-1 line-clamp-2">{product.name}</h3>
        <p className="font-display text-lg font-semibold">₹{product.price.toLocaleString()}</p>
        <div className="flex gap-1 mt-2">
          {product.colors.slice(0, 3).map((c) => (
            <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">
              {c}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
