'use client';

import Image from 'next/image';
import type { CartItem as CartItemType } from '@/lib/types';
import { useCart } from '@/contexts/CartContext';
import { getImageById } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CartItemProps {
  cartItem: CartItemType;
}

export function CartItem({ cartItem }: CartItemProps) {
  const { updateQuantity } = useCart();
  const image = getImageById(cartItem.item.imageId);

  return (
    <div className="flex items-center gap-4">
      {image && (
        <Image
          src={image.imageUrl}
          alt={cartItem.item.name}
          width={64}
          height={64}
          className="rounded-md object-cover"
          data-ai-hint={image.imageHint}
        />
      )}
      <div className="flex-1 space-y-1">
        <p className="font-semibold">{cartItem.item.name}</p>
        <p className="text-sm text-muted-foreground">
          ${cartItem.item.price.toFixed(2)}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
          aria-label="Decrease quantity"
        >
          <Minus className={cn("h-4 w-4", cartItem.quantity === 1 && "hidden")} />
          <Trash2 className={cn("h-4 w-4", cartItem.quantity > 1 && "hidden")} />
        </Button>
        <span className="w-6 text-center font-bold">{cartItem.quantity}</span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
