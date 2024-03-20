import React from 'react';

import page from '../../components/modules/Page.module.css'
import join from '../../components/modules/Join.module.css'

import JoinRawan from '@/components/join/joinrawan'
import Feedback from '@/components/join/feedback'
import Footer from '@/components/footer'

export const metadata = {
    title: 'Join Rawan Mentorship',
    description: 'Rawan Mentorship aims to foster academic and professional excellence among Uyghur youth.'
}

export default function Page() {
    return (
        <main className={join["page-content"]}>
            <JoinRawan />
            <Feedback />
            <Footer />
        </main>
    )
}
