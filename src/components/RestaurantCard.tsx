import Image from "next/image";
import { Star, Clock } from "lucide-react";
import { Restaurant } from "@/lib/types";
import { getImageById } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const image = getImageById(restaurant.imageId);

  return (
    <Card className="w-full overflow-hidden transition-all hover:shadow-lg">
      <div className="relative h-40 w-full">
        {image && (
          <Image
            src={image.imageUrl}
            alt={`Image of ${restaurant.name}`}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
      </div>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <CardTitle className="font-headline text-xl font-bold">{restaurant.name}</CardTitle>
          <Badge variant="outline" className="flex-shrink-0 border-primary bg-primary/10 text-primary">
            <Star className="mr-1 h-3 w-3" /> {restaurant.rating.toFixed(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex items-center justify-between text-sm text-muted-foreground">
        <p>{restaurant.cuisine}</p>
        <div className="flex items-center gap-1">
          <Clock className="h-4 w-4" />
          <span>{restaurant.deliveryTime}</span>
        </div>
      </CardContent>
    </Card>
  );
}
