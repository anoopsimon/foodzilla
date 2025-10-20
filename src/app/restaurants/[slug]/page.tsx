import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRestaurantBySlug } from "@/lib/data";
import { getImageById } from "@/lib/placeholder-images";
import { AppContainer } from "@/components/AppContainer";
import { CartIcon } from "@/components/CartIcon";
import { Button } from "@/components/ui/button";
import { MenuItemCard } from "@/components/MenuItemCard";
import { ChevronLeft, Star, Clock } from "lucide-react";

export default async function RestaurantPage({ params }: { params: { slug: string } }) {
  const restaurant = await getRestaurantBySlug(params.slug);

  if (!restaurant) {
    notFound();
  }

  const image = getImageById(restaurant.imageId);

  return (
    <AppContainer className="bg-card">
      <div className="relative h-48 w-full">
        {image && (
          <Image
            src={image.imageUrl}
            alt={`Header image for ${restaurant.name}`}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute top-4 left-4">
          <Button asChild variant="secondary" size="icon" className="rounded-full h-10 w-10 bg-background/80 hover:bg-background">
            <Link href="/" aria-label="Back to home">
              <ChevronLeft className="h-6 w-6" />
            </Link>
          </Button>
        </div>
        <div className="absolute top-4 right-4">
           <CartIcon />
        </div>
      </div>

      <main className="flex-1 overflow-y-auto">
        <div className="p-4 md:p-6 space-y-4">
          <h1 className="font-headline text-3xl font-bold tracking-tight">{restaurant.name}</h1>
          <div className="flex items-center space-x-4 text-muted-foreground">
             <div className="flex items-center gap-1.5">
                <Star className="h-5 w-5 text-accent" />
                <span className="font-semibold">{restaurant.rating}</span>
             </div>
             <div className="h-4 w-px bg-border" />
             <div className="flex items-center gap-1.5">
                <Clock className="h-5 w-5" />
                <span>{restaurant.deliveryTime}</span>
             </div>
             <div className="h-4 w-px bg-border" />
             <span>{restaurant.cuisine}</span>
          </div>
        </div>

        <div className="p-4 md:p-6">
            <h2 className="font-headline text-2xl font-semibold tracking-tight mb-4">Menu</h2>
            <div className="space-y-4">
                {restaurant.menu.map(item => (
                    <MenuItemCard key={item.id} item={item} restaurant={{ id: restaurant.id, name: restaurant.name }} />
                ))}
            </div>
        </div>
      </main>
    </AppContainer>
  );
}
