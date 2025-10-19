import React from 'react'

import blog from '../modules/Blog.module.css'
import join from '../modules/Join.module.css'

import SubmitWork from '@/components/blog/submitwork'

export default function USCollegeRoadmap () {
    return (
        <div className={join["page-section-top"]} style={{ backgroundColor: '#BDEAFF' }}>
            <div className={blog["poem"]}>
                <div className={blog["title-author"]}>
                    <div className={blog["title"]}>
                        US College Application Roadmap
                    </div>
                    <div className={blog["author"]}>
                        <div className={blog["author-bold"]}>
                            Author:
                        </div>
                        <div className={blog["author-name"]}>
                            Rawan Mentorship Team
                        </div>
                    </div>
                </div>
                <div className={blog["content"]}>
                    <p className={blog["paragraph"]}>
                        Planning a successful US college application starts early. Aim to map out your process at least two years before you hope to begin university (ideally during 10th or 11th grade). Students beginning in 12th grade can still build a strong application, but the timeline will be compressed and requires focused weekly planning.
                    </p>
                    <p className={blog["paragraph"]}>
                        Most fall-intake application cycles open in August or September. Knowing the major deadlines keeps you on track:
                    </p>
                    <ul className={blog["paragraph-list"]}>
                        <li><strong>Early Action / Early Decision:</strong> November 1 - November 15</li>
                        <li><strong>Regular Decision:</strong> January 1 - January 15</li>
                    </ul>
                    <p className={blog["paragraph"]}>
                        You will compete with applicants from around the world; over 1.1 million international students currently study in the United States. Stand out by demonstrating consistent academic strength and showing that you challenged yourself across all four years of high school.
                    </p>
                    <p className={blog["paragraph"]}>
                        <strong>Academic Planning:</strong> Universities usually convert grades on their own, but some may ask for an official English translation and grading scale if your school does not provide one. Partner with your counselor or school leadership early so documents are ready when you need them.
                    </p>
                    <p className={blog["paragraph"]}>
                        <strong>Recommended advanced coursework:</strong>
                    </p>
                    <ul className={blog["paragraph-list"]}>
                        <li>AP classes where available (there are 49 course options)</li>
                        <li>Advanced science and math electives</li>
                        <li>International curricula such as IB Diploma or A-Levels</li>
                    </ul>
                    <p className={blog["paragraph"]}>
                        <strong>Learning beyond the classroom:</strong> Summer programs, online institutes, research internships, and STEM Olympiad camps signal initiative. Many universities hire high school students to support research or offer programs specifically for secondary students.
                    </p>
                    <p className={blog["paragraph"]}>
                        <strong>Standardized testing strategy:</strong> Although many institutions remain test-optional, competitive scores can strengthen your profile.
                    </p>
                    <ul className={blog["paragraph-list"]}>
                        <li><strong>SAT or ACT:</strong> Register early because test centers fill quickly. Target spring of 11th grade and/or fall of 12th grade so you can balance preparation with schoolwork. (At present, fee waivers are generally unavailable for non-US citizens.)</li>
                        <li><strong>English proficiency:</strong> TOEFL iBT, IELTS, or Duolingo English Test. Some schools waive this requirement if your secondary education was in English. Duolingo is widely accepted, costs about $60, can be taken from home, and delivers scores within two days, while TOEFL remains the most widely respected benchmark.</li>
                        <li><strong>Optional boosters:</strong> AP exams and IB scores can reinforce academic readiness when strong.</li>
                    </ul>
                    <p className={blog["paragraph"]}>
                        <strong>Application platforms:</strong> Most colleges use the Common App (up to 20 schools per account), some accept the Coalition App, and others maintain institutional portals (for example MIT or the University of California system). Note which platform each university prefers before you begin.
                    </p>
                    <p className={blog["paragraph"]}>
                        <strong>Core documents to prepare:</strong>
                    </p>
                    <ul className={blog["paragraph-list"]}>
                        <li>Official high school transcripts, including certified English translations if the originals are in another language</li>
                        <li>Predicted grades (especially important for IB or national curricula with forecast grading)</li>
                        <li>Common App personal essay (~650 words) plus school-specific supplements such as &ldquo;Why this college?&rdquo; prompts</li>
                        <li>Two teacher recommendations plus one from a counselor or school official; extracurricular mentors can provide additional context when allowed</li>
                        <li>An activities list or resume highlighting leadership, service, competitions, internships, and creative work</li>
                    </ul>
                    <p className={blog["paragraph"]}>
                        <strong>Financial planning:</strong> Research tuition, housing, and living costs for each institution, and decide whether you will pursue need-based aid, merit scholarships, or both. File required forms, such as the CSS Profile and bank statements, on time and submit translations where necessary. A handful of universities remain need-blind for international students (including Harvard, Yale, Princeton, MIT, Amherst, Dartmouth, Bowdoin, and Brown) and provide full financial aid when demonstrated. Fee waivers for applications are often available; your principal or school official can request them if you provide a draft letter.
                    </p>
                    <p className={blog["paragraph"]}>
                        <strong>Submitting applications:</strong> Finish essays, proofread documents, and ensure all recommendations and test scores are received before each deadline. Understand how Early Decision (ED) and Early Action (EA) differ:
                    </p>
                    <ul className={blog["paragraph-list"]}>
                        <li><strong>Early Decision:</strong> Binding. If admitted, you commit to attend and withdraw other applications. Apply ED only if you have a clear first-choice school and a financial plan that works.</li>
                        <li><strong>Early Action:</strong> Non-binding. You can receive an early decision yet still compare offers through May 1. Some highly selective schools offer Restricted Early Action (REA/SCEA), which limits the other private universities you can apply to early.</li>
                    </ul>
                    <p className={blog["paragraph"]}>
                        <strong>After you submit:</strong> Monitor each application portal and your email for updates. Respond quickly to requests for additional materials, schedule interviews if offered, and begin assembling visa documentation so you are ready when decisions arrive.
                    </p>
                    <p className={blog["paragraph"]}>
                        <strong>If you are accepted:</strong> Formally accept your offer, pay any required deposits, and request your Form I-20 so you can schedule the F-1 visa interview. Embassy appointments can book out months in advance, so secure the earliest slot you can and request an expedited appointment if necessary. Gather financial proof, updated vaccination records, and any other documents listed by your university or local consulate.
                    </p>
                    <p className={blog["paragraph"]}>
                        <strong>Quick checklist:</strong>
                    </p>
                    <ul className={blog["paragraph-list"]}>
                        <li>Build a timeline by 10th or 11th grade and mark every major deadline.</li>
                        <li>Track grades closely and ask teachers for support to keep coursework strong.</li>
                        <li>Register for standardized tests early and plan a study schedule that fits your routine.</li>
                        <li>Create accounts on the application platforms you need and organize required documents in one place.</li>
                        <li>Collect financial statements, scholarship information, and translations in advance.</li>
                        <li>Submit applications on time, then move straight into visa preparation so you can travel smoothly.</li>
                    </ul>
                </div>
            </div>
            <SubmitWork />
        </div>
    )
}
