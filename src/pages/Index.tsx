
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import CategoryGrid from "@/components/CategoryGrid";

const Index = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <div className="py-8 text-center bg-white">
          <h2 className="text-3xl font-bold">Free Shipping on All Orders</h2>
          <p className="mt-2 text-gray-600">For a limited time only</p>
        </div>
        <FeaturedProducts 
          title="New Arrivals" 
          subtitle="Check out our latest styles" 
        />
        <div className="bg-shop-light py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Newsletter</h2>
            <p className="text-gray-600 mb-8">Get exclusive offers and stay updated on new arrivals</p>
            <div className="flex flex-col md:flex-row max-w-md mx-auto space-y-4 md:space-y-0 md:space-x-4">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex h-10 w-full rounded-md border border-input px-3 py-2" 
              />
              <button className="h-10 px-4 py-2 bg-shop-DEFAULT text-white rounded-md hover:bg-shop-DEFAULT/90">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
