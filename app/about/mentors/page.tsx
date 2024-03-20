import React from 'react';

import pagestyles from '../../../components/modules/Page.module.css'

import MentorProfiles from '../../../components/mentors/mentorprofiles';
import Footer from '@/components/footer'
import SideNav from '@/components/sidenav'

export const metadata = {
    title: 'Our Mentors',
    description: 'Rawan Mentorship aims to foster academic and professional excellence among Uyghur youth.'
}

export default function Page() {
    return (
        <div className={pagestyles["page-main"]}>
            <SideNav />
            <main className={pagestyles["page-content"]}>
                <MentorProfiles />
                <Footer />
            </main>
        </div>
    )
}
