import React from 'react';

import pagestyles from '../../../components/modules/Page.module.css'

import MentorProfiles from '../../../components/mentors/mentorprofiles';
import Footer from '@/components/footer'

export default function Page() {
    return (
        <main className={pagestyles["page-content"]}>
             <MentorProfiles />
            <Footer />
        </main>
    )
}
