import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/contexts/cart-context";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import NavigationHeader from "@/components/navigation-header";
import MenuItemComponent from "@/components/menu-item";
import ShoppingCart from "@/components/shopping-cart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Star, Clock, IndianRupee } from "lucide-react";
import type { RestaurantWithMenu, MenuItem } from "@shared/schema";

export default function Restaurant() {
  const params = useParams();
  const restaurantId = params.id as string;
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { addItem, setRestaurant } = useCart();
  const [, setLocation] = useLocation();
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Redirect if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, authLoading, toast]);

  const { 
    data: restaurant, 
    isLoading, 
    error 
  } = useQuery<RestaurantWithMenu>({
    queryKey: ["/api/restaurants", restaurantId],
    enabled: isAuthenticated && !!restaurantId,
  });

  useEffect(() => {
    if (restaurant) {
      setRestaurant(restaurant.id, restaurant.name);
    }
  }, [restaurant, setRestaurant]);

  const handleQuantityChange = (itemId: string, quantity: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: quantity
    }));
  };

  const handleAddToCart = (item: MenuItem) => {
    const quantity = quantities[item.id] || 1;
    addItem(item, quantity);
    
    // Reset quantity for this item
    setQuantities(prev => ({
      ...prev,
      [item.id]: 0
    }));

    toast({
      title: "Added to cart",
      description: `${quantity}x ${item.name} added to your cart`,
    });
  };

  const handleGoBack = () => {
    setLocation("/");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-medium">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="w-full h-64 rounded-2xl mb-6" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-4 w-1/3" />
            <div className="flex space-x-4">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-error text-lg mb-4">Failed to load restaurant</p>
            <Button onClick={handleGoBack} variant="outline" data-testid="button-go-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go Back
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Button 
          onClick={handleGoBack} 
          variant="ghost" 
          className="mb-6"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Restaurants
        </Button>

        {/* Restaurant Header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <img 
            src={restaurant.imageUrl || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400"} 
            alt={restaurant.name}
            className="w-full h-64 object-cover"
          />
          
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="font-poppins font-bold text-3xl text-dark mb-2" data-testid="text-restaurant-name">
                  {restaurant.name}
                </h1>
                <p className="text-medium text-lg" data-testid="text-restaurant-cuisine">
                  {restaurant.cuisine}
                </p>
              </div>
              <Badge className="bg-success text-white px-3 py-1 rounded-lg text-lg font-medium" data-testid="text-restaurant-rating">
                <Star className="w-4 h-4 mr-1" />
                {parseFloat(restaurant.rating || "0").toFixed(1)}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-6 text-medium">
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span data-testid="text-delivery-time">{restaurant.deliveryTime}</span>
              </span>
              <span className="flex items-center">
                <IndianRupee className="w-4 h-4 mr-2" />
                <span data-testid="text-delivery-fee">₹{parseFloat(restaurant.deliveryFee).toFixed(0)} delivery</span>
              </span>
              <span className="flex items-center">
                <Star className="w-4 h-4 mr-2 text-warning" />
                <span>150+ reviews</span>
              </span>
            </div>
            
            {restaurant.description && (
              <p className="text-medium mt-4" data-testid="text-restaurant-description">
                {restaurant.description}
              </p>
            )}
          </div>
        </div>

        {/* Menu */}
        {restaurant.menuCategories && restaurant.menuCategories.length > 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <Tabs defaultValue={restaurant.menuCategories[0]?.id} className="w-full">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6">
                {restaurant.menuCategories.map((category) => (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    data-testid={`tab-${category.name.toLowerCase()}`}
                  >
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {restaurant.menuCategories.map((category) => (
                <TabsContent key={category.id} value={category.id} className="space-y-4">
                  <h3 className="font-poppins font-semibold text-xl text-dark mb-4">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="text-medium mb-6">{category.description}</p>
                  )}
                  
                  {category.menuItems.map((item) => (
                    <MenuItemComponent
                      key={item.id}
                      item={item}
                      quantity={quantities[item.id] || 0}
                      onQuantityChange={(quantity) => handleQuantityChange(item.id, quantity)}
                      onAddToCart={() => handleAddToCart(item)}
                    />
                  ))}
                </TabsContent>
              ))}
            </Tabs>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <p className="text-medium text-lg">No menu items available at this time.</p>
          </div>
        )}
      </div>

      <ShoppingCart />
    </div>
  );
}
