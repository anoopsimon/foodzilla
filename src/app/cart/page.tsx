'use client';

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/contexts/CartContext";
import { AppContainer } from "@/components/AppContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "@/components/CartItem";
import { ChevronLeft, ShoppingCart } from "lucide-react";

export default function CartPage() {
  const { cartItems, totalPrice, placeOrder } = useCart();
  const router = useRouter();

  const handlePlaceOrder = () => {
    const order = placeOrder();
    if (order) {
      router.push(`/receipt?orderId=${order.id}`);
    }
  };

  return (
    <AppContainer>
      <header className="sticky top-0 z-10 flex h-16 items-center border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
        <Button asChild variant="ghost" size="icon" className="-ml-2">
          <Link href="/" aria-label="Back to home">
            <ChevronLeft className="h-6 w-6" />
          </Link>
        </Button>
        <h1 className="font-headline text-xl font-bold mx-auto">My Cart</h1>
        <div className="w-8" />
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        {cartItems.length > 0 ? (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-lg">
                Order from {cartItems[0].restaurant.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cartItems.map((cartItem) => (
                <CartItem key={cartItem.item.id} cartItem={cartItem} />
              ))}
            </CardContent>
            <CardFooter className="flex-col items-stretch space-y-4 pt-4">
              <Separator />
              <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Delivery Fee</span>
                <span>$2.99</span>
              </div>
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Taxes & Other Fees</span>
                <span>$3.71</span>
              </div>
              <Separator />
              <div className="flex justify-between font-headline text-lg font-bold">
                <span>Total</span>
                <span>${(totalPrice + 2.99 + 3.71).toFixed(2)}</span>
              </div>
              <Button
                size="lg"
                className="w-full h-12 text-base font-bold"
                onClick={handlePlaceOrder}
              >
                Place Order
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground space-y-4">
            <ShoppingCart className="h-16 w-16" />
            <h2 className="font-headline text-2xl font-semibold">Your cart is empty</h2>
            <p>Add some delicious food to get started!</p>
            <Button asChild>
              <Link href="/">Browse Restaurants</Link>
            </Button>
          </div>
        )}
      </main>
    </AppContainer>
  );
}
