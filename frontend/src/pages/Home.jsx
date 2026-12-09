import CategoryCarousel from "../features/home/components/CategoryCarousel";
import HeroBanner from "../features/home/components/HeroBanner";
import HotProducts from "../features/home/components/HotProducts";
import NewArrivals from "../features/home/components/NewArrivals";
import TopDealsBanner from "../features/home/components/TopDealsBanner";
import {
  categories,
  hero,
  hotDeals,
  newArrivals,
  trending,
} from "../features/home/content";

export default function Home() {
  return (
    <>
      <HeroBanner hero={hero} />
      <CategoryCarousel categories={categories} />
      <TopDealsBanner deals={hotDeals} />
      <HotProducts products={trending} />
      <NewArrivals products={newArrivals} />
    </>
  );
}
