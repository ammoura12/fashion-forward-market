
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useShop } from "@/context/ShopContext";

const Header: React.FC = () => {
  const { getCartItemCount } = useShop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b">
      <div className="container flex items-center justify-between h-16 px-4 mx-auto md:px-6">
        {/* Mobile menu button */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>

        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" className="text-xl font-bold tracking-tight text-shop-DEFAULT">
            FASHION FORWARD
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="text-sm font-medium transition-colors hover:text-shop-accent">
            Home
          </Link>
          <Link to="/products" className="text-sm font-medium transition-colors hover:text-shop-accent">
            Shop All
          </Link>
          <Link to="/products?category=t-shirts" className="text-sm font-medium transition-colors hover:text-shop-accent">
            T-Shirts
          </Link>
          <Link to="/products?category=pants" className="text-sm font-medium transition-colors hover:text-shop-accent">
            Pants
          </Link>
          <Link to="/products?category=jackets" className="text-sm font-medium transition-colors hover:text-shop-accent">
            Outerwear
          </Link>
          <Link to="/products?category=accessories" className="text-sm font-medium transition-colors hover:text-shop-accent">
            Accessories
          </Link>
        </nav>

        {/* Right section: search and cart */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon">
            <Search className="w-5 h-5" />
            <span className="sr-only">Search</span>
          </Button>

          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingBag className="w-5 h-5" />
              <span className="sr-only">Cart</span>
            </Button>
            {getCartItemCount() > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 text-xs text-white bg-shop-accent rounded-full">
                {getCartItemCount()}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-white">
          <div className="flex flex-col h-full p-4">
            <div className="flex justify-between items-center mb-6">
              <Link to="/" className="text-xl font-bold" onClick={() => setIsMenuOpen(false)}>
                FASHION FORWARD
              </Link>
              <Button variant="ghost" size="icon" onClick={toggleMenu}>
                <X size={24} />
              </Button>
            </div>
            <nav className="flex flex-col space-y-4">
              <Link to="/" className="text-lg px-2 py-3 hover:bg-gray-100 rounded-md" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/products" className="text-lg px-2 py-3 hover:bg-gray-100 rounded-md" onClick={() => setIsMenuOpen(false)}>
                Shop All
              </Link>
              <Link to="/products?category=t-shirts" className="text-lg px-2 py-3 hover:bg-gray-100 rounded-md" onClick={() => setIsMenuOpen(false)}>
                T-Shirts
              </Link>
              <Link to="/products?category=pants" className="text-lg px-2 py-3 hover:bg-gray-100 rounded-md" onClick={() => setIsMenuOpen(false)}>
                Pants
              </Link>
              <Link to="/products?category=jackets" className="text-lg px-2 py-3 hover:bg-gray-100 rounded-md" onClick={() => setIsMenuOpen(false)}>
                Outerwear
              </Link>
              <Link to="/products?category=accessories" className="text-lg px-2 py-3 hover:bg-gray-100 rounded-md" onClick={() => setIsMenuOpen(false)}>
                Accessories
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
