"use client"
import Image from 'next/image'


const WelcomeScreen = () => {
    return (
        <div className=' w-full min-h-screen' style={{ backgroundImage: "url('/bg-banner-2nd.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat" }}>
            <div className='max-w-7xl mx-auto py-10 flex flex-col space-y-7 justify-center items-center'>
                <h2 className='text-5xl font-serif '>Welcome to Opal County</h2>
                <p className='text-xl max-w-5xl text-center'>Opal County represents our vision of a future-ready lifestyle — thoughtfully planned, strategically placed, and built for lasting value. Nestled in Dhadhodar, Gujarat, near the pulse of India's fastest-growing Industrial corridor, it offers the security of clear-title land and the promise of exponential growth.</p>
                <Image src="/welcome_2nd.png" alt="Opal Logo" width={1000} height={1000} priority className='w-full h-full min-h-screen object-cover rounded-3xl' />
            </div>
        </div>
    )
}

export default WelcomeScreen