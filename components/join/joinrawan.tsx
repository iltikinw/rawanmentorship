import React from 'react'
import Link from 'next/link'

import page from '../modules/Page.module.css'
import join from '../modules/Join.module.css'

import SectionHeader from '../sectionheader'
import StarsDark from '../mentors/starsdark'
import Button from './button'

export default function JoinRawan () {

    const TextItem = ({ h, p }:{ h:any, p:any }) => {
        return (
            <div className={join["text-item"]}>
                <div className={join["text-item-heading"]}>
                    {h}
                </div>
                <div className={join["text-item-paragraph"]}>
                    {p}
                </div>
            </div>
        )
    }

    const JoinCard = ({ rotateDir, topColor, bottomColor, buttonType, h1, p1, buttonText, buttonPath, extend, children }:{ rotateDir:any, topColor:any, bottomColor:any, buttonType:any, h1:any, p1:any, buttonText:any, buttonPath:any, extend:any, children:any }) => {
        return (
            <div id={h1} className={join["join-card-content"]} style={{ transform: `rotate(${rotateDir}deg)` }}>
                <div className={join["header-content"]} style={{ background: topColor }}>
                    <div className={join["h2"]}>
                        {h1}
                    </div>
                    <div className={join["paragraph"]}>
                        {p1}
                    </div>
                </div>
                <div className={`${extend ? join[extend] : ''} ${join["bottom-content"]}`} style={{ background: bottomColor }}>
                    {children}
                    <Button
                        type={buttonType}
                        buttonText={buttonText}
                        buttonPath={buttonPath}
                    />
                </div>
            </div>
        )
    }

    return (
        <div className={join["page-section-top"]}>
            <SectionHeader
                header="join rawan mentorship"
            />
            <div className={`${page["section-paragraph-centered"]} ${page["section-paragraph"]}`}>
                Whether as a mentee or a mentor, be a part of our mission towards Uyghur excellence.
            </div>
            <StarsDark />
            <div className={join["join-cards"]}>
                <div className={join["join-card"]}>
                    <JoinCard
                        rotateDir="-1"
                        topColor="#007EA7"
                        bottomColor="#006484"
                        buttonType="button-light"
                        h1="Become a mentee!"
                        p1="Pave your path towards further success and seize the opportunity to expand your academic and professional horizons."
                        buttonText="mentee application"
                        buttonPath="https://forms.gle/WP4jYtKbzeyopTM38"
                        extend=""
                    >
                        <div className={join["text-items"]}>
                            <TextItem
                                h="Who can apply?"
                                p="Our program is for all high schoolers!"
                            />
                            <div className={join["text-item-list"]}>
                                <TextItem
                                    h="What do you offer?"
                                    p="Rawan mentees gain access to exclusive resources and support:"
                                />
                                <ul className={join["text-item-bullets"]}>
                                    <li>Resume templates and examples</li>
                                    <li>College essay examples</li>
                                    <li>Personalized college admissions guidance</li>
                                    <li>1-1 sessions with a personally-matched mentor</li>
                                    <li>Extracurricular & internship workshops</li>
                                </ul>
                            </div>
                            <TextItem
                                h="Does it cost anything?"
                                p="Nope! All of our programs are free."
                            />
                        </div>
                    </JoinCard>
                </div>
                <div className={`${join["join-card-extend"]} ${join["join-card"]}`}>
                <JoinCard
                        rotateDir="1"
                        topColor="#003249"
                        bottomColor="#002130"
                        buttonType="button-dark"
                        h1="Become a mentor!"
                        p1="Help us in building the bridge to a better future for Uyghur-American youth and join a dynamic, close-knit team of volunteers!"
                        buttonText="mentor application"
                        buttonPath="https://forms.gle/u6HYaeXWideECs9L9"
                        extend="bottom-content-extend"
                    >
                        <div className={join["text-items"]}>
                            <TextItem
                                h="What will I do?"
                                p="As a mentor, you’ll have the opportunity to make a personal, direct, and lasting impact on the Uyghur community through contributing your skills, knowledge, and expertise."
                            />
                            <div className={join["text-item-paragraph"]}>
                                You will also be introduced to our vast network of exceptional mentors nationwide. 
                             </div>
                            <TextItem
                                h="Who can apply?"
                                p="University undergraduates and beyond are welcome to join our team!"
                            />
                            <div className={join["text-item-heading"]}>
                                Be a part of the change. Join the Rawan team today.
                             </div>
                        </div>
                    </JoinCard>
                </div>
            </div>
        </div>
    )
}