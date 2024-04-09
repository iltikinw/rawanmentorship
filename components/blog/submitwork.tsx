import React from 'react'
import Link from 'next/link'

import blog from '../modules/Blog.module.css'
import about from '../modules/About.module.css'

export default function SubmitWork() {
    return (
        <div className={blog["submit-work"]}>
            <div className={blog["submit-text"]}>
                <div className={blog["submit-text-h2"]}>
                    Want to be published?
                </div>
                <div className={blog["submit-text-paragraph"]}>
                    Through our online publication, we hope to shine a light on emerging Uyghur creatives through featuring their work, whether that be writing, artwork, or other kinds of pieces. Submit your work today!
                </div>
            </div>
            <Link href="https://forms.gle/R3KffEHVt2cLdTMs6" style={{ textDecoration: 'none' }}>
                <div className={about["button"]}>
                    <div className={about["button-text"]}>
                        creative submissions form
                    </div>
                </div>
            </Link>
        </div>
    )
}
