import React from 'react';

import pagestyles from '../components/modules/Page.module.css'

import HomeHero        from '@/components/home/homehero'
import HomeAbout       from '@/components/home/homeabout'
import HomeCredentials from '@/components/home/homecredentials'
import HomeEndorse     from '@/components/home/endorse'
import HomeJoinUs      from '@/components/home/joinus'
import Footer          from '@/components/footer'
import SideNav         from "@/components/sidenav";

export const metadata = {
  title: 'Rawan Mentorship',
  description: 'Rawan Mentorship aims to foster academic and professional excellence among Uyghur youth.'
}

export default function Home() {
  return (
    <div className={pagestyles["page-main"]}>
        <SideNav />
        <main className={pagestyles["page-content"]}>
          <HomeHero />
          <HomeAbout />
          <HomeCredentials />
          <HomeEndorse />
          <HomeJoinUs />
          <Footer />
        </main>
    </div>
  );
}
