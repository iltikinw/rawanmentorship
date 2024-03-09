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
                    content1="Lacus sed viverra tellus in hac habitasse platea dictumst. Tellus pellentesque eu tincidunt tortor aliquam nulla facilisi. Facilisi cras fermentum odio eu feugiat."
                    content2="Convallis convallis tellus id interdum. Vulputate odio ut enim blandit volutpat maecenas. Varius sit amet mattis vulputate enim nulla aliquet. Id venenatis a condimentum vitae sapien pellentesque habitant morbi tristique."
                />
            </div>
            <div className={page["support-bg"]}>
                <svg xmlns="http://www.w3.org/2000/svg" width="1070" height="908" viewBox="0 0 1070 908" fill="none">
                    <path d="M0 292.633C117.293 115.831 313.169 0 535 0C756.831 0 952.707 115.831 1070 292.633V908H0V292.633Z" fill="#007EA7"/>
                </svg>
            </div>
        </div>
    )
}