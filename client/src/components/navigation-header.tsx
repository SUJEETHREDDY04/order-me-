import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";
import { useCart } from "@/contexts/cart-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, MapPin, Menu, Utensils } from "lucide-react";
import LocationSelector from "./location-selector";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

interface NavigationHeaderProps {
  selectedLocation?: string;
  onLocationChange?: (location: string) => void;
}

export default function NavigationHeader({ selectedLocation = "chennai", onLocationChange }: NavigationHeaderProps) {
  const { user, isAuthenticated } = useAuth() as { user: User | undefined, isAuthenticated: boolean };
  const { openCart, getCartItemCount } = useCart();
  const [location] = useLocation();
  const cartItemCount = getCartItemCount();

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Restaurants", href: "/#restaurants" },
    { name: "Orders", href: "/orders" },
    { name: "Help", href: "/#help" },
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-soft border-b border-gray-100/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-18">
          {/* Logo */}
          <Link href="/">
            <div className="flex-shrink-0 flex items-center cursor-pointer group" data-testid="logo-link">
              <Utensils className="text-primary text-2xl mr-2 group-hover:text-orange-600 transition-colors" />
              <span className="font-poppins font-bold text-xl md:text-2xl gradient-text">Order Me</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <a className={`font-semibold text-base transition-all duration-300 hover:scale-105 ${
                  location === item.href
                    ? "text-primary border-b-2 border-primary pb-1"
                    : "text-medium hover:text-primary"
                }`} data-testid={`nav-${item.name.toLowerCase()}`}>
                  {item.name}
                </a>
              </Link>
            ))}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Location - Hidden on mobile, show on larger screens */}
            <div className="hidden lg:flex">
              <LocationSelector 
                selectedLocation={selectedLocation} 
                onLocationChange={onLocationChange || (() => {})} 
              />
            </div>

            {/* Cart */}
            <Button
              variant="ghost"
              size="sm"
              className="relative p-2 text-medium hover:text-primary transition-all duration-300 hover:scale-105 hover:bg-primary/10 rounded-xl"
              onClick={openCart}
              data-testid="button-cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center p-0" data-testid="text-cart-count">
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            {/* User Profile */}
            {isAuthenticated && user ? (
              <div className="flex items-center space-x-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} />
                  <AvatarFallback>
                    {user.firstName?.charAt(0) || user.email?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden md:block text-sm font-medium text-dark" data-testid="text-username">
                  {user.firstName || user.email}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = "/api/logout"}
                  data-testid="button-logout"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-login"
              >
                Login
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden p-2 text-medium" data-testid="button-mobile-menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-6">
                  {navigation.map((item) => (
                    <Link key={item.name} href={item.href}>
                      <a className="block py-2 text-lg font-medium text-dark hover:text-primary transition-colors" data-testid={`mobile-nav-${item.name.toLowerCase()}`}>
                        {item.name}
                      </a>
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-gray-200">
                    <div className="mb-4">
                      <LocationSelector 
                        selectedLocation={selectedLocation} 
                        onLocationChange={onLocationChange || (() => {})} 
                      />
                    </div>
                    {user && (
                      <div className="flex items-center space-x-3 mb-4">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} />
                          <AvatarFallback>
                            {user.firstName?.charAt(0) || user.email?.charAt(0) || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-dark">
                          {user.firstName || user.email}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
