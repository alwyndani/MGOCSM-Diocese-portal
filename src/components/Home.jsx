import React from 'react'
import HeroBanner from '../Home/HeroBanner'
import MottoStrip from '../Home/MottoStrip'
import About from '../Home/HomeAbout'
import PrayerRequest from '../Home/PrayerRequest'
import Members from '../Home/Members'
import SEO from './SEO'

export const Home = () => {
  return (
    <div>
      <SEO
        title="MGOCSM Diocese of Thumpamon | Official Website"
        description="Official website of MGOCSM Diocese of Thumpamon. Explore events, gallery, articles, prayer requests, and diocesan activities."
        url="https://mgocsmthumpamondiocese.in/"
      />
      <HeroBanner />
      <MottoStrip />
      <About />
      <Members />
      <PrayerRequest />
    </div>
  )
}

