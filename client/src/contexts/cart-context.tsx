import { createContext, useContext, useReducer, useEffect } from "react";
import type { MenuItem } from "@shared/schema";

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  restaurantId: string | null;
  restaurantName: string;
}

type CartAction =
  | { type: "ADD_ITEM"; payload: { menuItem: MenuItem; quantity?: number; specialInstructions?: string } }
  | { type: "REMOVE_ITEM"; payload: { menuItemId: string } }
  | { type: "UPDATE_QUANTITY"; payload: { menuItemId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "SET_CART_OPEN"; payload: boolean }
  | { type: "SET_RESTAURANT"; payload: { restaurantId: string; restaurantName: string } };

const initialState: CartState = {
  items: [],
  isOpen: false,
  restaurantId: null,
  restaurantName: "",
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const { menuItem, quantity = 1, specialInstructions } = action.payload;
      
      // If adding from different restaurant, clear cart first
      if (state.restaurantId && state.restaurantId !== menuItem.restaurantId) {
        return {
          ...state,
          items: [{ menuItem, quantity, specialInstructions }],
          restaurantId: menuItem.restaurantId,
        };
      }

      const existingItemIndex = state.items.findIndex(
        item => item.menuItem.id === menuItem.id
      );

      if (existingItemIndex >= 0) {
        const updatedItems = [...state.items];
        updatedItems[existingItemIndex].quantity += quantity;
        return { ...state, items: updatedItems };
      }

      return {
        ...state,
        items: [...state.items, { menuItem, quantity, specialInstructions }],
        restaurantId: menuItem.restaurantId,
      };
    }

    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter(
        item => item.menuItem.id !== action.payload.menuItemId
      );
      
      return {
        ...state,
        items: updatedItems,
        restaurantId: updatedItems.length === 0 ? null : state.restaurantId,
      };
    }

    case "UPDATE_QUANTITY": {
      const { menuItemId, quantity } = action.payload;
      
      if (quantity <= 0) {
        return cartReducer(state, { type: "REMOVE_ITEM", payload: { menuItemId } });
      }

      const updatedItems = state.items.map(item =>
        item.menuItem.id === menuItemId
          ? { ...item, quantity }
          : item
      );

      return { ...state, items: updatedItems };
    }

    case "CLEAR_CART":
      return { ...state, items: [], restaurantId: null, restaurantName: "" };

    case "SET_CART_OPEN":
      return { ...state, isOpen: action.payload };

    case "SET_RESTAURANT":
      return {
        ...state,
        restaurantId: action.payload.restaurantId,
        restaurantName: action.payload.restaurantName,
      };

    default:
      return state;
  }
}

interface CartContextType {
  state: CartState;
  addItem: (menuItem: MenuItem, quantity?: number, specialInstructions?: string) => void;
  removeItem: (menuItemId: string) => void;
  updateQuantity: (menuItemId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setRestaurant: (restaurantId: string, restaurantName: string) => void;
  getCartTotal: () => number;
  getCartSubtotal: () => number;
  getCartItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("order-me-cart");
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        parsedCart.items.forEach((item: CartItem) => {
          dispatch({
            type: "ADD_ITEM",
            payload: {
              menuItem: item.menuItem,
              quantity: item.quantity,
              specialInstructions: item.specialInstructions,
            },
          });
        });
        if (parsedCart.restaurantId) {
          dispatch({
            type: "SET_RESTAURANT",
            payload: {
              restaurantId: parsedCart.restaurantId,
              restaurantName: parsedCart.restaurantName,
            },
          });
        }
      } catch (error) {
        console.error("Failed to load cart from localStorage:", error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("order-me-cart", JSON.stringify(state));
  }, [state]);

  const addItem = (menuItem: MenuItem, quantity = 1, specialInstructions?: string) => {
    dispatch({ type: "ADD_ITEM", payload: { menuItem, quantity, specialInstructions } });
  };

  const removeItem = (menuItemId: string) => {
    dispatch({ type: "REMOVE_ITEM", payload: { menuItemId } });
  };

  const updateQuantity = (menuItemId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { menuItemId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const openCart = () => {
    dispatch({ type: "SET_CART_OPEN", payload: true });
  };

  const closeCart = () => {
    dispatch({ type: "SET_CART_OPEN", payload: false });
  };

  const setRestaurant = (restaurantId: string, restaurantName: string) => {
    dispatch({ type: "SET_RESTAURANT", payload: { restaurantId, restaurantName } });
  };

  const getCartSubtotal = () => {
    return state.items.reduce((total, item) => {
      return total + (parseFloat(item.menuItem.price) * item.quantity);
    }, 0);
  };

  const getCartTotal = () => {
    const subtotal = getCartSubtotal();
    const deliveryFee = 2.99;
    const tax = subtotal * 0.08875; // Approximate tax rate
    return subtotal + deliveryFee + tax;
  };

  const getCartItemCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const value: CartContextType = {
    state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
    setRestaurant,
    getCartTotal,
    getCartSubtotal,
    getCartItemCount,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
