import HeroBanner from "../components/home/HeroBanner"
import FeaturedProducts from "../components/home/FeaturedProducts"
import CategoriesSection from "../components/home/CategoriesSection"
import Testimonials from "../components/home/Testimonials"
import Newsletter from "../components/home/Newsletter"

export default function Home() {
  return (
    <>
      <HeroBanner />
      <FeaturedProducts />
      <CategoriesSection />
      <Testimonials />
      <Newsletter />
    </>
  )
}
