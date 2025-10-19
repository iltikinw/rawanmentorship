import React from 'react';
import Image from 'next/image';

import SectionHeader from '../sectionheader'

import pagestyles from '../modules/Page.module.css'

import tapeDown from '../../public/tape-down.png'
import tapeUp   from '../../public/tape-up.png'

export default function HomeAbout() {

    const InfoBlock = ({ header, content, rotateDir }:{ header:any, content:any, rotateDir:any }) => {
        return (
            <div className={`${rotateDir ? pagestyles[rotateDir] : ''} ${pagestyles["info-block"]}`}>
                <div className={pagestyles["info-block-header"]}>
                    <b className={pagestyles["info-block-header-text"]}>
                        {header}
                    </b>
                </div>
                <div className={pagestyles["info-block-content"]}>
                    <div className={pagestyles["info-block-content-text"]}>
                        {content}
                    </div>
                </div>
            </div>
        )
    }

    const InfoBlockLong = ({ header1, content1, header2, content2, header3, content3 }:{ header1:any, content1:any, header2:any, content2:any, header3:any, content3:any }) => {
        return (
            <div className={pagestyles["info-block"]}>
                <div className={pagestyles["info-block-item"]}>
                    <div className={pagestyles["info-block-header"]}>
                        <b className={pagestyles["info-block-header-text"]}>
                            {header1}
                        </b>
                    </div>
                    <div className={pagestyles["info-block-content"]}>
                        <div className={pagestyles["info-block-content-text"]}>
                            {content1}
                        </div>
                    </div>
                </div>
                <div className={pagestyles["info-block-item"]}>
                    <div className={pagestyles["info-block-header"]}>
                        <b className={pagestyles["info-block-header-text"]}>
                            {header2}
                        </b>
                    </div>
                    <div className={pagestyles["info-block-content"]}>
                        <div className={pagestyles["info-block-content-text"]}>
                            {content2}
                        </div>
                    </div>
                </div>
                <div className={pagestyles["info-block-item"]}>
                    <div className={pagestyles["info-block-header"]}>
                        <b className={pagestyles["info-block-header-text"]}>
                            {header3}
                        </b>
                    </div>
                    <div className={pagestyles["info-block-content"]}>
                        <div className={pagestyles["info-block-content-text"]}>
                            {content3}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className={pagestyles["page-section"]}>
            <SectionHeader
                header="about rawan mentorship"
            />
            <div className={pagestyles["info-blocks"]}>
                <div className={pagestyles["info-column-left"]}>
                    <InfoBlock
                        header="Our Mission"
                        content="Cultural and generational barriers of living in exile create disparities in Uyghur youth which may hinder access to resources and knowledge necessary for success. Our goal is to help bridge these gaps in resources, networks, and opportunities."
                        rotateDir="info-block-rotate-r"
                    />
                    <div className={pagestyles["info-block-tape"]}>
                        <Image className={pagestyles["tape-down"]} alt="" src={tapeDown} />
                        <InfoBlockLong
                            header1="Workshops"
                            content1="Webinars and events focused on academic concerns"

                            header2="1-on-1 Mentoring"
                            content2="Selected mentees are paired with mentors based on academic & personal interests to personally guide them"
                            
                            header3="Exclusive Resources"
                            content3="Past essays, resume examples and templates, internship guidance, and more"
                        />
                        <Image className={pagestyles["tape-up"]} alt="" src={tapeUp} />
                    </div>
                </div>
                <div className={pagestyles["info-column-right"]}>
                    <InfoBlock
                        header="What We Do"
                        content="Rawan aims to to empower Uyghur youth through mentorship, connecting them with successful Uyghur mentors who provide guidance, share cultural wisdom, and inspire educational and professional excellence, fostering a strong, supportive community that nurtures future leaders and preserves the rich heritage of the Uyghur people."
                        rotateDir="info-block-rotate-l"
                    />
                    <div className={pagestyles["about-arrow"]}>
                        <div className={pagestyles["arrow-wrapper"]}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="257" height="290" viewBox="0 0 257 290" fill="none">
                                <path d="M171.434 5.67212C239.294 5.67212 265.408 108.496 245.242 160.928C210.171 252.112 103.063 269.055 17 269.055M29.3303 252.672C27.3563 252.852 24.6659 255.487 23.1092 256.508C18.5883 259.473 13.9837 262.371 9.71286 265.692C8.96894 266.271 4.47053 269.712 5.05165 269.519M5.2168 271.17C8.27053 271.564 11.9717 274.806 14.5117 276.364C17.6515 278.289 20.9278 280.127 23.9717 282.199C24.887 282.822 27.5402 283.611 28.009 284.548" stroke="#003249" strokeWidth="10" strokeLinecap="round"/>
                            </svg>
                        </div>
                        <div className={pagestyles["about-arrow-text"]}>
                            <div className={pagestyles["about-arrow-text-content"]}>
                                What does mentorship look like at Rawan?
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
