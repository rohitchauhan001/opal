"use client"
import Image from 'next/image'


const PlaceScreen = () => {
  return (
    <div className=' relative'>
        <Image src="/place.png" alt="Opal Logo" width={10000} height={10000} priority className='w-full h-full  object-cover' />
        <Image src="/bg-banner-2nd.png" alt="Opal Logo" width={10000} height={10000} priority className='w-full h-full  object-cover' />
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2'>
            <Image src="/location-pin.png" alt="Opal Logo" width={10000} height={10000} priority className='w-full h-full  object-cover' />
        </div>
    </div>
  )
}

export default PlaceScreen