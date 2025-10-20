import Link from "next/link";
import { getTrendingRecommendations } from "@/ai/flows/ai-powered-recommendations";
import { getRestaurants } from "@/lib/data";
import { AppContainer } from "@/components/AppContainer";
import { AppHeader } from "@/components/AppHeader";
import { RestaurantCard } from "@/components/RestaurantCard";
import { TrendingSection } from "@/components/TrendingSection";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default async function Home() {
  const recommendations = await getTrendingRecommendations({});
  const restaurants = await getRestaurants();

  return (
    <AppContainer>
      <AppHeader />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        <div className="space-y-2">
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            What are you craving?
          </h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search restaurants or dishes..."
              className="pl-10 text-base h-12"
            />
          </div>
        </div>

        <TrendingSection recommendations={recommendations} />

        <div className="space-y-4">
          <h2 className="font-headline text-2xl font-semibold tracking-tight">
            All Restaurants
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {restaurants.map((restaurant) => (
              <Link
                href={`/restaurants/${restaurant.slug}`}
                key={restaurant.id}
                className="focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg"
              >
                <RestaurantCard restaurant={restaurant} />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </AppContainer>
  );
}
