import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import NavigationHeader from "@/components/navigation-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { 
  Clock, 
  CheckCircle, 
  Truck, 
  Home, 
  Star, 
  RotateCcw,
  Eye,
  Utensils
} from "lucide-react";
import type { OrderWithDetails } from "@shared/schema";

export default function Orders() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();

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
    data: orders = [], 
    isLoading, 
    error 
  } = useQuery<OrderWithDetails[]>({
    queryKey: ["/api/orders"],
    enabled: isAuthenticated,
  });

  const reorderMutation = useMutation({
    mutationFn: async (originalOrder: OrderWithDetails) => {
      const orderData = {
        order: {
          restaurantId: originalOrder.restaurantId,
          subtotal: originalOrder.subtotal,
          deliveryFee: originalOrder.deliveryFee,
          tax: originalOrder.tax,
          total: originalOrder.total,
          deliveryAddress: originalOrder.deliveryAddress,
          customerName: originalOrder.customerName,
          customerPhone: originalOrder.customerPhone,
          paymentMethod: originalOrder.paymentMethod,
          status: "pending",
          estimatedDeliveryTime: new Date(Date.now() + 45 * 60 * 1000),
        },
        items: originalOrder.orderItems.map(item => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          price: item.price,
          specialInstructions: item.specialInstructions,
        })),
      };
      return await apiRequest("POST", "/api/orders", orderData);
    },
    onSuccess: () => {
      toast({
        title: "Order placed successfully!",
        description: "Your reorder has been placed.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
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
        title: "Reorder failed",
        description: "There was an error placing your reorder. Please try again.",
        variant: "destructive",
      });
    },
  });

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
      case "confirmed":
        return <CheckCircle className="w-4 h-4" />;
      case "preparing":
        return <Utensils className="w-4 h-4" />;
      case "on_the_way":
      case "out_for_delivery":
        return <Truck className="w-4 h-4" />;
      case "delivered":
        return <Home className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-warning text-white";
      case "confirmed":
      case "preparing":
        return "bg-warning text-white";
      case "on_the_way":
      case "out_for_delivery":
        return "bg-primary text-white";
      case "delivered":
        return "bg-success text-white";
      case "cancelled":
        return "bg-error text-white";
      default:
        return "bg-medium text-white";
    }
  };

  const getStatusText = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "Pending";
      case "confirmed":
        return "Confirmed";
      case "preparing":
        return "Preparing";
      case "on_the_way":
      case "out_for_delivery":
        return "On the way";
      case "delivered":
        return "Delivered";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleReorder = (order: OrderWithDetails) => {
    reorderMutation.mutate(order);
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

  // Find active order (non-delivered status)
  const activeOrder = orders.find(order => 
    !["delivered", "cancelled"].includes(order.status.toLowerCase())
  );

  const orderHistory = orders.filter(order => 
    ["delivered", "cancelled"].includes(order.status.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationHeader />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-poppins font-bold text-3xl text-center mb-8 text-dark">
          Track Your Orders
        </h1>
        
        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="w-full h-64 rounded-2xl" />
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="w-full h-32 rounded-xl" />
              ))}
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-error text-lg mb-4">Failed to load orders</p>
            <p className="text-medium">{error.message}</p>
          </div>
        ) : (
          <>
            {/* Active Order */}
            {activeOrder && (
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl mb-8">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="font-poppins font-semibold text-xl text-dark mb-1" data-testid={`text-active-order-${activeOrder.id}`}>
                        Order #{activeOrder.id.slice(-8)}
                      </h3>
                      <p className="text-medium">
                        {activeOrder.restaurant.name} • Estimated delivery: 25-30 min
                      </p>
                    </div>
                    <Badge className={`px-4 py-2 rounded-lg font-medium ${getStatusColor(activeOrder.status)}`} data-testid={`status-active-${activeOrder.id}`}>
                      {getStatusIcon(activeOrder.status)}
                      <span className="ml-2">{getStatusText(activeOrder.status)}</span>
                    </Badge>
                  </div>

                  {/* Order Progress */}
                  <div className="relative mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 bg-success text-white rounded-full flex items-center justify-center mb-2">
                          <CheckCircle className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-medium text-success">Confirmed</span>
                      </div>
                      <div className={`flex-1 h-1 mx-4 ${
                        ["preparing", "on_the_way", "out_for_delivery", "delivered"].includes(activeOrder.status.toLowerCase()) 
                          ? "bg-success" 
                          : "bg-gray-200"
                      }`}></div>
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                          ["preparing", "on_the_way", "out_for_delivery", "delivered"].includes(activeOrder.status.toLowerCase())
                            ? "bg-warning text-white"
                            : "bg-gray-200 text-medium"
                        }`}>
                          <Utensils className="w-4 h-4" />
                        </div>
                        <span className={`text-sm font-medium ${
                          ["preparing", "on_the_way", "out_for_delivery", "delivered"].includes(activeOrder.status.toLowerCase())
                            ? "text-warning"
                            : "text-medium"
                        }`}>
                          Preparing
                        </span>
                      </div>
                      <div className={`flex-1 h-1 mx-4 ${
                        ["on_the_way", "out_for_delivery", "delivered"].includes(activeOrder.status.toLowerCase())
                          ? "bg-success"
                          : "bg-gray-200"
                      }`}></div>
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                          ["on_the_way", "out_for_delivery", "delivered"].includes(activeOrder.status.toLowerCase())
                            ? "bg-primary text-white"
                            : "bg-gray-200 text-medium"
                        }`}>
                          <Truck className="w-4 h-4" />
                        </div>
                        <span className={`text-sm font-medium ${
                          ["on_the_way", "out_for_delivery", "delivered"].includes(activeOrder.status.toLowerCase())
                            ? "text-primary"
                            : "text-medium"
                        }`}>
                          On the way
                        </span>
                      </div>
                      <div className={`flex-1 h-1 mx-4 ${
                        activeOrder.status.toLowerCase() === "delivered" ? "bg-success" : "bg-gray-200"
                      }`}></div>
                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 ${
                          activeOrder.status.toLowerCase() === "delivered"
                            ? "bg-success text-white"
                            : "bg-gray-200 text-medium"
                        }`}>
                          <Home className="w-4 h-4" />
                        </div>
                        <span className={`text-sm font-medium ${
                          activeOrder.status.toLowerCase() === "delivered" ? "text-success" : "text-medium"
                        }`}>
                          Delivered
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Order Items Summary */}
                  <div className="mt-6">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={activeOrder.restaurant.imageUrl || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=80"} 
                        alt="Order Items" 
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div>
                        <p className="font-medium text-dark" data-testid={`text-active-items-${activeOrder.id}`}>
                          {activeOrder.orderItems.length} item{activeOrder.orderItems.length !== 1 ? 's' : ''}
                        </p>
                        <p className="text-medium text-sm" data-testid={`text-active-total-${activeOrder.id}`}>
                          Total: ${parseFloat(activeOrder.total).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Order History */}
            <div>
              <h3 className="font-poppins font-semibold text-xl text-dark mb-6">
                {orderHistory.length > 0 ? "Recent Orders" : "Order History"}
              </h3>
              
              {orderHistory.length === 0 && !activeOrder ? (
                <Card className="p-12 text-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Clock className="w-8 h-8 text-medium" />
                    </div>
                    <h3 className="text-lg font-semibold text-dark mb-2">No orders yet</h3>
                    <p className="text-medium mb-6">
                      When you place your first order, it will appear here.
                    </p>
                    <Button 
                      onClick={() => window.location.href = "/"}
                      className="bg-primary hover:bg-orange-600 text-white"
                      data-testid="button-start-ordering"
                    >
                      Start Ordering
                    </Button>
                  </div>
                </Card>
              ) : orderHistory.length === 0 ? (
                <Card className="p-8 text-center">
                  <p className="text-medium">No previous orders found.</p>
                </Card>
              ) : (
                <div className="space-y-4">
                  {orderHistory.map((order) => (
                    <Card key={order.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="font-semibold text-lg text-dark" data-testid={`text-order-id-${order.id}`}>
                              Order #{order.id.slice(-8)}
                            </h4>
                            <p className="text-medium" data-testid={`text-order-restaurant-${order.id}`}>
                              {order.restaurant.name} • {formatDate(order.createdAt || "")}
                            </p>
                          </div>
                          <div className="text-right">
                            <Badge className={`px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(order.status)}`} data-testid={`status-${order.id}`}>
                              {getStatusText(order.status)}
                            </Badge>
                            <p className="text-dark font-semibold mt-1" data-testid={`text-order-total-${order.id}`}>
                              ${parseFloat(order.total).toFixed(2)}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <img 
                              src={order.restaurant.imageUrl || "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=80&h=60"} 
                              alt={order.restaurant.name} 
                              className="w-12 h-12 object-cover rounded-lg"
                            />
                            <div>
                              <p className="font-medium text-dark" data-testid={`text-order-items-${order.id}`}>
                                {order.orderItems.length} item{order.orderItems.length !== 1 ? 's' : ''}
                              </p>
                              {order.status.toLowerCase() === "delivered" && (
                                <div className="flex items-center mt-1">
                                  <div className="flex text-warning mr-2">
                                    {[...Array(5)].map((_, i) => (
                                      <Star key={i} className="w-3 h-3 fill-current" />
                                    ))}
                                  </div>
                                  <span className="text-sm text-medium">Rated 5 stars</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button 
                              variant="outline"
                              size="sm"
                              onClick={() => handleReorder(order)}
                              disabled={reorderMutation.isPending}
                              data-testid={`button-reorder-${order.id}`}
                            >
                              <RotateCcw className="w-4 h-4 mr-2" />
                              {reorderMutation.isPending ? "Reordering..." : "Reorder"}
                            </Button>
                            <Button 
                              variant="outline"
                              size="sm"
                              data-testid={`button-view-details-${order.id}`}
                            >
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
