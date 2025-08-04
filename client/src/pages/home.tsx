import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import NavigationHeader from "@/components/navigation-header";
import CategoryFilter from "@/components/category-filter";
import RestaurantCard from "@/components/restaurant-card";
import ShoppingCart from "@/components/shopping-cart";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Search } from "lucide-react";
import type { Restaurant } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();
  const [selectedLocation, setSelectedLocation] = useState("chennai");
  const [sortBy, setSortBy] = useState("recommended");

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
    data: restaurants = [], 
    isLoading, 
    error 
  } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants", { search: searchQuery, category: selectedCategory, location: selectedLocation }],
    enabled: isAuthenticated,
  });

  const handleRestaurantClick = (restaurant: Restaurant) => {
    setLocation(`/restaurant/${restaurant.id}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search is handled by the query key dependency
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <NavigationHeader 
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
      />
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
    return null; // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader 
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
      />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary py-8 md:py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-6xl mb-4 md:mb-6">
              Craving something delicious?
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl mb-6 md:mb-8 opacity-90">
              Get your favorite food delivered in minutes
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto relative">
              <div className="flex flex-col sm:flex-row bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="flex-1 flex items-center px-4">
                  <Search className="text-medium mr-3 w-5 h-5" />
                  <Input 
                    type="text" 
                    placeholder="Search for restaurants..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-3 md:py-4 text-dark placeholder-medium border-0 focus:ring-0"
                    data-testid="input-search"
                  />
                </div>
                <Button 
                  type="submit"
                  className="bg-primary hover:bg-orange-600 text-white px-6 md:px-8 py-3 md:py-4 font-semibold rounded-none sm:rounded-r-xl"
                  data-testid="button-search"
                >
                  Search
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <CategoryFilter 
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />

      {/* Restaurant Listing */}
      <section id="restaurants" className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 md:mb-8 space-y-4 sm:space-y-0">
            <h2 className="font-poppins font-bold text-2xl md:text-3xl text-dark">Restaurants Near You</h2>
            <div className="flex items-center space-x-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-44 md:w-48" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Sort by: Recommended</SelectItem>
                  <SelectItem value="delivery-time">Delivery Time</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-md p-4">
                  <Skeleton className="w-full h-40 sm:h-44 md:h-48 rounded-lg mb-4" />
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <div className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-error text-lg mb-4">Failed to load restaurants</p>
              <p className="text-medium">{error.message}</p>
            </div>
          ) : restaurants.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-medium text-lg mb-4">No restaurants found</p>
              {searchQuery && (
                <Button 
                  variant="outline" 
                  onClick={() => setSearchQuery("")}
                  data-testid="button-clear-search"
                >
                  Clear Search
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {restaurants.map((restaurant) => (
                <RestaurantCard 
                  key={restaurant.id}
                  restaurant={restaurant}
                  onClick={() => handleRestaurantClick(restaurant)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ShoppingCart />
    </div>
  );
}
