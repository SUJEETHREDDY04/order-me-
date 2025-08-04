import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, IndianRupee, Star } from "lucide-react";
import type { Restaurant } from "@shared/schema";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <Card 
      className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer group"
      onClick={onClick}
      data-testid={`card-restaurant-${restaurant.id}`}
    >
      <img 
        src={restaurant.imageUrl || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"} 
        alt={restaurant.name}
        className="w-full h-40 sm:h-44 md:h-48 object-cover rounded-t-xl group-hover:scale-105 transition-transform"
      />
      
      <CardContent className="p-4 md:p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-poppins font-semibold text-lg md:text-xl text-dark" data-testid={`text-restaurant-name-${restaurant.id}`}>
            {restaurant.name}
          </h3>
          <Badge className="bg-success text-white px-2 py-1 rounded-lg text-sm font-medium" data-testid={`text-restaurant-rating-${restaurant.id}`}>
            <Star className="w-3 h-3 mr-1" />
            {parseFloat(restaurant.rating || "0").toFixed(1)}
          </Badge>
        </div>
        
        <p className="text-sm md:text-base text-medium mb-3 md:mb-4" data-testid={`text-restaurant-cuisine-${restaurant.id}`}>
          {restaurant.cuisine}
        </p>
        
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-xs md:text-sm space-y-2 sm:space-y-0">
          <span className="flex items-center text-medium">
            <Clock className="w-4 h-4 mr-1" />
            <span data-testid={`text-delivery-time-${restaurant.id}`}>
              {restaurant.deliveryTime}
            </span>
          </span>
          <span className="flex items-center text-medium">
            <IndianRupee className="w-4 h-4 mr-1" />
            <span data-testid={`text-delivery-fee-${restaurant.id}`}>
              ₹{parseFloat(restaurant.deliveryFee).toFixed(0)} delivery
            </span>
          </span>
        </div>
        
        {restaurant.description && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Badge variant="secondary" className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
              {restaurant.description}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
