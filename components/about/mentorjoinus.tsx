import React from 'react'
import Link from 'next/link'

import page from '../modules/Page.module.css'
import about from '../modules/About.module.css'

import SectionHeader from '../about/sectionheader'
import StarsLight from '../about/starslight'

export default function MentorJoinUs() {
    
    const CrescentButton = ({ text, route }:{ text:any, route:any }) => {
        return (
            <Link href={route}>
                <div className={page["crescent-button"]}>
                    <div className={page["crescent"]}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="340" height="322" viewBox="0 0 340 322" fill="none">
                            <g filter="url(#filter0_d_303_263)">
                                <path d="M317.158 157.428C317.158 243.904 247.055 314.007 160.579 314.007C74.1028 314.007 4 243.904 4 157.428C4 70.9519 74.1028 0.849121 160.579 0.849121C247.055 0.849121 317.158 70.9519 317.158 157.428Z" fill="#003249"/>
                                <path d="M335.579 127.954C335.579 196.118 276.198 251.375 202.947 251.375C129.697 251.375 70.3158 196.118 70.3158 127.954C70.3158 59.7908 129.697 4.53333 202.947 4.53333C276.198 4.53333 335.579 59.7908 335.579 127.954Z" fill="#007EA7"/>
                                <path d="M264.539 48.14C264.978 44.1567 270.15 42.8671 271.959 46.2901L287.412 75.5422C288.218 77.0681 289.931 77.8195 291.636 77.3946L323.142 69.5393C326.849 68.6148 329.327 72.9815 326.81 76.003L304.679 102.563C303.578 103.884 303.357 105.723 304.123 107.175L319.875 136.991C321.664 140.376 318.023 144.367 314.593 142.781L285.947 129.539C284.352 128.802 282.413 129.286 281.22 130.718L259.781 156.447C257.214 159.528 252.483 157.625 252.917 153.686L256.738 118.989C256.924 117.3 256.072 115.729 254.601 115.049L225.03 101.38C221.665 99.8246 222.381 94.6617 226.089 93.7373L257.595 85.882C259.299 85.4571 260.595 83.9553 260.791 82.1796L264.539 48.14Z" fill="#003249"/>
                            </g>
                            <defs>
                                <filter id="filter0_d_303_263" x="0" y="0.849121" width="339.579" height="321.158" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                                <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                                <feOffset dy="4"/>
                                <feGaussianBlur stdDeviation="2"/>
                                <feComposite in2="hardAlpha" operator="out"/>
                                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_303_263"/>
                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_303_263" result="shape"/>
                                </filter>
                            </defs>
                        </svg>
                    </div>
                    <div className={`${page["crescent-button-text-light"]} ${page["crescent-button-text"]}`}>
                        {text}
                    </div>
                </div>
            </Link>
        )
    }
    
    return (
        <div className={`${page["page-section-centered"]} ${page["page-section-dark"]} ${page["page-section"]}`}>
            <SectionHeader
                header="want to be a mentor?"
            />
            <div className={about["button-columns"]}>
                <div className={page["info-block-text-content"]}>
                    <div className={about["paragraph"]}>
                        We&apos;re constantly looking for hardworking, inspirational people to join our tight-knit team of mentors.
                    </div>
                    <div className={about["paragraph"]}>
                        Reach out today!
                    </div>
                </div>
                <div className={about["button-columns-right"]}>
                    <div className={about["mentor-join-us-vline"]}/>
                    <CrescentButton
                        text="Mentors click here!"
                        route="/join"
                    />
                </div>
            </div>
        </div>
    )
}