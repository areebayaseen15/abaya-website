"use client";
import { useRouter } from "next/navigation";
import OurCollectionSection from './components/collection';
import Header from './components/header';
import HeroSection from './components/HeroSection';
import OurFeaturesSection from './components/OurFeatures';
import OurStorySection from './components/OurStorySection';
import FeaturedProducts from './components/FeaturedProducts';
import NewArrivals from './components/NewArrivals';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { FEATURED_PRODUCTS, NEW_ARRIVALS } from './data/products';
import { Product } from '@/types/product';
import { useCart } from './context/CartContext';

export default function Home() {
  const router = useRouter();
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    console.log('Added to cart:', product.name);
  };

  return (
    <main>
      <Header/>
      <HeroSection/>
      <OurStorySection/>
      <OurCollectionSection/>
      <OurFeaturesSection/>
      <FeaturedProducts products={FEATURED_PRODUCTS} onAddToCart={handleAddToCart} />
      <NewArrivals products={NEW_ARRIVALS} onAddToCart={handleAddToCart} />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  );
}
