import React from 'react'

import page from '../modules/Page.module.css'
import join from '../modules/Join.module.css'

import SectionHeader from '../about/sectionheader'
import StarsLight from '../about/starslight'

export default function Support() {
    
    const InfoBlock = ({ header, content1, content2 }:{ header:any, content1:string, content2:string }) => {
        return (
            <div className={`${page["info-block-center"]} ${page["info-block-rotate-r"]} ${page["info-block"]}`}>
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
            </div>
        )
    }

    return (
        <div className={join["support-full"]}>
            <div className={join["support-block"]}>
                <SectionHeader
                    header="support rawan"
                />
                <StarsLight />
                <InfoBlock
                    header="Your contribution matters."
                    content1="The prosperity of the Uyghur future lies in our hands. Be a part of the change and choose to donate to rawan today. Remember, it takes raindrops to fill a lake."
                    content2="Your generosity will plant seeds of inspiration and growth, cultivating a garden where future Uyghur leaders will flourish. Join us in our journey of empowerment, legacy, and excellence, where your contribution becomes the cornerstone of dreams and the harbinger of a brighter Uyghur future."
                />
            </div>
            <div className={join["support-bg"]} aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="1070" height="908" viewBox="0 0 1070 908" fill="none">
                    <path d="M0 292.633C117.293 115.831 313.169 0 535 0C756.831 0 952.707 115.831 1070 292.633V908H0V292.633Z" fill="#007EA7"/>
                </svg>
            </div>
        </div>
    )
}
