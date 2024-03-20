import React from 'react'

import page from '../modules/Page.module.css'
import join from '../modules/Join.module.css'
import support from '../modules/Support.module.css'

import SectionHeader from '../about/sectionheader'
import SectionParagraph from '../about/sectionparagraph'
import DonateForm from './donateform'

export default function QuickDonate () {
    return (
        <div className={`${page["page-section-dark"]} ${page["page-section"]}`}>
            <div className={join["heading-text"]} style={{ background: 'none' }}>
                <SectionHeader
                    header="quick donate"
                />
                <SectionParagraph
                    paragraph="Easily support our initiatives online via credit card or Apple Pay below."
                />
            </div>
            <DonateForm />
            <div className={support["legal"]}>
                <div className={support["legal-paragraph"]}>
                    
                </div>
                <div className={support["legal-paragraph"]}>
                    
                </div>
            </div>
        </div>
    )
}