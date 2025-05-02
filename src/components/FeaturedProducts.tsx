
import React from "react";
import { useShop, Product } from "@/context/ShopContext";
import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface FeaturedProductsProps {
  title?: string;
  subtitle?: string;
  products?: Product[];
  limit?: number;
  category?: string;
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  title = "Featured Products",
  subtitle,
  products,
  limit = 4,
  category,
}) => {
  const { products: allProducts } = useShop();
  
  // Use provided products or get from context
  const displayProducts = products || allProducts;
  
  // Filter by category if provided
  const filteredProducts = category
    ? displayProducts.filter(p => p.category === category)
    : displayProducts;
  
  // Limit the number of products shown
  const limitedProducts = filteredProducts.slice(0, limit);

  return (
    <section className="py-12">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-between gap-4 mb-10 md:flex-row">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
            {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
          </div>
          <Link to="/products">
            <Button variant="outline">View All</Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {limitedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
