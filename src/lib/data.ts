import data from './restaurants.json';
import type { Restaurant } from './types';

const restaurants: Restaurant[] = data.restaurants as Restaurant[];

export async function getRestaurants(): Promise<Restaurant[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return restaurants;
}

export async function getRestaurantBySlug(slug: string): Promise<Restaurant | undefined> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return restaurants.find(r => r.slug === slug);
}
