import type { Metadata } from "next";
import WishlistView from "@/components/wishlist/wishlistView";

export const metadata: Metadata = {
  title: "Wishlist | Skincare",
};

export default function WishlistPage() {
  return <WishlistView />;
}