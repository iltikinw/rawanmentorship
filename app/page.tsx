import React from 'react';

import pagestyles from '../components/modules/Page.module.css'

import HomeHero        from '@/components/home/homehero'
import HomeAbout       from '@/components/home/homeabout'
import HomeCredentials from '@/components/home/homecredentials'
import HomeEndorse     from '@/components/home/endorse'
import HomeJoinUs      from '@/components/home/joinus'
import Footer          from '@/components/footer'

export default function Home() {
  return (
    <main className={pagestyles["page-content"]}>
      <HomeHero />
      <HomeAbout />
      <HomeCredentials />
      <HomeEndorse />
      <HomeJoinUs />
      <Footer />
    </main>
  );
}
