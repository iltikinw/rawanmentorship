import React from 'react'

import page from '../modules/Page.module.css'
import join from '../modules/Join.module.css'
import support from '../modules/Support.module.css'

import SectionHeader from '../about/sectionheader'
import SectionParagraph from '../about/sectionparagraph'
import DonateForm from './donateform'

export default function QuickDonate () {
    return (
        <div className={`${support["quick-donate"]} ${page["page-section-dark"]} ${page["page-section"]}`}>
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
                    Rawan Mentorship is temporarily part of United Uyghur Youth, a 501(c)(3) not-for-profit organization. As no goods or services are provided to you in return for your charitable contribution, the entire amount of your contribution is tax deductible to the full extent allowed by law.
                </div>
                <div className={support["legal-paragraph"]}>
                    United Uyghur Youth’s tax ID is 87-1359787.
                </div>
            </div>
        </div>
    )
}
