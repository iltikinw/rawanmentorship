import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

import pagestyles from './modules/Page.module.css'

import igLogo from '../public/instagram.svg'
import mailLogo from '../public/mail.svg'

export default function Footer() {
    return (
        <div className={pagestyles["footer"]}>
            <div className={pagestyles["footer-top-content"]}>
                <div className={pagestyles["footer-text"]}>
                    Rawan weaves a tapestry of guidance and heritage—nurturing today&apos;s Uyghur youth into tomorrow&apos;s leaders through the wisdom of mentorship.
                </div>
                <div className={pagestyles["footer-items"]}>
                    <div className={pagestyles["footer-mini-paragraph"]}>
                        Let’s get in touch!
                    </div>
                    <div className={pagestyles["footer-insta-icon"]}>
                        <Link href="https://www.instagram.com/rawanmentorship/">
                            <Image style={{ width: '100%', height: 'auto' }} src={igLogo} alt="Instagram Logo" />
                        </Link>
                    </div>
                    <div className={pagestyles["footer-mail-icon"]}>
                        <Link href="mailto:contact@rawanmentorship.org">
                            <Image style={{ width: '100%', height: 'auto' }} src={mailLogo} alt="Email Logo" />
                        </Link>
                    </div>
                </div>
            </div>
            <div className={pagestyles["footer-bottom-content"]}>
                <div className={pagestyles["footer-hline"]}/>
                <div className={pagestyles["footer-content-columns"]}>
                    <div className={pagestyles["footer-left-links"]}>
                        <Link className={pagestyles["footer-link-text"]} href="">
                            Privacy Policy
                        </Link>
                        <div className={pagestyles["footer-vline"]}/>
                        <Link className={pagestyles["footer-link-text"]} href="">
                            Terms and Conditions
                        </Link>
                        <div className={pagestyles["footer-vline"]}/>
                        <Link className={pagestyles["footer-link-text"]} href="https://docs.google.com/document/d/1BBY_7TYqLaSbKnpA4B5QdZGm1NnQCAGy3JM0c2Itxa0/edit?usp=sharing">
                            Mentorship Agreement
                        </Link>
                    </div>
                    <div className={pagestyles["footer-link-text"]}>
                        Made with ❤️ in the USA © 2024 Rawan Mentorship
                    </div>
                </div>
            </div>
        </div>
    )
}
