import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus } from "lucide-react";
import type { MenuItem } from "@shared/schema";

interface MenuItemProps {
  item: MenuItem;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  onAddToCart: () => void;
}

export default function MenuItemComponent({ 
  item, 
  quantity, 
  onQuantityChange, 
  onAddToCart 
}: MenuItemProps) {
  return (
    <div className="flex items-center space-x-4 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow" data-testid={`menu-item-${item.id}`}>
      <img 
        src={item.imageUrl || "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=150"} 
        alt={item.name}
        className="w-20 h-20 object-cover rounded-lg"
      />
      
      <div className="flex-1">
        <div className="flex items-start justify-between mb-1">
          <h4 className="font-semibold text-lg text-dark" data-testid={`text-item-name-${item.id}`}>
            {item.name}
          </h4>
          {item.isPopular && (
            <Badge className="bg-primary text-white text-xs px-2 py-1">
              Popular
            </Badge>
          )}
        </div>
        {item.description && (
          <p className="text-medium text-sm mb-2" data-testid={`text-item-description-${item.id}`}>
            {item.description}
          </p>
        )}
        <div className="flex items-center space-x-2">
          <span className="font-bold text-primary text-lg" data-testid={`text-item-price-${item.id}`}>
            ₹{parseFloat(item.price).toFixed(0)}
          </span>
          {item.preparationTime && (
            <span className="text-medium text-sm">
              • {item.preparationTime} min
            </span>
          )}
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <Button
          variant="outline"
          size="sm"
          className="w-8 h-8 p-0 rounded-full"
          onClick={() => onQuantityChange(Math.max(0, quantity - 1))}
          disabled={quantity <= 0}
          data-testid={`button-decrease-${item.id}`}
        >
          <Minus className="w-4 h-4" />
        </Button>
        <span className="font-medium text-dark w-8 text-center" data-testid={`text-quantity-${item.id}`}>
          {quantity}
        </span>
        <Button
          variant="outline"
          size="sm"
          className="w-8 h-8 p-0 rounded-full bg-primary hover:bg-orange-600 text-white border-primary"
          onClick={() => onQuantityChange(quantity + 1)}
          data-testid={`button-increase-${item.id}`}
        >
          <Plus className="w-4 h-4" />
        </Button>
        <Button
          className="bg-primary hover:bg-orange-600 text-white"
          onClick={onAddToCart}
          disabled={quantity <= 0}
          data-testid={`button-add-to-cart-${item.id}`}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
