import React from "react";
import Link from "next/link";
import Image from "next/image";

import about from "../modules/About.module.css";

import SectionHeader from "../about/sectionheader";
import SectionParagraph from "../about/sectionparagraph";
import StarsLight from "../about/starslight";

import iltikinPic from "../../public/pfp1.jpg";
import kosorPic from "../../public/kosor-pic.png";
import ziloloPic from "../../public/zilolo-pic.png";
import nigaraPic from "../../public/nigara-pic.png";
import mohammadPic from "../../public/mohammad-pic.png";
import michaelPic from "../../public/michael-pic.png";
import alipPic from "../../public/alip-pic.jpeg";
import leilaPic from "../../public/leila-pic.png";
import mardanPic from "../../public/mardan-pic.jpeg";
import jahPic from "../../public/jah.png";
import abdullaPic from "../../public/abdulla-pic.jpg";
import aykutPic from "../../public/aykut-pic.jpg";
import muzartPic from "../../public/muzart-tuman.png";
import devranPic from "../../public/devran-turson.png";
import barnaPic from "../../public/barna-pic.jpg";
// import erikPic from "../../public/erik-pic.png;
import yinaPic from "../../public/yina-pic.jpg";
// import elnurPic from "../../public/elnur-pic.png;
// import nishanPic from "../../public/nishan-pic.png;
import samiraPic from "../../public/samira-pic.jpg";
import sophiaPic from "../../public/sophia-pic.jpg";

