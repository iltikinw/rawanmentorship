import React from 'react'
import Link from 'next/link'

import blog from '../modules/Blog.module.css'

interface PublicationCardProps {
    title: string
    author: string
    age: string
    type: string
    date: string
    route: string
}

export default function PublicationCard ({ title, author, age, type, date, route }: PublicationCardProps) {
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
