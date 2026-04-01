import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'
import { useAppContext } from '../context/AppContext'
import {motion} from 'motion/react'

// Generate time options from 8AM to 10PM in 30-min intervals
const timeOptions = []
for (let h = 8; h <= 22; h++) {
    for (let m = 0; m < 60; m += 30) {
        if (h === 22 && m > 0) break // stop at 22:00
        const hour = String(h).padStart(2, '0')
        const min = String(m).padStart(2, '0')
        const val = `${hour}:${min}`
        const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h
        const ampm = h >= 12 ? 'PM' : 'AM'
        const label = `${displayH}:${min} ${ampm}`
        timeOptions.push({ value: val, label })
    }
}

const Hero = () => {

    const [pickupLocation, setPickupLocation] = useState('')

    const {pickupDate, setPickupDate, returnDate, setReturnDate, pickupTime, setPickupTime, returnTime, setReturnTime, navigate} = useAppContext()

    const handleSearch = (e)=>{
        e.preventDefault()
        navigate('/cars?pickupLocation=' + pickupLocation + '&pickupDate=' + pickupDate + '&pickupTime=' + pickupTime + '&returnDate=' + returnDate + '&returnTime=' + returnTime)
    }

  return (
    <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
    className='h-screen flex flex-col items-center justify-center gap-14 bg-light text-center'>

        <motion.h1 initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
        className='text-4xl md:text-5xl font-semibold'>Luxury cars on Rent</motion.h1>
      
      <motion.form
      initial={{ scale: 0.95, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}

       onSubmit={handleSearch} className='flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-xl w-full max-w-80 md:max-w-5xl bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]'>

        <div className='flex flex-col md:flex-row flex-wrap items-start md:items-center gap-6 min-md:ml-8'>
            <div className='flex flex-col items-start gap-2'>
                <select required value={pickupLocation} onChange={(e)=>setPickupLocation(e.target.value)}>
                    <option value="">Pickup Location</option>
                    {cityList.map((city)=> <option key={city} value={city}>{city}</option>)}
                </select>
                <p className='px-1 text-sm text-gray-500'>{pickupLocation ? pickupLocation : 'Please select location'}</p>
            </div>
            <div className='flex flex-col items-start gap-2'>
                <label htmlFor='pickup-date'>Pick-up Date</label>
                <input value={pickupDate} onChange={e=>{
                    setPickupDate(e.target.value);
                    if(returnDate && e.target.value > returnDate) { setReturnDate(''); setReturnTime(''); }
                }} type="date" id="pickup-date" min={new Date().toISOString().split('T')[0]} className='text-sm text-gray-500' required/>
            </div>
            <div className='flex flex-col items-start gap-2'>
                <label htmlFor='pickup-time'>Pick-up Time</label>
                <select value={pickupTime} onChange={e=>setPickupTime(e.target.value)} id="pickup-time" className='text-sm text-gray-500' required>
                    <option value="">Select Time</option>
                    {timeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
            </div>
            <div className='flex flex-col items-start gap-2'>
                <label htmlFor='return-date'>Return Date</label>
                <input value={returnDate} onChange={e=>setReturnDate(e.target.value)} type="date" id="return-date" min={pickupDate || new Date().toISOString().split('T')[0]} className='text-sm text-gray-500' required/>
            </div>
            <div className='flex flex-col items-start gap-2'>
                <label htmlFor='return-time'>Return Time</label>
                <select value={returnTime} onChange={e=>setReturnTime(e.target.value)} id="return-time" className='text-sm text-gray-500' required>
                    <option value="">Select Time</option>
                    {timeOptions.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
            </div>
            
        </div>
            <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='flex items-center justify-center gap-1 px-9 py-3 max-sm:mt-4 bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer'>
                <img src={assets.search_icon} alt="search" className='brightness-300'/>
                Search
            </motion.button>
      </motion.form>

      <motion.img 
        initial={{ y: 100, opacity: 0 }}
       animate={{ y: 0, opacity: 1 }}
       transition={{ duration: 0.8, delay: 0.6 }}
      src={assets.main_car} alt="car" className='max-h-74'/>
    </motion.div>
  )
}

export default Hero

