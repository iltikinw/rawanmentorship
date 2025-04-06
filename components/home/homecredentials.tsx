import React from 'react'

import SectionHeader from '../sectionheader'
import SectionParagraph from '../sectionparagraph'

import pagestyles from '../modules/Page.module.css'

import schoolLogoStar from '../../public/school-logo-star.svg'
import harvardLogo from '../../public/harvard-logo.png'
import cmuLogo from '../../public/cmu-logo.png'
import cornellLogo from '../../public/cornell-logo.png'
import mitLogo from '../../public/mit-logo.png'
import riceLogo from '../../public/rice-logo.png'

export default function HomeCredentials() {
    return (
        <div className={pagestyles["page-section"]}>
            <SectionHeader
                header="our credentials"
            />
            <SectionParagraph
                paragraph="Rawan has a high-powered team passionate about helping talented Uyghur youth realize the fullest extent of their capabilities."
            />
            <div className={pagestyles["schools"]}>
                <div className={pagestyles["h2"]}>
                    Our mentors come from places like...
                </div>
                <div className={pagestyles["school-logos"]}>
                    <div className={pagestyles["school-logo"]}>
                        <img className={pagestyles["star-background"]} alt="Star" src={schoolLogoStar.src}/>
                        <img className={pagestyles["harvard-logo"]} alt="Harvard Logo" src={harvardLogo.src}/>
                    </div>
                    <div className={pagestyles["school-logo"]}>
                        <img className={pagestyles["star-background"]} alt="Star" src={schoolLogoStar.src}/>
                        <img className={pagestyles["cornell-logo"]} alt="Cornell Logo" src={cornellLogo.src}/>
                    </div>
                    <div className={pagestyles["school-logo"]}>
                        <img className={pagestyles["star-background"]} alt="Star" src={schoolLogoStar.src}/>
                        <img className={pagestyles["cmu-logo"]} alt="Carnegie Mellon Logo" src={cmuLogo.src}/>
                    </div>
                    <div className={pagestyles["school-logo"]}>
                        <img className={pagestyles["star-background"]} alt="Star" src={schoolLogoStar.src}/>
                        <img className={pagestyles["mit-logo"]} alt="MIT Logo" src={mitLogo.src}/>
                    </div>
                    <div className={pagestyles["school-logo"]}>
                        <img className={pagestyles["star-background"]} alt="Star" src={schoolLogoStar.src}/>
                        <img className={pagestyles["rice-logo"]} alt="Rice Logo" src={riceLogo.src}/>
                    </div>
                </div>
            </div>
        </div>
    )
}
