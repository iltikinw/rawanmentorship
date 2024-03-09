import React from 'react'
import Link from 'next/link'

import join from '../modules/Join.module.css'

export default function Button ({ type, buttonText, buttonPath }:{ type:any, buttonText:any, buttonPath:any }) {
    return (
        <Link href={buttonPath} style={{ textDecoration: 'none' }}>
            <div className={join[type]}>
                <div className={join[`${type}-text`]}>
                    {buttonText}
                </div>
            </div>
        </Link>
    )
}
