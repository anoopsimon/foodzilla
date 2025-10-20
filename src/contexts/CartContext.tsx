'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { CartItem, MenuItem, Order, Restaurant } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MenuItem, restaurant: Pick<Restaurant, 'id' | 'name'>) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  placeOrder: () => Order | null;
  order: Order | null;
  clearOrder: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [order, setOrder] = useState<Order | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [pendingItem, setPendingItem] = useState<{ item: MenuItem; restaurant: Pick<Restaurant, 'id' | 'name'> } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('foodzillaCart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
    }
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('foodzillaCart', JSON.stringify(cartItems));
    }
  }, [cartItems, isInitialized]);

  const confirmAndAddToCart = useCallback(() => {
    if (pendingItem) {
      const newCart = [{
        item: pendingItem.item,
        quantity: 1,
        restaurant: pendingItem.restaurant
      }];
      setCartItems(newCart);
      toast({
        title: "Cart updated",
        description: `${pendingItem.item.name} has been added to your cart.`,
      });
    }
    setShowDialog(false);
    setPendingItem(null);
  }, [pendingItem, toast]);

  const addToCart = (item: MenuItem, restaurant: Pick<Restaurant, 'id' | 'name'>) => {
    if (cartItems.length > 0 && cartItems[0].restaurant.id !== restaurant.id) {
      setPendingItem({ item, restaurant });
      setShowDialog(true);
      return;
    }

    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.item.id === item.id);
      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.item.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      } else {
        return [...prevItems, { item, quantity: 1, restaurant }];
      }
    });
    toast({
      title: "Added to cart",
      description: `${item.name} is waiting for you!`,
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    setCartItems(prevItems => {
      if (quantity <= 0) {
        return prevItems.filter(cartItem => cartItem.item.id !== itemId);
      }
      return prevItems.map(cartItem =>
        cartItem.item.id === itemId ? { ...cartItem, quantity } : cartItem
      );
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.item.price * item.quantity, 0);

  const placeOrder = (): Order | null => {
    if (cartItems.length === 0) return null;

    const newOrder: Order = {
      id: `FZ-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: cartItems,
      total: totalPrice,
      date: new Date().toISOString(),
      restaurantName: cartItems[0].restaurant.name,
    };
    setOrder(newOrder);
    clearCart();
    return newOrder;
  };
  
  const clearOrder = () => {
    setOrder(null);
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, updateQuantity, clearCart, totalItems, totalPrice, placeOrder, order, clearOrder }}>
      {children}
      <AlertDialog open={showDialog} onOpenChange={setShowDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Start a new order?</AlertDialogTitle>
            <AlertDialogDescription>
              You have items from another restaurant in your cart. Starting a new order will clear your current cart.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setPendingItem(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmAndAddToCart}>New Order</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
