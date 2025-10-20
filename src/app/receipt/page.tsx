'use client';

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { AppContainer } from "@/components/AppContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";

export default function ReceiptPage() {
  const { order, clearOrder } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  useEffect(() => {
    if (!order || order.id !== orderId) {
      router.replace('/');
    }
  }, [order, orderId, router]);

  if (!order) {
    return (
      <AppContainer className="justify-center items-center">
        <p>Loading receipt...</p>
      </AppContainer>
    );
  }

  const handleDone = () => {
    clearOrder();
    router.push('/');
  }

  const deliveryFee = 2.99;
  const taxes = 3.71;
  const finalTotal = order.total + deliveryFee + taxes;

  return (
    <AppContainer>
      <AppHeader showCart={false} />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col justify-center">
        <Card className="w-full">
          <CardHeader className="items-center text-center space-y-4">
            <CheckCircle2 className="h-16 w-16 text-green-500" />
            <div className="space-y-1">
              <CardTitle className="font-headline text-2xl">Order Placed!</CardTitle>
              <p className="text-muted-foreground text-sm">Thanks for your order. Here is your receipt.</p>
            </div>
            <p className="text-xs text-muted-foreground pt-2">ORDER ID: {order.id}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Separator />
            <p className="font-semibold">{order.restaurantName}</p>
            {order.items.map((cartItem) => (
              <div key={cartItem.item.id} className="flex justify-between items-center text-sm">
                <p>
                  <span className="font-bold">{cartItem.quantity}x</span> {cartItem.item.name}
                </p>
                <p>${(cartItem.item.price * cartItem.quantity).toFixed(2)}</p>
              </div>
            ))}
            <Separator />
             <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                    <p className="text-muted-foreground">Subtotal</p>
                    <p>${order.total.toFixed(2)}</p>
                </div>
                 <div className="flex justify-between">
                    <p className="text-muted-foreground">Delivery Fee</p>
                    <p>${deliveryFee.toFixed(2)}</p>
                </div>
                 <div className="flex justify-between">
                    <p className="text-muted-foreground">Taxes & Fees</p>
                    <p>${taxes.toFixed(2)}</p>
                </div>
            </div>
            <Separator />
             <div className="flex justify-between font-bold text-lg">
                <p>Total</p>
                <p>${finalTotal.toFixed(2)}</p>
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleDone} className="w-full h-12 text-base font-bold">
              Done
            </Button>
          </CardFooter>
        </Card>
      </main>
    </AppContainer>
  );
}
