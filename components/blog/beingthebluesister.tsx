import React from 'react'

import blog from '../modules/Blog.module.css'
import join from '../modules/Join.module.css'

import SubmitWork from '@/components/blog/submitwork'

export default function BeingTheBlueSister() {
    return (
        <div className={join["page-section-top"]} style={{backgroundColor: '#BDEAFF'}}>
            <div className={blog["poem"]}>
                <div className={blog["title-author"]}>
                    <div className={blog["title"]}>
                        Being the Blue Sister
                    </div>
                    <div className={blog["author"]}>
                        <div className={blog["author-bold"]}>
                            Author:
                        </div>
                        <div className={blog["author-name"]}>
                            Jawhar Yasin
                        </div>
                    </div>
                </div>
                <div className={blog["content"]}>
                    <p className={blog["paragraph"]}>
                        Years ago, I was assigned to be the blue sister<br />
                        Qadria was pink, Kawsar was purple.<br />
                        Our colors were our possessions.<br />
                        I had the blue bedsheets, the blue cups.<br />
                        Why did I feel such belonging?
                    </p>
                    <p className={blog["paragraph"]}>
                        My parents never talked to us about East Turkistan growing up<br />
                        they struggled to survive instead<br />
                        lived in a single bedroom apartment<br />
                        &ldquo;I&rsquo;m sorry we couldn&rsquo;t raise you well, balam*&rdquo; my mom still says<br />
                        working several jobs<br />
                        raising multiple kids<br />
                        being away from weten*
                    </p>
                    <p className={blog["paragraph"]}>
                        They were scared we wouldn&rsquo;t fit in<br />
                        We wouldn&rsquo;t understand<br />
                        As American born girls, we needed to conform<br />
                        My name became &ldquo;Jahar&rdquo; not Jawhar<br />
                        The girl who would avoid the sun<br />
                        in hopes to not become any darker than she already was<br />
                        The girl who ducked her head in shame<br />
                        everytime the class roll came down to her name
                    </p>
                    <p className={blog["paragraph"]}>
                        I am an American born, Uyghur girl<br />
                        never been to the motherland<br />
                        Instead, I have bluebonnets and the star spangled banner flowing through my veins<br />
                        My voice lets out a &ldquo;y&rsquo;all&rdquo; <br />
                        and a &ldquo;bless your heart&rdquo; <br />
                        but I still long <br />
                        for the motherland
                    </p>
                    <p className={blog["paragraph"]}>
                        My room remains in its &ldquo;blue sister&rdquo; state<br />
                        from my desk light to pictures on the wall<br />
                        but to me now, <br />
                        the color means so much more
                    </p>
                    <p className={blog["paragraph"]}>
                        Blue is the color of our flag<br />
                        the K&ouml;kbayraq<br />
                        with the moon and star<br />
                        fallen from the sky and onto our flag<br />
                        representing our Turkic roots and our defiant nation<br />
                        the resilience of our people<br />
                        flowing in the wind<br />
                        along with the calls and cries <br />
                        fighting for a free East Turkistan
                    </p>
                    <p className={blog["paragraph"]}>
                        Blue means freedom<br />
                        Blue means strength<br />
                        The blue that unites Uyghurs across the world<br />
                        The blue that will continue to inspire me
                    </p>
                    <p className={blog["paragraph"]}>
                        I am a blue sister<br />
                        We will continue to fight <br />
                        so one day<br />
                        Uyghurs can come back to a free motherland
                    </p>
                    <p className={blog["paragraph"]}>
                        *Balam- my child<br />
                        *Weten- motherland
                    </p>
                </div>
            </div>
            <SubmitWork />
        </div>
    )
}