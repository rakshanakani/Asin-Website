/**
 * WearVibe — Home Page
 */
import Hero from '../components/home/Hero';
import OfferStrip from '../components/home/OfferStrip';
import CategoryHighlights from '../components/home/CategoryHighlights';
import NewArrivals from '../components/home/NewArrivals';
import TrendingProducts from '../components/home/TrendingProducts';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <OfferStrip />
      <CategoryHighlights />
      <NewArrivals />
      <TrendingProducts />
      <Testimonials />
      <Newsletter />
    </>
  );
}
