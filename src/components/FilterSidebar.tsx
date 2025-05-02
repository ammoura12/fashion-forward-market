
import React from "react";
import { CheckIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface FilterProps {
  categories: string[];
  selectedCategory: string | null;
  onCategoryChange: (category: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  onFilterReset: () => void;
}

const FilterSidebar: React.FC<FilterProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  onFilterReset,
}) => {
  return (
    <div className="w-full md:w-64 space-y-6">
      <div>
        <h3 className="font-medium mb-4">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={selectedCategory === category}
                onCheckedChange={() => onCategoryChange(category)}
              />
              <Label
                htmlFor={`category-${category}`}
                className="text-sm capitalize cursor-pointer"
              >
                {category.replace('-', ' ')}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="font-medium mb-4">Price</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">${priceRange[0]}</span>
            <span className="text-sm">${priceRange[1]}</span>
          </div>
          {/* Simple price range UI - In a real app, would use a range slider component */}
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onPriceRangeChange([0, 50])}
              className={priceRange[1] === 50 ? "bg-secondary" : ""}
            >
              Under $50
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onPriceRangeChange([50, 100])}
              className={priceRange[0] === 50 && priceRange[1] === 100 ? "bg-secondary" : ""}
            >
              $50 - $100
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onPriceRangeChange([100, 200])}
              className={priceRange[0] === 100 && priceRange[1] === 200 ? "bg-secondary" : ""}
            >
              $100 - $200
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onPriceRangeChange([200, 1000])}
              className={priceRange[0] === 200 ? "bg-secondary" : ""}
            >
              $200+
            </Button>
          </div>
        </div>
      </div>

      <Separator />

      <Button variant="outline" size="sm" onClick={onFilterReset} className="w-full">
        Reset Filters
      </Button>
    </div>
  );
};

export default FilterSidebar;
