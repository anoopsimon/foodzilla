export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageId: string;
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  imageId: string;
  menu: MenuItem[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  restaurant: {
    id: string;
    name: string;
  };
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  restaurantName: string;
}
