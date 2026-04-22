import HeroSection from "@/Component/Landingpage/Hero"
import FeaturedProducts from "@/Component/Landingpage/FeatureProduct"
import FeaturedCollections from "@/Component/Landingpage/FeaturedCollection"
import CTA from "@/Component/Landingpage/CTA"
const page = () => {
  return (
   <main className="min-h-screen bg-white">
      <HeroSection />
      <FeaturedCollections/>
      <FeaturedProducts/>
      <CTA/>
    </main>
  )
}

export default page