import React from 'react';

import pagestyles from '../../components/modules/Page.module.css'

import Support from '@/components/support/support'
import QuickDonate from '@/components/support/quickdonate'
import Footer from '@/components/footer'

export const metadata = {
    title: 'Giving to Rawan Mentorship',
    description: 'Rawan Mentorship aims to foster academic and professional excellence among Uyghur youth.'
}

export default function Page() {
    return (
        <main className={pagestyles["page-content"]} style={{ background: 'linear-gradient(180deg, #BDEAFF 0%, #BDEAFF 19.21%, #007EA7 33.13%)' }}>
            <Support />
            <QuickDonate />
            <Footer />
        </main>
    )
}
