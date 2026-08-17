import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeroBanner from '../Home/HeroBanner'
import MottoStrip from '../Home/MottoStrip'
import About from '../Home/HomeAbout'
import PrayerRequest from '../Home/PrayerRequest'
import Members from '../Home/Members'
import SEO from './SEO'

export const Home = () => {
  const location = useLocation()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const targetId = params.get('scrollTo')

    if (targetId === 'prayer-request') {
      const timer = setTimeout(() => {
        document.getElementById('prayer-request')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
        window.history.replaceState({}, '', '/')
      }, 200)

      return () => clearTimeout(timer)
    }
  }, [location.search])

  return (
    <div>
      <SEO
        title="MGOCSM Diocese of Thumpamon | Official Website"
        description="Official website of MGOCSM Diocese of Thumpamon. Explore events, gallery, articles, prayer requests, and diocesan activities."
        url="https://mgocsmthumpamondiocese.in/"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'MGOCSM Diocese of Thumpamon',
            alternateName: 'MGOCSM Thumpamon',
            url: 'https://mgocsmthumpamondiocese.in/'
          }
        ]}
      />
      <HeroBanner />
      <MottoStrip />
      <About />
      <Members />
      <PrayerRequest />
    </div>
  )
}

