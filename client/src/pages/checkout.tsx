import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";
import { useCart } from "@/contexts/cart-context";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import NavigationHeader from "@/components/navigation-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CreditCard, MapPin, Loader2 } from "lucide-react";
import { z } from "zod";

const checkoutSchema = z.object({
  customerName: z.string().min(1, "Full name is required"),
  customerPhone: z.string().min(10, "Valid phone number is required"),
  deliveryAddress: z.string().min(10, "Delivery address is required"),
  paymentMethod: z.enum(["card", "paypal", "cash"]),
  specialInstructions: z.string().optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth() as { user: User | undefined, isAuthenticated: boolean, isLoading: boolean };
  const { state, clearCart, getCartSubtotal, getCartTotal } = useCart();
  const [, setLocation] = useLocation();
  
  const [formData, setFormData] = useState<CheckoutForm>({
    customerName: "",
    customerPhone: "",
    deliveryAddress: "",
    paymentMethod: "card",
    specialInstructions: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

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

  // Redirect if cart is empty
  useEffect(() => {
    if (state.items.length === 0) {
      setLocation("/");
    }
  }, [state.items.length, setLocation]);

  // Pre-fill form with user data
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        customerName: `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email || "",
      }));
    }
  }, [user]);

  const subtotal = getCartSubtotal();
  const deliveryFee = 49; // ₹49 delivery fee in INR
  const tax = subtotal * 0.05; // 5% GST in India
  const total = subtotal + deliveryFee + tax;

  const placeOrderMutation = useMutation({
    mutationFn: async (orderData: any) => {
      return await apiRequest("POST", "/api/orders", orderData);
    },
    onSuccess: () => {
      clearCart();
      toast({
        title: "Order placed successfully!",
        description: "You will receive a confirmation email shortly.",
      });
      setLocation("/orders");
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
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
      toast({
        title: "Order failed",
        description: "There was an error placing your order. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const detectLocation = async () => {
    if (!navigator.geolocation) {
      toast({
        title: "Location not supported",
        description: "Your browser doesn't support location detection.",
        variant: "destructive",
      });
      return;
    }

    setIsDetectingLocation(true);

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        });
      });

      const { latitude, longitude } = position.coords;

      // Use reverse geocoding to get address
      try {
        const response = await fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
        );
        
        if (response.ok) {
          const data = await response.json();
          const address = `${data.locality || ''}, ${data.principalSubdivision || ''}, ${data.countryName || ''}`.replace(/^,\s*|,\s*$/, '');
          
          if (address) {
            handleInputChange("deliveryAddress", address);
            toast({
              title: "Location detected",
              description: "Your current location has been added to the delivery address.",
            });
          } else {
            throw new Error("Could not determine address");
          }
        } else {
          throw new Error("Geocoding service unavailable");
        }
      } catch (geocodingError) {
        // Fallback: use coordinates if geocoding fails
        const coordinateAddress = `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`;
        handleInputChange("deliveryAddress", coordinateAddress);
        toast({
          title: "Location detected",
          description: "Location coordinates added. Please verify and add more details.",
        });
      }
    } catch (error) {
      let errorMessage = "Unable to detect location.";
      
      if (error instanceof GeolocationPositionError) {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = "Location access denied. Please enable location permissions.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
        }
      }

      toast({
        title: "Location detection failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsDetectingLocation(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const validatedData = checkoutSchema.parse(formData);
      setErrors({});

      const orderData = {
        order: {
          restaurantId: state.restaurantId!,
          subtotal: subtotal.toFixed(2),
          deliveryFee: deliveryFee.toFixed(2),
          tax: tax.toFixed(2),
          total: total.toFixed(2),
          deliveryAddress: validatedData.deliveryAddress,
          customerName: validatedData.customerName,
          customerPhone: validatedData.customerPhone,
          paymentMethod: validatedData.paymentMethod,
          specialInstructions: validatedData.specialInstructions,
          status: "pending",
          estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000), // 45 minutes from now
        },
        items: state.items.map(item => ({
          menuItemId: item.menuItem.id,
          quantity: item.quantity,
          price: item.menuItem.price,
          specialInstructions: item.specialInstructions,
        })),
      };

      placeOrderMutation.mutate(orderData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof CheckoutForm, string>> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof CheckoutForm] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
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

  if (state.items.length === 0) {
    return null; // Will redirect to home
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Button 
              onClick={handleGoBack} 
              variant="ghost" 
              className="mr-4"
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="font-poppins font-bold text-3xl text-dark">Checkout</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Delivery Information</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="customerName">Full Name *</Label>
                      <Input
                        id="customerName"
                        value={formData.customerName}
                        onChange={(e) => handleInputChange("customerName", e.target.value)}
                        className={errors.customerName ? "border-error" : ""}
                        data-testid="input-name"
                      />
                      {errors.customerName && (
                        <p className="text-error text-sm mt-1">{errors.customerName}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="customerPhone">Phone Number *</Label>
                      <Input
                        id="customerPhone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={formData.customerPhone}
                        onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                        className={errors.customerPhone ? "border-error" : ""}
                        data-testid="input-phone"
                      />
                      {errors.customerPhone && (
                        <p className="text-error text-sm mt-1">{errors.customerPhone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="deliveryAddress">Delivery Address *</Label>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={detectLocation}
                        disabled={isDetectingLocation}
                        className="text-primary hover:text-primary-dark"
                        data-testid="button-detect-location"
                      >
                        {isDetectingLocation ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Detecting...
                          </>
                        ) : (
                          <>
                            <MapPin className="w-4 h-4 mr-2" />
                            Detect Location
                          </>
                        )}
                      </Button>
                    </div>
                    <Textarea
                      id="deliveryAddress"
                      placeholder="123 Main St, Apt 4B, San Francisco, CA 94102"
                      value={formData.deliveryAddress}
                      onChange={(e) => handleInputChange("deliveryAddress", e.target.value)}
                      className={`mt-2 ${errors.deliveryAddress ? "border-error" : ""}`}
                      data-testid="input-address"
                    />
                    {errors.deliveryAddress && (
                      <p className="text-error text-sm mt-1">{errors.deliveryAddress}</p>
                    )}
                    <p className="text-sm text-gray-600 mt-1">
                      Click "Detect Location" to automatically fill with your current location
                    </p>
                  </div>

                  <div>
                    <Label>Payment Method *</Label>
                    <RadioGroup
                      value={formData.paymentMethod}
                      onValueChange={(value) => handleInputChange("paymentMethod", value)}
                      className="mt-2"
                    >
                      <div className="flex items-center space-x-2 p-4 border border-gray-200 rounded-lg">
                        <RadioGroupItem value="card" id="card" data-testid="radio-card" />
                        <Label htmlFor="card" className="flex items-center cursor-pointer">
                          <CreditCard className="w-4 h-4 mr-2 text-primary" />
                          Credit/Debit Card
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 border border-gray-200 rounded-lg">
                        <RadioGroupItem value="paypal" id="paypal" data-testid="radio-paypal" />
                        <Label htmlFor="paypal" className="flex items-center cursor-pointer">
                          <span className="w-4 h-4 mr-2 text-blue-600">💳</span>
                          PayPal
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2 p-4 border border-gray-200 rounded-lg">
                        <RadioGroupItem value="cash" id="cash" data-testid="radio-cash" />
                        <Label htmlFor="cash" className="flex items-center cursor-pointer">
                          <span className="w-4 h-4 mr-2 text-success">💵</span>
                          Cash on Delivery
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label htmlFor="specialInstructions">Special Instructions (Optional)</Label>
                    <Textarea
                      id="specialInstructions"
                      placeholder="Any special delivery instructions..."
                      value={formData.specialInstructions}
                      onChange={(e) => handleInputChange("specialInstructions", e.target.value)}
                      data-testid="input-instructions"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg"
                    disabled={placeOrderMutation.isPending}
                    data-testid="button-place-order"
                  >
                    {placeOrderMutation.isPending 
                      ? "Placing Order..." 
                      : `Place Order - ₹${total.toFixed(0)}`
                    }
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Restaurant Name */}
                  {state.restaurantName && (
                    <div>
                      <h4 className="font-semibold text-dark" data-testid="text-order-restaurant">
                        {state.restaurantName}
                      </h4>
                      <Separator className="mt-2" />
                    </div>
                  )}

                  {/* Order Items */}
                  <div className="space-y-2">
                    {state.items.map((item) => (
                      <div key={item.menuItem.id} className="flex justify-between text-sm">
                        <span data-testid={`text-order-item-${item.menuItem.id}`}>
                          {item.quantity}x {item.menuItem.name}
                        </span>
                        <span data-testid={`text-order-item-price-${item.menuItem.id}`}>
                          ₹{(parseFloat(item.menuItem.price) * item.quantity).toFixed(0)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  {/* Totals */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-medium">
                      <span>Subtotal</span>
                      <span data-testid="text-checkout-subtotal">₹{subtotal.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-medium">
                      <span>Delivery Fee</span>
                      <span data-testid="text-checkout-delivery">₹{deliveryFee.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-medium">
                      <span>Tax</span>
                      <span data-testid="text-checkout-tax">₹{tax.toFixed(0)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-lg text-dark">
                      <span>Total</span>
                      <span data-testid="text-checkout-total">₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
