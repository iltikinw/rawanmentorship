import React from 'react';

import page from '../../components/modules/Page.module.css'
import join from '../../components/modules/Join.module.css'
import blog from '../../components/modules/Blog.module.css'

import Publications from '@/components/blog/publications'
import Resources from '@/components/blog/resources'
import Footer from '@/components/footer'
import SideNav from '@/components/sidenav'

export const metadata = {
    title: 'Join Rawan Mentorship',
    description: 'Rawan Mentorship aims to foster academic and professional excellence among Uyghur youth.'
}

export default function Page() {
    return (
        <div className={page["page-main"]}>
            <SideNav />
            <main className={blog["page-content"]}>
                <Resources />
                <Publications />
                <Footer />
            </main>
        </div>
    )
}
