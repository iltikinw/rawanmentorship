import React from 'react';

import pagestyles from '../modules/Page.module.css'

export default function HomeHero() {
    return (
        <div className={pagestyles["home-hero"]}>
            <header className={pagestyles["home-header"]}>
                Strength can defeat one,
                knowledge, one thousand. 
            </header>
            <header className={`${pagestyles["home-header"]} ${pagestyles["header-light"]}`}>
                Biliki küchlük birni yënger, bilimi küchlük mingni.
            </header>
            <header className={pagestyles["home-subheader"]}>
                Uyghur Proverb
            </header>
        </div>
    )
}