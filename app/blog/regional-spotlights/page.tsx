import React from 'react'

import page from '../../../components/modules/Page.module.css'

import RegionalSpotlights from '@/components/blog/regionalspotlights'
import Footer from '@/components/footer'
import SideNav from '@/components/sidenav'

export const metadata = {
    title: 'Applying from Turkey, Central Asia, Australia | Rawan Mentorship',
    description: 'Tailored application guidance for students in Turkey, Central Asia, and Australia pursuing US universities.'
}

export default function Page () {
    return (
        <div className={page["page-main"]}>
            <SideNav />
            <main className={page["page-content"]} style={{ backgroundColor: "#BDEAFF" }}>
                <RegionalSpotlights />
                <Footer />
            </main>
        </div>
    )
}
