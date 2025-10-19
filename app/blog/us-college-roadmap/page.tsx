import React from 'react'

import page from '../../../components/modules/Page.module.css'

import USCollegeRoadmap from '@/components/blog/uscollegeroadmap'
import Footer from '@/components/footer'
import SideNav from '@/components/sidenav'

export const metadata = {
    title: 'US College Application Roadmap | Rawan Mentorship',
    description: 'Step-by-step guidance for international students planning a US college application with Rawan Mentorship.'
}

export default function Page () {
    return (
        <div className={page["page-main"]}>
            <SideNav />
            <main className={page["page-content"]} style={{ backgroundColor: "#BDEAFF" }}>
                <USCollegeRoadmap />
                <Footer />
            </main>
        </div>
    )
}
