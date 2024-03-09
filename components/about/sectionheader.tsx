import React from 'react';

import pagestyles from '../modules/About.module.css'

export default function SectionHeader({ header }:{ header:any }) {
    return (
        <div className={pagestyles["section-header"]}>
            <b className={pagestyles["section-header-text"]}>
                {header}
            </b>
        </div>
    )
}