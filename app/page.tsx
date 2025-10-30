"use client"
import Navbar from './_common/Navbar'
import Image from 'next/image'
import WelcomeScreen from './_components/welcome_screen'
import LocationScreen from './_components/location_screen'
import PlaceScreen from './_components/place_scree'
import LandScreen from './_components/land_scree'
import Footer from './_common/Footer'
import ContactForm from './_components/contact_form'
import CraftedScreen from './_components/carfted_screen'

const Page = () => {
  return (
    <div>
      <Navbar/>
      <div>
        <Image src="/banner.jpg" alt="Opal Logo" width={1000} height={1000} priority className='w-full h-full min-h-screen object-cover' />
      </div>
      <WelcomeScreen/>
      <LocationScreen/>
      <PlaceScreen/>
      <LandScreen/>
      <CraftedScreen/>
      <ContactForm/>
      <Footer/>

    </div>
  )
}

export default Page