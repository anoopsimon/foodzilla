import Link from "next/link";
import { CartIcon } from "./CartIcon";

interface AppHeaderProps {
  showCart?: boolean;
}

export function AppHeader({ showCart = true }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <Link href="/" className="focus:outline-none focus:ring-2 focus:ring-ring rounded-sm">
        <h1 className="font-headline text-2xl font-bold text-primary">
          Foodzilla
        </h1>
      </Link>
      {showCart && <CartIcon />}
    </header>
  );
}
