import React from 'react'
import ImageSlider from '../Components/HeroSlidder'
import DestinationGrid from '../Components/DestinationGrid'
import WelcomeSection from '../Components/WelcomSection'
import TourPackages from '../Components/TourPackages'
import WhyChooseUs from '../Components/WhyChooseUs'
import OfferFormSection from '../Components/OfferFormSection'
import TrustStrip from '../Components/TrustStrip'
import ProblemSection from '../Components/ProblemSection'
import SolutionSection from '../Components/SolutionSection'

const Home = () => {
  return (
    <div>
      <ImageSlider/>
      <TrustStrip/>
      <DestinationGrid/>
      <ProblemSection/>
      <SolutionSection/>
      <WelcomeSection/>
      <TourPackages/>
      <WhyChooseUs/>
      <OfferFormSection/>
    </div>
  )
}

export default Home