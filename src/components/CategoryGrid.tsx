
import React from "react";
import { Link } from "react-router-dom";

interface Category {
  name: string;
  slug: string;
  image?: string;
}

const categories: Category[] = [
  { name: "T-Shirts", slug: "t-shirts" },
  { name: "Pants", slug: "pants" },
  { name: "Outerwear", slug: "jackets" },
  { name: "Dresses", slug: "dresses" },
];

const CategoryGrid: React.FC = () => {
  return (
    <section className="py-12 bg-shop-light">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-8">Shop By Category</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${category.slug}`}
              className="relative group overflow-hidden rounded-md"
            >
              <div className="bg-gray-100 aspect-square flex items-center justify-center">
                <div className="text-2xl font-medium text-gray-500">
                  {category.name}
                </div>
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                <span className="text-white font-medium text-lg opacity-0 group-hover:opacity-100 transition-opacity">
                  Shop Now
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