export default function MeetTeam() {
  const MentorButton = ({
    imagePath,
    mentorName,
    mentorSchool,
    route,
  }: {
    imagePath: any;
    mentorName: any;
    mentorSchool: any;
    route: any;
  }) => {
    return (
      <div className={about["mentor-button"]}>
        <Link href={route}>
          <div className={about["mentor-graphic"]}>
            <div className={about["mentor-graphic"]}>
              <Image
                className={about["mentor-pic"]}
                alt="Mentor Picture"
                src={imagePath}
                width={200}
                height={200}
              />
            </div>
            <div className={about["moon-and-stars"]}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="84"
                height="83"
                viewBox="0 0 84 83"
                fill="none"
              >
                <g filter="url(#filter0_d_301_256)">
                  <path
                    d="M69.5136 55.3031C69.798 54.7062 69.6699 53.9937 69.2074 53.5312C68.7386 53.0625 68.0261 52.9406 67.4324 53.2219C63.198 55.2312 58.7074 56.25 54.0886 56.25C36.8574 56.25 22.8386 42.2312 22.8386 25C22.8386 20.3812 23.8574 15.8937 25.8636 11.6562C26.148 11.0625 26.0261 10.3469 25.5574 9.88437C25.0917 9.41875 24.3824 9.29687 23.7855 9.575C11.8199 15.2437 4.08862 27.4281 4.08862 40.625C4.08862 59.5781 19.5105 75 38.4636 75C51.6574 75 63.848 67.2687 69.5136 55.3031Z"
                    fill="#AAE0FF"
                  />
                  <path
                    d="M46.2761 15.625C45.4136 15.625 44.7136 16.325 44.7136 17.1875C44.7136 18.05 45.4136 18.75 46.2761 18.75C52.5543 18.75 55.7511 19.4969 57.6699 21.4188C59.5918 23.3375 60.3386 26.5312 60.3386 32.8125C60.3386 33.675 61.0386 34.375 61.9011 34.375C62.7636 34.375 63.4636 33.675 63.4636 32.8125C63.4636 26.5312 64.2105 23.3375 66.1324 21.4188C68.0511 19.4969 71.248 18.75 77.5261 18.75C78.3886 18.75 79.0886 18.05 79.0886 17.1875C79.0886 16.325 78.3886 15.625 77.5261 15.625C71.248 15.625 68.0511 14.8781 66.1324 12.9562C64.2105 11.0375 63.4636 7.84375 63.4636 1.5625C63.4636 0.7 62.7636 0 61.9011 0C61.0386 0 60.3386 0.7 60.3386 1.5625C60.3386 7.84375 59.5918 11.0375 57.6699 12.9562C55.7511 14.8781 52.5543 15.625 46.2761 15.625Z"
                    fill="#AAE0FF"
                  />
                  <path
                    d="M69.7136 29.6875C69.7136 31.8625 69.4761 33.025 68.923 33.5812C68.3636 34.1375 67.2011 34.375 65.0261 34.375C64.1636 34.375 63.4636 35.075 63.4636 35.9375C63.4636 36.8 64.1636 37.5 65.0261 37.5C67.2011 37.5 68.3636 37.7375 68.923 38.2937C69.4761 38.85 69.7136 40.0125 69.7136 42.1875C69.7136 43.05 70.4136 43.75 71.2761 43.75C72.1386 43.75 72.8386 43.05 72.8386 42.1875C72.8386 40.0125 73.0761 38.85 73.6293 38.2937C74.1886 37.7375 75.3511 37.5 77.5261 37.5C78.3886 37.5 79.0886 36.8 79.0886 35.9375C79.0886 35.075 78.3886 34.375 77.5261 34.375C75.3511 34.375 74.1886 34.1375 73.6293 33.5812C73.0761 33.025 72.8386 31.8625 72.8386 29.6875C72.8386 28.825 72.1386 28.125 71.2761 28.125C70.4136 28.125 69.7136 28.825 69.7136 29.6875Z"
                    fill="#AAE0FF"
                  />
                  <path
                    d="M43.0074 32.6656C44.0136 31.6594 45.8668 31.25 49.4011 31.25C50.2636 31.25 50.9636 30.55 50.9636 29.6875C50.9636 28.825 50.2636 28.125 49.4011 28.125C45.8668 28.125 44.0136 27.7156 43.0074 26.7094C42.0011 25.7031 41.5886 23.8469 41.5886 20.3125C41.5886 19.45 40.8886 18.75 40.0261 18.75C39.1636 18.75 38.4636 19.45 38.4636 20.3125C38.4636 23.8469 38.0543 25.7031 37.0449 26.7094C36.0355 27.7156 34.1855 28.125 30.6511 28.125C29.7886 28.125 29.0886 28.825 29.0886 29.6875C29.0886 30.55 29.7886 31.25 30.6511 31.25C34.1855 31.25 36.0386 31.6594 37.0449 32.6656C38.0511 33.6719 38.4636 35.5281 38.4636 39.0625C38.4636 39.925 39.1636 40.625 40.0261 40.625C40.8886 40.625 41.5886 39.925 41.5886 39.0625C41.5886 35.5281 41.998 33.6719 43.0074 32.6656Z"
                    fill="#AAE0FF"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_d_301_256"
                    x="0.088623"
                    y="0"
                    width="83"
                    height="83"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                    />
                    <feBlend
                      mode="normal"
                      in2="BackgroundImageFix"
                      result="effect1_dropShadow_301_256"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect1_dropShadow_301_256"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </Link>
        <div className={about["mentor-title"]}>
          <div className={about["mentor-name"]}>{mentorName}</div>
          <div className={about["mentor-school"]}>{mentorSchool}</div>
        </div>
      </div>
    );
  };

  return (
    <div className={about["meet-team-full"]}>
      <div className={about["meet-team-bg"]}>
        <div className={about["meet-team-bg-vector"]}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100%"
            height="100%"
            viewBox="0 0 1070 1378"
            preserveAspectRatio="xMidYMin slice"
            fill="none"
          >
            <path
              d="M0 292.633C117.293 115.831 313.169 0 535 0C756.831 0 952.707 115.831 1070 292.633V1378H0V292.633Z"
              fill="#007EA7"
            />
          </svg>
        </div>
      </div>
      <div className={about["meet-team"]}>
        <div className={about["meet-team-heading-text"]}>
          <SectionHeader header="meet our team" />
          <SectionParagraph paragraph="Our mentors come from the best so that our mentees can receive the best. We strive to promote and foster Uyghur excellence across the country. Click to read more!" />
        </div>
        <StarsLight />
        <div className={about["team-grid"]}>
          <div className={about["mentor-team"]}>
            <div className={about["h2"]}>Founding Team</div>
            <div className={about["mentor-row"]}>
              <MentorButton
                imagePath={kosorPic.src}
                mentorName="kawsar"
                mentorSchool="Harvard '26"
                route={"/about/mentors#kawsar"}
              />
              <MentorButton
                imagePath={iltikinPic.src}
                mentorName="iltikin"
                mentorSchool="Carnegie Mellon '26"
                route={"/about/mentors#iltikin"}
              />
              <MentorButton
                imagePath={ziloloPic.src}
                mentorName="zilala"
                mentorSchool="Cornell '26"
                route={"/about/mentors#zilala"}
              />
              <MentorButton
                imagePath={nigaraPic.src}
                mentorName="nigara"
                mentorSchool="MIT '23"
                route={"/about/mentors#nigara"}
              />
            </div>
          </div>
          <div className={about["mentor-team"]}>
            <div className={about["h2"]}>Mentors</div>
            <div className={about["mentor-row"]}>
              <MentorButton
                imagePath={mohammadPic.src}
                mentorName="mohammad"
                mentorSchool="Stanford Law '28"
                route={"/about/mentors#mohammad"}
              />
              <MentorButton
                imagePath={michaelPic.src}
                mentorName="michael"
                mentorSchool="U of Washington '26"
                route={"/about/mentors#michael"}
              />
              <MentorButton
                imagePath={alipPic.src}
                mentorName="alip"
                mentorSchool="U of Virginia '25"
                route={"/about/mentors#alip"}
              />
              <MentorButton
                imagePath={mardanPic.src}
                mentorName="mardan"
                mentorSchool="Northeastern '26"
                route={"/about/mentors#mardan"}
              />
              <MentorButton
                imagePath={leilaPic.src}
                mentorName="leila"
                mentorSchool="Cambridge '26"
                route={"/about/mentors#leila"}
              />
            </div>
          </div>
          <div className={about["mentor-team"]}>
            <div className={about["mentor-row"]}>
              <MentorButton
                imagePath={jahPic.src}
                mentorName="jawhar"
                mentorSchool="Princeton '29"
                route={"/about/mentors#jawhar"}
              />
              <MentorButton
                imagePath={aykutPic.src}
                mentorName="aykut"
                mentorSchool="Koç Law '23"
                route={"/about/mentors#aykut"}
              />
              <MentorButton
                imagePath={muzartPic.src}
                mentorName="muzart"
                mentorSchool="Cal Poly SLO '26"
                route={"/about/mentors#muzart"}
              />
              <MentorButton
                imagePath={devranPic.src}
                mentorName="devran"
                mentorSchool="James Madison '28"
                route={"/about/mentors#devran"}
              />
              <MentorButton
                imagePath={barnaPic.src}
                mentorName="barna"
                mentorSchool="Princeton '29"
                route={"/about/mentors#barna"}
              />
            </div>
          </div>
          <div className={about["mentor-team"]}>
            <div className={about["mentor-row"]}>
              <MentorButton
                imagePath={yinaPic.src}
                mentorName="yina"
                mentorSchool="Harvard '30"
                route={"/about/mentors#yina"}
              />
              <MentorButton
                imagePath={samiraPic.src}
                mentorName="samira"
                mentorSchool="UC San Diego '29"
                route={"/about/mentors#samira"}
              />
              <MentorButton
                imagePath={sophiaPic.src}
                mentorName="sophia"
                mentorSchool="U of Michigan '30"
                route={"/about/mentors#sophia"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
