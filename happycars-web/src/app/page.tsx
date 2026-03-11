import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/home/Hero'
import SearchBar from '@/components/home/SearchBar'
import CarListings from '@/components/home/CarListings'
import SponsoredAd from '@/components/home/SponsoredAd'
import WhyPreOwned from '@/components/home/WhyPreOwned'
import TradeIn from '@/components/home/TradeIn'
import Steps from '@/components/home/Steps'
import FinancePartners from '@/components/home/FinancePartners'
import BlogSection from '@/components/home/BlogSection'
import WhyHappyCars from '@/components/home/WhyHappyCars'
import Testimonials from '@/components/home/Testimonials'
import FAQ from '@/components/home/FAQ'
import Footer from '@/components/layout/Footer'
import ScrollCar from '@/components/home/ScrollCar'

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <ScrollCar />
      <Navbar />
      <Hero />
      <SearchBar />
      <CarListings />
      <SponsoredAd />
      <WhyPreOwned />
      <TradeIn />
      <Steps />
      <FinancePartners />
      <BlogSection />
      <WhyHappyCars />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  )
}
