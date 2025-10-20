'use client';
import Image from "next/image";
import { TrendingRecommendationsOutput } from "@/ai/flows/ai-powered-recommendations";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { getImageById } from "@/lib/placeholder-images";
import Autoplay from "embla-carousel-autoplay";

export function TrendingSection({ recommendations }: { recommendations: TrendingRecommendationsOutput }) {
  const trendingItems = [
    ...recommendations.trendingDishes.slice(0, 3).map((dish, i) => ({ name: dish, id: `trending-dish-${i+1}` })),
  ];

  return (
    <div className="space-y-4">
      <h2 className="font-headline text-2xl font-semibold tracking-tight">
        🔥 Trending Now: <span className="text-primary">{recommendations.category}</span>
      </h2>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000,
            stopOnInteraction: true,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {trendingItems.map((item, index) => {
            const image = getImageById(item.id);
            return (
              <CarouselItem key={index} className="basis-2/3 md:basis-1/2">
                <div className="p-1">
                  <Card className="overflow-hidden">
                    <CardContent className="relative flex aspect-square items-end justify-start p-0">
                      {image && (
                        <Image
                          src={image.imageUrl}
                          alt={item.name}
                          fill
                          className="object-cover"
                          data-ai-hint={image.imageHint}
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <h3 className="relative z-10 p-4 font-headline text-lg font-semibold text-white">
                        {item.name}
                      </h3>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
