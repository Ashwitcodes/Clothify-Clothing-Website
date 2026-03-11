import { useStore } from "@/store/useStore";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useStore();

  if (cart.length === 0) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
          <h2 className="text-2xl font-display font-bold mb-2">Your Cart is Empty</h2>
          <p className="text-muted-foreground mb-6">Start shopping to add items.</p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <h1 className="text-3xl font-display font-bold mb-8">Shopping Cart</h1>

        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <motion.div
              key={item.product.id + item.selectedSize}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-4 bg-card border border-border rounded-lg p-4"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-24 h-32 object-cover rounded-md"
              />
              <div className="flex-1">
                <h3 className="font-medium text-sm mb-1">{item.product.name}</h3>
                <p className="text-xs text-muted-foreground mb-1">Size: {item.selectedSize}</p>
                <p className="font-display font-semibold">₹{item.product.price.toLocaleString()}</p>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-border rounded-md">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="px-2 py-1 hover:bg-secondary transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="px-2 py-1 hover:bg-secondary transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-destructive hover:text-destructive/80 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display font-bold">
                  ₹{(item.product.price * item.quantity).toLocaleString()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex justify-between mb-2">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold">₹{cartTotal().toLocaleString()}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span className="text-muted-foreground">Shipping</span>
            <span className="text-sm text-accent font-medium">FREE</span>
          </div>
          <div className="border-t border-border pt-4 flex justify-between">
            <span className="font-display text-lg font-bold">Total</span>
            <span className="font-display text-lg font-bold">₹{cartTotal().toLocaleString()}</span>
          </div>
          <button className="w-full mt-6 bg-gold-gradient text-primary-foreground py-3 rounded-lg font-semibold shadow-luxury hover:opacity-90 transition-opacity">
            Proceed to Checkout
          </button>
          <button
            onClick={clearCart}
            className="w-full mt-3 text-sm text-muted-foreground hover:text-destructive transition-colors"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
