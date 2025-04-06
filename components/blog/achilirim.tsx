import React from 'react'
import Image from 'next/image'

import blog from '../modules/Blog.module.css'
import join from '../modules/Join.module.css'

import SubmitWork from '@/components/blog/submitwork'

export default function BeingTheBlueSister() {
    return (
        <div className={join["page-section-top"]} style={{backgroundColor: '#BDEAFF'}}>
            <div className={blog["poem"]}>
                <div className={blog["title-author"]}>
                    <div className={blog["title"]}>
                        Achilirim
                    </div>
                    <div className={blog["author"]}>
                        <div className={blog["author-bold"]}>
                            Author:
                        </div>
                        <div className={blog["author-name"]}>
                            Qadria Yasin
                        </div>
                    </div>
                </div>
                <div className={blog["content"]}>
                    <Image 
                        src="/achilirim.png" 
                        alt="Achilirim artwork by Qadria Yasin" 
                        className={blog["artwork"]}
                        width={800}
                        height={600}
                    />
                    <p className={blog["paragraph"]}>
                        <strong>Artist&apos;s Statement:</strong>
                    </p>
                    <p className={blog["paragraph"]}>
                        Jawhar and I visited Kawsar, our oldest sister, for a Nowruz celebration. I remember that night being magical, watching my sisters dancing with the biggest smiles. <br />
                        <br /> Being from the middle of nowhere Texas, I felt disconnected from my identity; my surroundings held me away from other Uyghurs and our culture. <br />
                        <br /> At Nowruz, that disconnect was bridged; I felt like I was Uyghur again. Seeing my sisters dance made me realize the beauty in our culture and how I must try my best to preserve it. Even now, the memory of their smiles and laughter lingers in my head, inspiring me to carry on this memory and draw it. I wanted to capture the moment; the happiness my sisters had on their faces as they danced and spun in their fluttering etles dresses would live on forever. My sisters, Kawsar and Jawhar, mean so much to me. Every time I&apos;m around them, I finally feel Uyghur.
                    </p>
                </div>
            </div>
            <SubmitWork />
        </div>
    )
}