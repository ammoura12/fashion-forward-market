
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useShop } from "@/context/ShopContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { products, addToCart } = useShop();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Find the product
  const product = products.find(p => p.id === Number(id));
  
  // State for quantity and selected options
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  
  if (!product) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 container px-4 py-12 md:px-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Product Not Found</h1>
            <Button className="mt-6" onClick={() => navigate("/products")}>
              Back to Products
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  // Handle adding product to cart
  const handleAddToCart = () => {
    // Check if size is selected when available
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      toast({ 
        title: "Please select a size",
        variant: "destructive" 
      });
      return;
    }
    
    // Check if color is selected when available
    if (product.colors && product.colors.length > 0 && !selectedColor) {
      toast({ 
        title: "Please select a color",
        variant: "destructive" 
      });
      return;
    }
    
    addToCart(product, quantity, selectedSize, selectedColor);
    toast({ 
      title: "Product added to cart",
      description: `${quantity} × ${product.name}`
    });
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Product Image */}
            <div className="bg-gray-100 rounded-md aspect-square overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="object-cover w-full h-full" 
              />
            </div>
            
            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold">{product.name}</h1>
                <p className="text-2xl font-semibold mt-2">${product.price.toFixed(2)}</p>
              </div>
              
              {/* Product Description */}
              <p className="text-gray-600">{product.description}</p>
              
              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-medium">Size</h3>
                  <RadioGroup 
                    value={selectedSize} 
                    onValueChange={setSelectedSize}
                    className="flex flex-wrap gap-2"
                  >
                    {product.sizes.map(size => (
                      <div key={size} className="flex items-center">
                        <RadioGroupItem 
                          value={size} 
                          id={`size-${size}`} 
                          className="sr-only"
                        />
                        <Label 
                          htmlFor={`size-${size}`} 
                          className={`px-4 py-2 rounded-md border cursor-pointer ${
                            selectedSize === size 
                              ? 'bg-shop-DEFAULT text-white' 
                              : 'border-gray-300 hover:border-shop-DEFAULT'
                          }`}
                        >
                          {size}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              )}
              
              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-medium">Color</h3>
                  <RadioGroup 
                    value={selectedColor} 
                    onValueChange={setSelectedColor}
                    className="flex flex-wrap gap-2"
                  >
                    {product.colors.map(color => (
                      <div key={color} className="flex items-center">
                        <RadioGroupItem 
                          value={color} 
                          id={`color-${color}`} 
                          className="sr-only"
                        />
                        <Label 
                          htmlFor={`color-${color}`} 
                          className={`px-4 py-2 rounded-md border cursor-pointer ${
                            selectedColor === color 
                              ? 'bg-gray-200 border-shop-DEFAULT' 
                              : 'border-gray-300 hover:border-shop-DEFAULT'
                          }`}
                        >
                          {color}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              )}
              
              {/* Quantity */}
              <div className="space-y-3">
                <h3 className="font-medium">Quantity</h3>
                <div className="flex items-center border border-gray-300 rounded-md w-32">
                  <button 
                    className="w-10 h-10 text-xl flex items-center justify-center"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    −
                  </button>
                  <span className="flex-1 text-center">{quantity}</span>
                  <button 
                    className="w-10 h-10 text-xl flex items-center justify-center"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              
              {/* Add to Cart Button */}
              <Button 
                size="lg" 
                className="w-full bg-shop-DEFAULT hover:bg-shop-DEFAULT/90"
                onClick={handleAddToCart}
              >
                Add to Cart
              </Button>
              
              {/* Additional Info */}
              <div className="pt-4 space-y-2 text-sm text-gray-500 border-t">
                <p>Free shipping on orders over $50</p>
                <p>30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
