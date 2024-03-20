import React from 'react';

import pagestyles from '../../components/modules/Page.module.css'

import MeetTeam from '@/components/about/meetteam'
import PrivacyStatement from '@/components/about/privacystatement'
import MentorJoinUs from '@/components/about/mentorjoinus'
import Footer from '@/components/footer'

export const metadata = {
    title: 'About Rawan Mentorship',
    description: 'Rawan Mentorship aims to foster academic and professional excellence among Uyghur youth.'
}

export default function Page() {
    return (
        <main className={pagestyles["page-content"]}>
            <MeetTeam />
            <PrivacyStatement />
            <MentorJoinUs />
            <Footer />
        </main>
    )
}
