'use client';

import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { getImageById } from "@/lib/placeholder-images";
import type { MenuItem, Restaurant } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Card } from "./ui/card";

interface MenuItemCardProps {
  item: MenuItem;
  restaurant: Pick<Restaurant, 'id' | 'name'>;
}

export function MenuItemCard({ item, restaurant }: MenuItemCardProps) {
  const { addToCart } = useCart();
  const image = getImageById(item.imageId);

  return (
    <Card className="flex items-center gap-4 p-3 overflow-hidden">
      <div className="flex-1 space-y-1">
        <h3 className="font-headline font-semibold">{item.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        <p className="font-semibold text-primary">${item.price.toFixed(2)}</p>
      </div>
      <div className="relative shrink-0">
        <div className="relative h-24 w-24 overflow-hidden rounded-md">
           {image && (
            <Image
              src={image.imageUrl}
              alt={item.name}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
        </div>
        <Button 
          size="icon" 
          className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full shadow-md"
          onClick={() => addToCart(item, restaurant)}
          aria-label={`Add ${item.name} to cart`}
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  );
}
