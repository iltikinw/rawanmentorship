import React from 'react'
import Link from 'next/link'

import page from '../modules/Page.module.css'
import join from '../modules/Join.module.css'
import blog from '../modules/Blog.module.css'

import SectionHeader from '../sectionheader'
import SubmitWork from './submitwork'
import StarsDark from '../mentors/starsdark'

export default function Publications () {

    const PublicationCard = ({title, author, age, type, date, route}:{title:any, author:any, age:any, type:any, date:any, route:any}) => {
        return (
            <Link href={route} style={{ textDecoration: 'none' }}>
                <div className={blog["publication-card"]}>
                    <div className={blog["header-content"]}>
                        <div className={blog["header-h2"]}>
                            {title}
                            {title.toLowerCase().includes('achilirim') && <div><br/></div>}
                        </div>
                        <div className={blog["header-paragraph"]}>
                            {author} - {age}
                        </div>
                    </div>
                    <div className={blog["bottom-content"]}>
                        <div className={blog["split-info"]}>
                            <div className={blog["bottom-paragraph"]}>
                                {type}
                            </div>
                            <div className={blog["bottom-vline"]}/>
                            <div className={blog["bottom-paragraph"]}>
                                {date}
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        )
    }

    return (
        <div className={join["page-section-top"]}>
            <SectionHeader
                header="our publications"
            />
            <div className={`${page["section-paragraph-centered"]} ${page["section-paragraph"]}`}>
                See the pieces of writing and artwork created by our amazingly talented mentees!
            </div>
            <StarsDark />
            <div className={blog["publication-card-grid"]}>
                <div className={blog["publication-card-row"]}>
                    <PublicationCard 
                        title = "Being the Blue Sister"
                        author = "jawhar yasin"
                        age = "17"
                        type = "Poem"
                        date = "April 9, 2024"
                        route = "/blog/beingthebluesister"
                    />
                    <PublicationCard 
                        title = "Achilirim"
                        author = "qadria yasin"
                        age = "15"
                        type = "Art Piece"
                        date = "April 16, 2024"
                        route = "/blog/achilirim"
                    />
                </div>
            </div>
            <SubmitWork />
        </div>
    )
}
