import { Button } from "@/components/ui/button";
import { Leaf, Pizza, Sandwich, Coffee, Fish, IceCream } from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface CategoryFilterProps {
  categories?: Category[];
  selectedCategory?: string;
  onCategorySelect: (categoryId: string | undefined) => void;
}

const defaultCategories = [
  { id: "South Indian", name: "South Indian", icon: "leaf", color: "from-green-400 to-green-600" },
  { id: "Biryani", name: "Biryani", icon: "pizza", color: "from-red-400 to-red-600" },
  { id: "Chinese", name: "Chinese", icon: "hamburger", color: "from-yellow-400 to-orange-500" },
  { id: "North Indian", name: "North Indian", icon: "ice-cream", color: "from-purple-400 to-pink-500" },
  { id: "Continental", name: "Continental", icon: "coffee", color: "from-amber-400 to-orange-600" },
  { id: "Seafood", name: "Seafood", icon: "fish", color: "from-blue-400 to-indigo-600" },
];

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "leaf": return <Leaf className="text-2xl text-white" />;
    case "pizza": return <Pizza className="text-2xl text-white" />;
    case "hamburger": return <Sandwich className="text-2xl text-white" />;
    case "ice-cream": return <IceCream className="text-2xl text-white" />;
    case "coffee": return <Coffee className="text-2xl text-white" />;
    case "fish": return <Fish className="text-2xl text-white" />;
    default: return <Leaf className="text-2xl text-white" />;
  }
};

export default function CategoryFilter({ 
  categories = defaultCategories, 
  selectedCategory, 
  onCategorySelect 
}: CategoryFilterProps) {
  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-poppins font-bold text-2xl md:text-3xl text-center mb-6 md:mb-8 text-dark">
          Popular Categories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="text-center group cursor-pointer"
              onClick={() => onCategorySelect(
                selectedCategory === category.id ? undefined : category.id
              )}
              data-testid={`category-${category.id}`}
            >
              <div className={`w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 mx-auto mb-2 md:mb-3 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform ${
                selectedCategory === category.id ? "ring-4 ring-primary ring-offset-2" : ""
              }`}>
                {getIcon(category.icon)}
              </div>
              <p className={`text-sm md:text-base font-medium transition-colors ${
                selectedCategory === category.id 
                  ? "text-primary" 
                  : "text-dark group-hover:text-primary"
              }`}>
                {category.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
