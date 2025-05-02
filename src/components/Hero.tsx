
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero: React.FC = () => {
  return (
    <section className="relative w-full bg-shop-DEFAULT text-white">
      <div className="container flex flex-col items-center px-4 py-20 md:py-32 md:flex-row md:px-6">
        <div className="flex flex-col items-center text-center md:items-start md:text-left md:w-1/2">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Step Into the<br />
            <span className="text-shop-accent">New Season</span>
          </h1>
          <p className="max-w-md mt-4 text-lg text-gray-300">
            Discover our curated collection of modern essentials for your everyday style.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <Button asChild size="lg" className="bg-white text-shop-DEFAULT hover:bg-gray-200">
              <Link to="/products">Shop Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-shop-DEFAULT">
              <Link to="/products?category=new">New Arrivals</Link>
            </Button>
          </div>
        </div>
        <div className="hidden md:block md:w-1/2">
          {/* This would be a nice hero image */}
          <div className="aspect-[4/5] bg-gray-100 rounded-md ml-auto max-w-md">
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              Hero Image
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
