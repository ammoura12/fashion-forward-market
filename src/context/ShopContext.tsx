
import React, { createContext, useState, useContext, ReactNode } from "react";

// Define product types
export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  sizes?: string[];
  colors?: string[];
}

// Define cart item type
interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
  color?: string;
}

// Define shop context type
interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, size?: string, color?: string) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

// Create context
const ShopContext = createContext<ShopContextType | undefined>(undefined);

// Sample products data
const sampleProducts: Product[] = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    price: 29.99,
    image: "/placeholder.svg",
    category: "t-shirts",
    description: "A timeless white t-shirt made from premium cotton for everyday comfort and style.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black", "Gray"]
  },
  {
    id: 2,
    name: "Slim Fit Jeans",
    price: 59.99,
    image: "/placeholder.svg",
    category: "pants",
    description: "Modern slim fit jeans with a touch of stretch for comfort and movement.",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Blue", "Black", "Gray"]
  },
  {
    id: 3,
    name: "Oversized Hoodie",
    price: 49.99,
    image: "/placeholder.svg",
    category: "hoodies",
    description: "Cozy oversized hoodie perfect for lounging or casual outings.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Gray", "Navy"]
  },
  {
    id: 4,
    name: "Leather Jacket",
    price: 129.99,
    image: "/placeholder.svg",
    category: "jackets",
    description: "Premium faux leather jacket with a modern cut and detailed stitching.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Brown"]
  },
  {
    id: 5,
    name: "Summer Dress",
    price: 45.99,
    image: "/placeholder.svg",
    category: "dresses",
    description: "Light and airy summer dress with a flattering silhouette.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Blue", "Red", "White"]
  },
  {
    id: 6,
    name: "Casual Sneakers",
    price: 79.99,
    image: "/placeholder.svg",
    category: "shoes",
    description: "Versatile sneakers that combine style and comfort for everyday wear.",
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: ["White", "Black", "Gray"]
  },
  {
    id: 7,
    name: "Wool Coat",
    price: 149.99,
    image: "/placeholder.svg",
    category: "coats",
    description: "Elegant wool blend coat to keep you warm and stylish during colder months.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Camel", "Black", "Navy"]
  },
  {
    id: 8,
    name: "Graphic Print T-Shirt",
    price: 34.99,
    image: "/placeholder.svg",
    category: "t-shirts",
    description: "Contemporary graphic t-shirt with unique art print on premium cotton.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"]
  },
];

// Provider component
export const ShopProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [products] = useState<Product[]>(sampleProducts);
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, quantity: number, size?: string, color?: string) => {
    setCart(prevCart => {
      // Check if product already exists in cart
      const existingItem = prevCart.find(item => 
        item.product.id === product.id && 
        item.size === size && 
        item.color === color
      );

      if (existingItem) {
        // Update quantity if item exists
        return prevCart.map(item => 
          item.product.id === product.id && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item to cart
        return [...prevCart, { product, quantity, size, color }];
      }
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, quantity: number) => {
    setCart(prevCart => 
      prevCart.map(item => 
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getCartItemCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    products,
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemCount,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

// Custom hook for using shop context
export const useShop = () => {
  const context = useContext(ShopContext);
  if (context === undefined) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
