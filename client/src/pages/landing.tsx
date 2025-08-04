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
      <section className="bg-primary-gradient py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{animationDelay: '3s'}}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-fade-in">
            <div className="mb-6">
              <h1 className="font-poppins font-bold text-5xl md:text-7xl mb-4 leading-tight">
                Craving something{' '}
                <span className="text-yellow-300 animate-pulse">delicious?</span>
              </h1>
              <div className="w-24 h-1 bg-yellow-300 mx-auto rounded-full"></div>
            </div>
            <p className="text-xl md:text-2xl mb-12 opacity-95 max-w-2xl mx-auto leading-relaxed">
              Get your favorite food delivered fresh & fast from Chennai's best restaurants
            </p>

            {/* Search Bar */}
            <div className="max-w-3xl mx-auto relative animate-slide-up">
              <div className="flex bg-white/95 backdrop-blur-sm rounded-2xl shadow-large overflow-hidden border border-white/20">
                <div className="flex-1 flex items-center px-6">
                  <Search className="text-medium mr-4 w-6 h-6" />
                  <Input 
                    type="text" 
                    placeholder="Search for restaurants, cuisines, or dishes..." 
                    className="w-full py-6 text-dark placeholder-medium border-0 focus:ring-0 text-lg bg-transparent"
                    data-testid="input-search"
                  />
                </div>
                <Button 
                  className="bg-primary hover:bg-orange-600 text-white px-10 py-6 font-semibold rounded-none text-lg button-shine transition-all duration-300"
                  data-testid="button-search"
                >
                  Search
                </Button>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap justify-center items-center gap-4 mt-12 animate-slide-up" style={{animationDelay: '0.2s'}}>
              <Button 
                variant="secondary" 
                className="glass-effect hover:bg-white/30 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                data-testid="button-filter-pizza"
              >
                <Pizza className="w-5 h-5 mr-2" />
                South Indian
              </Button>
              <Button 
                variant="secondary" 
                className="glass-effect hover:bg-white/30 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                data-testid="button-filter-burgers"
              >
                <span className="mr-2 text-lg">🍛</span>
                Biryani
              </Button>
              <Button 
                variant="secondary" 
                className="glass-effect hover:bg-white/30 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                data-testid="button-filter-desserts"
              >
                <Coffee className="w-5 h-5 mr-2" />
                Beverages
              </Button>
              <Button 
                variant="secondary" 
                className="glass-effect hover:bg-white/30 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105"
                data-testid="button-filter-chinese"
              >
                <span className="mr-2 text-lg">🥢</span>
                Chinese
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRestaurants.map((restaurant, index) => (
              <Card 
                key={restaurant.id} 
                className="bg-white rounded-2xl shadow-soft hover-lift overflow-hidden border-0 animate-fade-in"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <div className="relative overflow-hidden group">
                  <img 
                    src={restaurant.imageUrl} 
                    alt={restaurant.name}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <div className="flex items-center bg-success text-white px-3 py-1.5 rounded-full text-sm font-semibold shadow-medium">
                      <Star className="w-4 h-4 mr-1 fill-current" />
                      {restaurant.rating}
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="mb-3">
                    <h3 className="font-poppins font-bold text-xl text-dark mb-1">
                      {restaurant.name}
                    </h3>
                    <p className="text-medium font-medium">{restaurant.cuisine}</p>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm mb-4">
                    <span className="flex items-center text-medium font-medium">
                      <Clock className="w-4 h-4 mr-2 text-primary" />
                      {restaurant.deliveryTime}
                    </span>
                    <span className="flex items-center text-medium font-medium">
                      <span className="mr-2 text-primary">₹</span>
                      {restaurant.deliveryFee} delivery
                    </span>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <span className="inline-block bg-gradient-to-r from-orange-100 to-yellow-100 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                      {restaurant.offer}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              onClick={handleLogin}
              className="bg-primary hover:bg-orange-600 text-white px-10 py-4 rounded-2xl font-bold text-lg button-shine shadow-large hover:shadow-xl transition-all duration-300 hover:scale-105"
              data-testid="button-get-started"
            >
              🚀 Get Started - Sign In
            </Button>
            <p className="text-medium mt-4 text-sm">
              Join thousands of food lovers in Chennai
            </p>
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
