import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, IndianRupee, Star, ArrowRight, MapPin } from "lucide-react";
import type { Restaurant } from "@shared/schema";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <Card 
      className="bg-white rounded-2xl shadow-soft hover-lift cursor-pointer group border-0 overflow-hidden animate-fade-in"
      onClick={onClick}
      data-testid={`card-restaurant-${restaurant.id}`}
    >
      <div className="relative overflow-hidden">
        <img 
          src={restaurant.imageUrl || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400"} 
          alt={restaurant.name}
          className="w-full h-40 sm:h-44 md:h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-4 right-4">
          <Badge className="bg-success text-white px-3 py-1.5 rounded-full text-sm font-semibold shadow-medium" data-testid={`text-restaurant-rating-${restaurant.id}`}>
            <Star className="w-4 h-4 mr-1 fill-current" />
            {parseFloat(restaurant.rating || "0").toFixed(1)}
          </Badge>
        </div>
        <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="flex items-center text-white font-semibold text-sm">
            <span>View Menu</span>
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="mb-3">
          <h3 className="font-poppins font-bold text-lg md:text-xl text-dark group-hover:text-primary transition-colors duration-300" data-testid={`text-restaurant-name-${restaurant.id}`}>
            {restaurant.name}
          </h3>
          <p className="text-sm md:text-base text-medium font-medium mt-1" data-testid={`text-restaurant-cuisine-${restaurant.id}`}>
            {restaurant.cuisine}
          </p>
        </div>
        
        <div className="flex justify-between items-center text-sm mb-4">
          <span className="flex items-center text-medium font-medium">
            <Clock className="w-4 h-4 mr-2 text-primary" />
            <span data-testid={`text-delivery-time-${restaurant.id}`}>
              {restaurant.deliveryTime}
            </span>
          </span>
          <span className="flex items-center text-medium font-medium">
            <span className="mr-2 text-primary font-bold">₹</span>
            <span data-testid={`text-delivery-fee-${restaurant.id}`}>
              {parseFloat(restaurant.deliveryFee).toFixed(0)} delivery
            </span>
          </span>
        </div>
        
        {restaurant.area && (
          <div className="flex items-center mb-4 text-sm text-medium">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            <span className="font-medium">{restaurant.area}</span>
          </div>
        )}
        
        <div className="pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center">
            <div className="text-sm">
              <span className="text-medium">Min Order: </span>
              <span className="text-dark font-semibold">₹{parseFloat(restaurant.minimumOrder || "0").toFixed(0)}</span>
            </div>
            <div className="flex items-center text-primary font-bold text-sm group-hover:text-orange-600 transition-colors">
              <span>Order Now</span>
              <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
