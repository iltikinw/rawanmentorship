import React from 'react';

import pagestyles from './modules/Page.module.css'

export default function SectionParagraph({ paragraph }:{ paragraph:any }) {
    return (
        <div className={pagestyles["section-paragraph"]}>
            {paragraph}
        </div>
    )
}