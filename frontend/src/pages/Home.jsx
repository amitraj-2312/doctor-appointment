import Featured from "../components/Featured"
import Gallery from "../components/Gallery"
import HealthSpecialities from "../components/HealthSpecialities"
import Hero from "../components/Hero"
import HowitWorks from "../components/HowitWorks"
import Misson from "../components/Misson"
import OurDoctors from "../components/OurDoctors"
import Testimonial from "../components/Testimonial"
import WhyChooseUs from "../components/WhyChooseUs"


const Home = () => {
  return (
    <div>
      <Hero/>
      <HealthSpecialities/>
      <Misson/>
      <Featured/>
      <HowitWorks/>
      <WhyChooseUs/>
      <OurDoctors/>
      <Testimonial/>
      <Gallery/>
    </div>
  )
}

export default Home
