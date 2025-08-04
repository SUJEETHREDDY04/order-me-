import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Pizza, Coffee, IceCream, Utensils, Star, Clock, DollarSign } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  const featuredRestaurants = [
    {
      id: "1",
      name: "Mario's Italian Kitchen",
      cuisine: "Italian • Pizza • Pasta",
      rating: "4.8",
      deliveryTime: "25-35 min",
      deliveryFee: "$2.99",
      imageUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      offer: "Free delivery on orders $30+"
    },
    {
      id: "2",
      name: "Burger Bros",
      cuisine: "American • Burgers • Fries",
      rating: "4.6",
      deliveryTime: "15-25 min",
      deliveryFee: "$1.99",
      imageUrl: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      offer: "20% off first order"
    },
    {
      id: "3",
      name: "Sakura Sushi",
      cuisine: "Japanese • Sushi • Ramen",
      rating: "4.9",
      deliveryTime: "30-40 min",
      deliveryFee: "$3.99",
      imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      offer: "Highly rated"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Utensils className="text-primary text-2xl mr-2" />
              <span className="font-poppins font-bold text-xl text-dark">Order Me</span>
            </div>
            <Button onClick={handleLogin} data-testid="button-login">
              Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-secondary py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-poppins font-bold text-4xl md:text-6xl mb-6">
              Craving something delicious?
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Get your favorite food delivered in minutes
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <div className="flex bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="flex-1 flex items-center px-4">
                  <Search className="text-medium mr-3 w-5 h-5" />
                  <Input 
                    type="text" 
                    placeholder="Search for restaurants or dishes..." 
                    className="w-full py-4 text-dark placeholder-medium border-0 focus:ring-0"
                    data-testid="input-search"
                  />
                </div>
                <Button 
                  className="bg-primary hover:bg-orange-600 text-white px-8 py-4 font-semibold rounded-none"
                  data-testid="button-search"
                >
                  Search
                </Button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex justify-center items-center space-x-6 mt-8">
              <Button 
                variant="secondary" 
                className="bg-white/20 hover:bg-white/30 text-white"
                data-testid="button-filter-pizza"
              >
                <Pizza className="w-4 h-4 mr-2" />
                Pizza
              </Button>
              <Button 
                variant="secondary" 
                className="bg-white/20 hover:bg-white/30 text-white"
                data-testid="button-filter-burgers"
              >
                <span className="mr-2">🍔</span>
                Burgers
              </Button>
              <Button 
                variant="secondary" 
                className="bg-white/20 hover:bg-white/30 text-white"
                data-testid="button-filter-desserts"
              >
                <IceCream className="w-4 h-4 mr-2" />
                Desserts
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-poppins font-bold text-3xl text-dark mb-4">
              Popular Restaurants
            </h2>
            <p className="text-medium text-lg">
              Sign in to browse our full selection and place orders
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <img 
                  src={restaurant.imageUrl} 
                  alt={restaurant.name}
                  className="w-full h-48 object-cover rounded-t-xl"
                />
                
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-poppins font-semibold text-xl text-dark">
                      {restaurant.name}
                    </h3>
                    <div className="flex items-center bg-success text-white px-2 py-1 rounded-lg text-sm font-medium">
                      <Star className="w-3 h-3 mr-1" />
                      {restaurant.rating}
                    </div>
                  </div>
                  
                  <p className="text-medium mb-4">{restaurant.cuisine}</p>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center text-medium">
                      <Clock className="w-4 h-4 mr-1" />
                      {restaurant.deliveryTime}
                    </span>
                    <span className="flex items-center text-medium">
                      <DollarSign className="w-4 h-4 mr-1" />
                      {restaurant.deliveryFee} delivery
                    </span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                      {restaurant.offer}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button 
              onClick={handleLogin}
              className="bg-primary hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold"
              data-testid="button-get-started"
            >
              Get Started - Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Utensils className="text-primary text-2xl mr-2" />
                <span className="font-poppins font-bold text-xl">Order Me</span>
              </div>
              <p className="text-gray-400 mb-4">
                Delivering happiness, one meal at a time. Fast, reliable food delivery from your favorite local restaurants.
              </p>
            </div>

            <div>
              <h4 className="font-poppins font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">How it Works</a></li>
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Become a Partner</a></li>
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-poppins font-semibold text-lg mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-primary transition-colors">Terms of Service</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-poppins font-semibold text-lg mb-4">Contact</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="text-primary mr-3">📞</span>
                  <span className="text-gray-400">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary mr-3">✉️</span>
                  <span className="text-gray-400">support@orderme.com</span>
                </div>
                <div className="flex items-center">
                  <span className="text-primary mr-3">📍</span>
                  <span className="text-gray-400">San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">&copy; 2024 Order Me. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
