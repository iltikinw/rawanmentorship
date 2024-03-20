import React from 'react'
import Link from 'next/link'

import page from '../modules/Page.module.css'
import about from '../modules/About.module.css'
import join from '../modules/Join.module.css'

import SectionHeader from '../sectionheader'
import StarsDark from '../mentors/starsdark'

export default function Feedback () {
    return (
        <div className={join["page-section"]}>
            <div className={join["heading-text"]}>
                <SectionHeader
                    header="have feedback?"
                />
                <div className={`${page["section-paragraph-centered"]} ${page["section-paragraph"]}`}>
                    We’d love to hear your thoughts on our initiatives and programs! Please feel free to reach out via our feedback form below.
                </div>
            </div>
            <Link href="https://forms.gle/nsT71i5Lbqxumi3N8" style={{ textDecoration: 'none' }}>
                <div className={about["button"]}>
                    <div className={about["button-text"]}>
                        rawan feedback form
                    </div>
                </div>
            </Link>
            <StarsDark />
        </div>
    )
}