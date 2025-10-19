import React from 'react'

import page from '../modules/Page.module.css'
import join from '../modules/Join.module.css'
import blog from '../modules/Blog.module.css'

import SectionHeader from '../sectionheader'
import StarsDark from '../mentors/starsdark'
import PublicationCard from './publicationcard'

const resources = [
    {
        title: 'US College Application Roadmap',
        author: 'rawan mentorship team',
        age: 'resource guide',
        type: 'Article',
        date: 'October 19, 2025',
        route: '/blog/us-college-roadmap'
    },
    {
        title: 'Applying from Turkey, Central Asia, Australia',
        author: 'rawan mentorship team',
        age: 'resource guide',
        type: 'Article',
        date: 'October 19, 2025',
        route: '/blog/regional-spotlights'
    }
]

const chunkIntoRows = <T,>(items: T[], chunkSize: number) => {
    const rows: T[][] = []
    for (let i = 0; i < items.length; i += chunkSize) {
        rows.push(items.slice(i, i + chunkSize))
    }
    return rows
}

export default function Resources () {
    const resourceRows = chunkIntoRows(resources, 2)

    return (
        <div className={join["page-section-top"]}>
            <SectionHeader
                header="resources"
            />
            <div className={`${page["section-paragraph-centered"]} ${page["section-paragraph"]}`}>
                Explore our guides for international students planning their higher education journeys.
            </div>
            <StarsDark />
            <div className={blog["publication-card-grid"]}>
                {resourceRows.map((row, rowIndex) => (
                    <div className={blog["publication-card-row"]} key={`resource-row-${rowIndex}`}>
                        {row.map((item) => (
                            <PublicationCard key={item.route} {...item} />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    )
}
