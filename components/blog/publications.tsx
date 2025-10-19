import React from 'react'
import page from '../modules/Page.module.css'
import join from '../modules/Join.module.css'
import blog from '../modules/Blog.module.css'

import SectionHeader from '../sectionheader'
import SubmitWork from './submitwork'
import StarsDark from '../mentors/starsdark'
import PublicationCard from './publicationcard'

const publications = [
    {
        title: 'Being the Blue Sister',
        author: 'jawhar yasin',
        age: '17',
        type: 'Poem',
        date: 'April 9, 2024',
        route: '/blog/beingthebluesister'
    },
    {
        title: 'Achilirim',
        author: 'qadria yasin',
        age: '15',
        type: 'Art Piece',
        date: 'April 16, 2024',
        route: '/blog/achilirim'
    }
]

const chunkIntoRows = <T,>(items: T[], chunkSize: number) => {
    const rows: T[][] = []
    for (let i = 0; i < items.length; i += chunkSize) {
        rows.push(items.slice(i, i + chunkSize))
    }
    return rows
}

export default function Publications () {
    const publicationRows = chunkIntoRows(publications, 2)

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
                {publicationRows.map((row, rowIndex) => (
                    <div className={blog["publication-card-row"]} key={`publication-row-${rowIndex}`}>
                        {row.map((item) => (
                            <PublicationCard key={item.route} {...item} />
                        ))}
                    </div>
                ))}
            </div>
            <SubmitWork />
        </div>
    )
}
