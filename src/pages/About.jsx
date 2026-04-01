import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'

const stats = [
    { value: '10K+', label: 'Happy Customers' },
    { value: '500+', label: 'Premium Cars' },
    { value: '50+', label: 'Locations' },
    { value: '24/7', label: 'Support' },
]

const values = [
    {
        icon: '🛡️',
        title: 'Trust & Safety',
        description: 'Every vehicle is verified, insured, and maintained to the highest standards for your peace of mind.'
    },
    {
        icon: '💎',
        title: 'Premium Quality',
        description: 'We handpick only the finest luxury and premium vehicles to deliver an unforgettable driving experience.'
    },
    {
        icon: '⚡',
        title: 'Seamless Experience',
        description: 'From booking to return, our streamlined process ensures a hassle-free rental journey every time.'
    },
    {
        icon: '🤝',
        title: 'Customer First',
        description: 'Our dedicated support team is available around the clock to assist you with any need.'
    },
]

const team = [
    { name: 'Mann Gandhi', role: 'Founder & CEO', image: assets.user_profile },
    { name: 'Yash Patel', role: 'Head of Operations', image: assets.user_profile },
    { name: 'Manav Shah', role: 'Lead Developer', image: assets.user_profile },
    { name: 'Darsh Mehta', role: 'Marketing Director', image: assets.user_profile },
]

const About = () => {

    const navigate = useNavigate()

  return (
    <div className='mt-16'>

        {/* Hero Section */}
        <motion.section 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className='relative overflow-hidden bg-gradient-to-br from-[#0558FE] via-[#3b7dfe] to-[#A9CFFF] text-white py-28 px-6 md:px-16 lg:px-24 xl:px-32'
        >
            <div className='absolute inset-0 opacity-10'>
                <div className='absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl'></div>
                <div className='absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl'></div>
            </div>

            <div className='relative z-10 max-w-4xl mx-auto text-center'>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className='text-sm uppercase tracking-widest text-blue-100 mb-4'
                >
                    About CarRental
                </motion.p>
                <motion.h1 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight'
                >
                    Redefining the Way You <br className='hidden md:block'/> Experience Driving
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className='mt-6 text-lg text-blue-100 max-w-2xl mx-auto'
                >
                    We believe every journey should feel extraordinary. From city commutes to weekend getaways, 
                    we provide premium vehicles paired with exceptional service.
                </motion.p>
            </div>
        </motion.section>

        {/* Stats Section */}
        <motion.section 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className='py-16 px-6 md:px-16 lg:px-24 xl:px-32 bg-white'
        >
            <div className='max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8'>
                {stats.map((stat, index) => (
                    <motion.div 
                        key={stat.label}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        viewport={{ once: true }}
                        className='text-center'
                    >
                        <p className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#0558FE] to-[#3b7dfe] bg-clip-text text-transparent'>
                            {stat.value}
                        </p>
                        <p className='text-gray-500 mt-2 text-sm'>{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </motion.section>

        {/* Our Story Section */}
        <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-light'
        >
            <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center'>
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <p className='text-sm uppercase tracking-widest text-primary mb-3'>Our Story</p>
                    <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Built With Passion for Driving Excellence</h2>
                    <p className='mt-6 text-gray-500 leading-relaxed'>
                        What started as a simple idea — making luxury driving accessible to everyone — has grown into a thriving community 
                        of car enthusiasts and travelers. We saw a gap in the market: rental services that felt impersonal and uninspiring.
                    </p>
                    <p className='mt-4 text-gray-500 leading-relaxed'>
                        So we built CarRental. A platform where every vehicle is handpicked, every owner is verified, and every journey 
                        is crafted to perfection. Whether you're cruising through the city or exploring the countryside, 
                        we ensure every moment behind the wheel is extraordinary.
                    </p>
                    <p className='mt-4 text-gray-500 leading-relaxed'>
                        Today, we serve thousands of happy customers across multiple cities, and we're just getting started. 
                        Our mission remains the same: to make premium driving experiences effortless and accessible for everyone.
                    </p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className='relative'
                >
                    <div className='rounded-2xl overflow-hidden shadow-2xl'>
                        <img src={assets.main_car} alt="Premium car" className='w-full h-80 object-cover bg-gradient-to-br from-gray-100 to-gray-200 p-8'/>
                    </div>
                    <div className='absolute -bottom-6 -left-6 bg-primary text-white rounded-xl px-6 py-4 shadow-lg'>
                        <p className='text-2xl font-bold'>5+</p>
                        <p className='text-sm text-blue-100'>Years of Excellence</p>
                    </div>
                </motion.div>
            </div>
        </motion.section>

        {/* Our Values Section */}
        <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-white'
        >
            <div className='max-w-6xl mx-auto'>
                <div className='text-center mb-16'>
                    <p className='text-sm uppercase tracking-widest text-primary mb-3'>What We Stand For</p>
                    <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Our Core Values</h2>
                    <p className='mt-3 text-gray-500 max-w-xl mx-auto'>These principles guide every decision we make and every experience we create.</p>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {values.map((value, index) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                            viewport={{ once: true }}
                            className='bg-light rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300'
                        >
                            <div className='text-4xl mb-4'>{value.icon}</div>
                            <h3 className='text-lg font-semibold text-gray-800'>{value.title}</h3>
                            <p className='mt-3 text-sm text-gray-500 leading-relaxed'>{value.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>

        {/* Team Section */}
        <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-light'
        >
            <div className='max-w-6xl mx-auto'>
                <div className='text-center mb-16'>
                    <p className='text-sm uppercase tracking-widest text-primary mb-3'>The People Behind CarRental</p>
                    <h2 className='text-3xl md:text-4xl font-bold text-gray-900'>Meet Our Team</h2>
                    <p className='mt-3 text-gray-500 max-w-xl mx-auto'>A dedicated team of professionals passionate about delivering the best car rental experience.</p>
                </div>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {team.map((member, index) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                            viewport={{ once: true }}
                            className='bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300'
                        >
                            <img src={member.image} alt={member.name} className='w-24 h-24 rounded-full mx-auto object-cover border-4 border-light'/>
                            <h3 className='mt-4 text-lg font-semibold text-gray-800'>{member.name}</h3>
                            <p className='text-sm text-primary font-medium'>{member.role}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className='py-24 px-6 md:px-16 lg:px-24 xl:px-32 bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] text-white text-center'
        >
            <div className='max-w-3xl mx-auto'>
                <h2 className='text-3xl md:text-4xl font-bold'>Ready to Experience the Difference?</h2>
                <p className='mt-4 text-lg text-blue-100'>
                    Browse our curated collection of premium vehicles and start your journey today.
                </p>
                <div className='flex items-center justify-center gap-4 mt-8'>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { navigate('/cars'); scrollTo(0, 0) }}
                        className='px-8 py-3 bg-white text-primary font-semibold rounded-full hover:bg-slate-50 transition-all cursor-pointer shadow-lg'
                    >
                        Browse Cars
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => { navigate('/'); scrollTo(0, 0) }}
                        className='px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-all cursor-pointer'
                    >
                        Back to Home
                    </motion.button>
                </div>
            </div>
        </motion.section>

    </div>
  )
}

export default About
