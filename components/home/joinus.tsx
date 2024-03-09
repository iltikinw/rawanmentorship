import React from 'react'
import Link from 'next/link'

import pagestyles from '../modules/Page.module.css'

import SectionHeader from '../sectionheader'
import SectionParagraph from '../sectionparagraph'

export default function HomeJoinUs() {

    const CrescentButton = ({ text, route }:{ text:any, route:any }) => {
        return (
            <Link href={route}>
                <div className={pagestyles["crescent-button"]}>
                    <div className={pagestyles["crescent"]}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="340" height="322" viewBox="0 0 340 322" fill="none">
                            <g filter="url(#filter0_d_287_165)">
                                <path d="M317.158 156.579C317.158 243.055 247.055 313.158 160.579 313.158C74.1028 313.158 4 243.055 4 156.579C4 70.1028 74.1028 0 160.579 0C247.055 0 317.158 70.1028 317.158 156.579Z" fill="#E3F5FF"/>
                                <path d="M335.579 127.105C335.579 195.269 276.198 250.526 202.947 250.526C129.697 250.526 70.3158 195.269 70.3158 127.105C70.3158 58.9417 129.697 3.68421 202.947 3.68421C276.198 3.68421 335.579 58.9417 335.579 127.105Z" fill="#AAE0FF"/>
                                <path d="M264.539 47.2909C264.978 43.3076 270.15 42.0179 271.959 45.441L287.412 74.6931C288.218 76.219 289.931 76.9704 291.636 76.5455L323.142 68.6901C326.849 67.7657 329.327 72.1324 326.81 75.1539L304.679 101.714C303.578 103.035 303.357 104.874 304.123 106.326L319.875 136.142C321.664 139.527 318.023 143.518 314.593 141.932L285.947 128.69C284.352 127.953 282.413 128.437 281.22 129.869L259.781 155.598C257.214 158.679 252.483 156.776 252.917 152.836L256.738 118.14C256.924 116.451 256.072 114.88 254.601 114.2L225.03 100.531C221.665 98.9755 222.381 93.8126 226.089 92.8882L257.595 85.0328C259.299 84.6079 260.595 83.1062 260.791 81.3305L264.539 47.2909Z" fill="#E3F5FF"/>
                            </g>
                            <defs>
                                <filter id="filter0_d_287_165" x="0" y="0" width="339.579" height="321.158" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                                    <feOffset dy="4"/>
                                    <feGaussianBlur stdDeviation="2"/>
                                    <feComposite in2="hardAlpha" operator="out"/>
                                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_287_165"/>
                                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_287_165" result="shape"/>
                                </filter>
                            </defs>
                        </svg>
                    </div>
                    <div className={pagestyles["crescent-button-text"]}>
                        {text}
                    </div>
                </div>
            </Link>
        )
    }

    return (
        <div className={`${pagestyles["page-section"]} ${pagestyles["page-section-darker"]}`}>
            <SectionHeader
                header="interested? join us!"
            />
            <SectionParagraph
                paragraph="We’re constantly looking for new mentors and mentees alike, and we have robust organizational resources to support you."
            />
            <div className={pagestyles["crescent-buttons"]}>
                <CrescentButton
                    text ="Mentees click here!"
                    route="/join#Become a mentee!"
                />
                <div className={pagestyles["vline"]}/>
                <CrescentButton
                    text="Mentors click here!"
                    route="/join#Become a mentor!"
                />
            </div>
        </div>
    )
}
