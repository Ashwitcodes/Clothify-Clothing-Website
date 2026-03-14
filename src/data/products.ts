import dressRed from "@/assets/products/dress-red.jpg";
import dressRed2 from "@/assets/products/dress-green.jpeg"
import blazerNavy from "@/assets/products/Blue Dress.jpeg";
import gownBlack from "@/assets/products/Gown Dress.jpeg";
import shirtCream from "@/assets/products/Cream Suit.jpeg";
import dressOlive from "@/assets/products/dress-olive.jpg";
import coatMaroon from "@/assets/products/coat-maroon.jpg";
import suitWhite from "@/assets/products/suit-white.jpg";
import blousePink from "@/assets/products/blouse-pink.jpg";
import trousersGray from "@/assets/products/trousers-gray.jpg";
import kurtaTeal from "@/assets/products/kurta-teal.jpg";
import hoodieBeige from "@/assets/products/hoodie-beige.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: "Dresses" | "Tops" | "Bottoms" | "Outerwear" | "Ethnic" | "Suits";
  colors: string[];
  sizes: string[];
  occasion: string[];
  season: string[];
  description: string;
  rating: number;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Scarlet V-Neck Cocktail Dress",
    price: 4999,
    image: dressRed2,
    category: "Dresses",
    colors: ["Red"],
    sizes: ["XS", "S", "M", "L", "XL"],
    occasion: ["Party", "Date Night", "Wedding"],
    season: ["Summer", "Spring"],
    description: "A stunning red cocktail dress with a plunging V-neckline and balloon sleeves. Perfect for making a statement.",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Navy Tailored Blazer",
    price: 6499,
    image: blazerNavy,
    category: "Outerwear",
    colors: ["Navy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    occasion: ["Office", "Formal", "Business Meeting"],
    season: ["Autumn", "Winter", "Spring"],
    description: "A sharply tailored navy blazer that transitions seamlessly from boardroom to dinner.",
    rating: 4.6,
  },
  {
    id: "3",
    name: "Embroidered Sharara Suit Set",
    price: 12999,
    image: gownBlack,
    category: "Dresses",
    colors: ["Black"],
    sizes: ["XS", "S", "M", "L"],
    occasion: ["Gala", "Wedding", "Party", "Red Carpet"],
    season: ["Winter", "Autumn"],
    description: "An exquisite black evening gown with flowing chiffon cape sleeves and a dramatic thigh-high slit.",
    rating: 4.9,
  },
  {
    id: "4",
    name: "Cream Linen Casual Shirt",
    price: 2499,
    image: shirtCream,
    category: "Tops",
    colors: ["Cream", "White"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    occasion: ["Casual", "Beach", "Brunch"],
    season: ["Summer", "Spring"],
    description: "A relaxed cream linen shirt with rolled sleeves. Effortlessly chic for warm days.",
    rating: 4.5,
  },
  {
    id: "5",
    name: "Olive Summer Maxi Dress",
    price: 3999,
    image: dressOlive,
    category: "Dresses",
    colors: ["Green", "Olive"],
    sizes: ["XS", "S", "M", "L"],
    occasion: ["Casual", "Beach", "Date Night", "Vacation"],
    season: ["Summer", "Spring"],
    description: "A flowing olive maxi dress with a cinched waist and delicate spaghetti straps.",
    rating: 4.7,
  },
  {
    id: "6",
    name: "Maroon Wool Winter Coat",
    price: 8999,
    image: coatMaroon,
    category: "Outerwear",
    colors: ["Maroon", "Red"],
    sizes: ["S", "M", "L", "XL"],
    occasion: ["Formal", "Office", "Casual"],
    season: ["Winter", "Autumn"],
    description: "A luxurious maroon wool coat with a belted waist. Classic warmth meets modern elegance.",
    rating: 4.8,
  },
  {
    id: "7",
    name: "Ivory Wedding Suit",
    price: 15999,
    image: suitWhite,
    category: "Suits",
    colors: ["White", "Cream"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    occasion: ["Wedding", "Gala", "Red Carpet"],
    season: ["Spring", "Summer", "Autumn"],
    description: "An impeccably tailored ivory three-piece suit for the most special occasions.",
    rating: 4.9,
  },
  {
    id: "8",
    name: "Pink Floral Blouse",
    price: 1999,
    image: blousePink,
    category: "Tops",
    colors: ["Pink"],
    sizes: ["XS", "S", "M", "L"],
    occasion: ["Casual", "Brunch", "Date Night"],
    season: ["Summer", "Spring"],
    description: "A charming pink floral blouse with flutter sleeves. Fresh and feminine.",
    rating: 4.4,
  },
  {
    id: "9",
    name: "Charcoal Slim Fit Trousers",
    price: 3499,
    image: trousersGray,
    category: "Bottoms",
    colors: ["Gray", "Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    occasion: ["Office", "Formal", "Business Meeting"],
    season: ["Winter", "Autumn", "Spring"],
    description: "Sleek charcoal trousers with a modern slim fit. A wardrobe essential.",
    rating: 4.6,
  },
  {
    id: "10",
    name: "Teal Embroidered Kurta",
    price: 3999,
    image: kurtaTeal,
    category: "Ethnic",
    colors: ["Teal", "Blue"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    occasion: ["Festival", "Wedding", "Traditional"],
    season: ["Summer", "Spring", "Autumn"],
    description: "A beautifully embroidered teal kurta with intricate traditional patterns.",
    rating: 4.7,
  },
  {
    id: "11",
    name: "Beige Comfort Hoodie",
    price: 2299,
    image: hoodieBeige,
    category: "Tops",
    colors: ["Beige", "Cream"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    occasion: ["Casual", "Loungewear"],
    season: ["Winter", "Autumn"],
    description: "An ultra-soft beige hoodie for cozy days. Minimal design, maximum comfort.",
    rating: 4.5,
  },
];

export const occasions = ["Party", "Date Night", "Wedding", "Office", "Formal", "Business Meeting", "Gala", "Red Carpet", "Casual", "Beach", "Brunch", "Vacation", "Festival", "Traditional", "Loungewear"];
export const seasons = ["Summer", "Winter", "Spring", "Autumn"];
export const allColors = ["Red", "Navy", "Black", "Cream", "White", "Green", "Olive", "Maroon", "Pink", "Gray", "Teal", "Blue", "Beige"];
export const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];
export const categories = ["Dresses", "Tops", "Bottoms", "Outerwear", "Ethnic", "Suits"];
