import React from 'react'
import Link from 'next/link'

import page from '../modules/Page.module.css'
import about from '../modules/About.module.css'

import SectionHeader from '../about/sectionheader'
import StarsLight from '../about/starslight'

export default function PrivacyStatement() {

    const InfoBlock = ({ header, content1, content2 }:{ header:any, content1:string, content2:string }) => {
        return (
            <div className={`${page["info-block-center"]} ${page["info-block-rotate-l"]} ${page["info-block"]}`}>
                <div className={page["info-block-text-content"]}>
                    <div className={page["info-block-header"]}>
                        <b className={page["info-block-header-text"]}>
                            {header}
                        </b>
                    </div>
                    <div className={page["info-block-content"]}>
                        <div className={page["info-block-content-text"]}>
                            {content1}
                        </div>
                        <div className={page["info-block-content-text"]}>
                            {content2}
                        </div>
                    </div>
                </div>
                <Link href="https://docs.google.com/document/d/1BBY_7TYqLaSbKnpA4B5QdZGm1NnQCAGy3JM0c2Itxa0/edit?usp=sharing" style={{ textDecoration: 'none' }}>
                    <div className={about["button"]}>
                        <div className={about["button-text"]}>
                            mentorship agreement
                        </div>
                    </div>
                </Link>
            </div>
        )
    }

    return (
        <div className={`${page["page-section-centered"]} ${page["page-section-dark"]} ${page["page-section"]}`}>
            <SectionHeader
                header="our privacy statement"
            />
            <InfoBlock
                header="We prioritize safety above all."
                content1="At Rawan Mentorship, we highly value the safety and security of not only our mentors but also our mentees. We aim to foster a comfortable environment in order to produce utmost efficiency and success with the work we do."
                content2="All mentors and mentees are required to sign a privacy contract before the start of their sessions together to ensure the well being of both parties. A copy of the contract can be accessed below."
            />
            <StarsLight />
        </div>
    )
}