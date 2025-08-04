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
      <section className="bg-primary-gradient py-12 md:py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-fade-in">
            <div className="mb-6">
              <h1 className="font-poppins font-bold text-4xl md:text-5xl lg:text-6xl mb-4 leading-tight">
                Discover Chennai's{' '}
                <span className="text-yellow-300">finest flavors</span>
              </h1>
              <div className="w-20 h-1 bg-yellow-300 mx-auto rounded-full"></div>
            </div>
            <p className="text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 opacity-95 max-w-2xl mx-auto leading-relaxed">
              Fresh ingredients, authentic recipes, delivered fast to your doorstep
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative animate-slide-up">
              <div className="flex flex-col sm:flex-row bg-white/95 backdrop-blur-sm rounded-2xl shadow-large overflow-hidden border border-white/20">
                <div className="flex-1 flex items-center px-6">
                  <Search className="text-medium mr-4 w-6 h-6" />
                  <Input 
                    type="text" 
                    placeholder="Search restaurants, cuisines, or dishes..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-4 md:py-5 text-dark placeholder-medium border-0 focus:ring-0 text-lg bg-transparent font-medium"
                    data-testid="input-search"
                  />
                </div>
                <Button 
                  type="submit"
                  className="bg-primary hover:bg-orange-600 text-white px-8 md:px-10 py-4 md:py-5 font-semibold rounded-none sm:rounded-r-2xl text-lg button-shine transition-all duration-300"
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
      <section id="restaurants" className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 md:mb-12 space-y-4 sm:space-y-0 animate-fade-in">
            <div>
              <h2 className="font-poppins font-bold text-3xl md:text-4xl text-dark mb-2">
                Restaurants Near You
              </h2>
              <p className="text-medium text-lg">
                {restaurants.length} amazing options in {selectedLocation}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 md:w-52 rounded-xl border-0 shadow-soft bg-white" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-0 shadow-medium">
                  <SelectItem value="recommended">🏆 Recommended</SelectItem>
                  <SelectItem value="delivery-time">⚡ Fastest Delivery</SelectItem>
                  <SelectItem value="rating">⭐ Top Rated</SelectItem>
                  <SelectItem value="price-low">💰 Price: Low to High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-soft p-6 animate-shimmer">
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
            <div className="text-center py-16 animate-fade-in">
              <div className="text-6xl mb-6">😔</div>
              <h3 className="text-2xl font-bold text-dark mb-4">Something went wrong</h3>
              <p className="text-error text-lg mb-8">{error.message}</p>
              <Button 
                onClick={() => window.location.reload()}
                className="bg-primary hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
              >
                Try Again
              </Button>
            </div>
          ) : restaurants.length === 0 ? (
            <div className="text-center py-16 animate-fade-in">
              <div className="text-6xl mb-6">🍽️</div>
              <h3 className="text-2xl font-bold text-dark mb-4">No restaurants found</h3>
              <p className="text-medium text-lg mb-8">Try adjusting your search or location filters</p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory(undefined);
                }}
                className="bg-primary hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold"
                data-testid="button-clear-search"
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {restaurants.map((restaurant, index) => (
                <div 
                  key={restaurant.id} 
                  className="animate-fade-in"
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <RestaurantCard
                    restaurant={restaurant}
                    onClick={() => handleRestaurantClick(restaurant)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <ShoppingCart />
    </div>
  );
}
