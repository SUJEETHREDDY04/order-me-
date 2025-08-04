import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/cart-context";
import { Minus, Plus, X } from "lucide-react";
import { useLocation } from "wouter";

export default function ShoppingCart() {
  const { 
    state, 
    closeCart, 
    updateQuantity, 
    removeItem, 
    getCartSubtotal, 
    getCartTotal 
  } = useCart();
  const [, setLocation] = useLocation();

  const subtotal = getCartSubtotal();
  const deliveryFee = 49; // ₹49 delivery fee in INR
  const tax = subtotal * 0.05; // 5% GST in India
  const total = subtotal + deliveryFee + tax;

  const handleCheckout = () => {
    closeCart();
    setLocation("/checkout");
  };

  return (
    <Sheet open={state.isOpen} onOpenChange={closeCart}>
      <SheetContent className="w-96 sm:max-w-none" data-testid="cart-sidebar">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle className="font-poppins font-bold text-xl text-dark">
              Your Order
            </SheetTitle>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={closeCart}
              data-testid="button-close-cart"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </SheetHeader>

        <div className="flex flex-col h-full mt-6">
          {state.items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <p className="text-medium text-lg mb-4">Your cart is empty</p>
                <p className="text-medium text-sm">Add some delicious items to get started!</p>
              </div>
            </div>
          ) : (
            <>
              {/* Restaurant Name */}
              {state.restaurantName && (
                <div className="mb-4">
                  <h3 className="font-semibold text-dark" data-testid="text-restaurant-name">
                    {state.restaurantName}
                  </h3>
                </div>
              )}

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto space-y-4">
                {state.items.map((item) => (
                  <div key={item.menuItem.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg" data-testid={`cart-item-${item.menuItem.id}`}>
                    <img 
                      src={item.menuItem.imageUrl || "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=80"} 
                      alt={item.menuItem.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-dark" data-testid={`text-cart-item-name-${item.menuItem.id}`}>
                        {item.menuItem.name}
                      </h4>
                      <p className="font-bold text-primary" data-testid={`text-cart-item-price-${item.menuItem.id}`}>
                        ₹{parseFloat(item.menuItem.price).toFixed(0)}
                      </p>
                      {item.specialInstructions && (
                        <p className="text-medium text-sm mt-1">
                          Note: {item.specialInstructions}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-6 h-6 p-0 rounded-full"
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                        data-testid={`button-decrease-cart-${item.menuItem.id}`}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="font-medium text-dark w-6 text-center" data-testid={`text-cart-quantity-${item.menuItem.id}`}>
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-6 h-6 p-0 rounded-full bg-primary hover:bg-orange-600 text-white border-primary"
                        onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                        data-testid={`button-increase-cart-${item.menuItem.id}`}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-error hover:text-error/80"
                        onClick={() => removeItem(item.menuItem.id)}
                        data-testid={`button-remove-cart-${item.menuItem.id}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Summary */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-2">
                  <div className="flex justify-between text-medium">
                    <span>Subtotal</span>
                    <span data-testid="text-subtotal">₹{subtotal.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-medium">
                    <span>Delivery Fee</span>
                    <span data-testid="text-delivery-fee">₹{deliveryFee.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-medium">
                    <span>Tax</span>
                    <span data-testid="text-tax">₹{tax.toFixed(0)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg text-dark">
                    <span>Total</span>
                    <span data-testid="text-total">₹{Math.round(total)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="mt-6">
                <Button 
                  className="w-full bg-primary hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg"
                  onClick={handleCheckout}
                  data-testid="button-checkout"
                >
                  Checkout - ₹{Math.round(total)}
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
