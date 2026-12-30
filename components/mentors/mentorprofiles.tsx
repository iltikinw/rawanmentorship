import React from "react";
import Image, { StaticImageData } from "next/image";

import page from "../modules/Page.module.css";
import about from "../modules/About.module.css";
import profiles from "../modules/Profiles.module.css";

import SectionHeader from "../sectionheader";
import StarsDark from "./starsdark";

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
import aykutPic from "../../public/aykut-pic.jpg";
import muzartPic from "../../public/muzart-tuman.png";
import devranPic from "../../public/devran-turson.png";
import barnaPic from "../../public/barna-pic.jpg";
import yinaPic from "../../public/yina-pic.jpg";
import samiraPic from "../../public/samira-pic.jpg";
import sophiaPic from "../../public/sophia-pic.jpg";

export default function MentorProfiles() {
  const TextItem = ({ h, p }: { h: any; p: any }) => {
    return (
      <div className={profiles["text-item"]}>
        <div className={profiles["text-item-heading"]}>{h}</div>
        <div className={profiles["text-item-paragraph"]}>{p}</div>
      </div>
    );
  };

  const MentorBlock = ({
    rotateDir,
    imagePath,
    headerColor,
    contentColor,
    h1,
    h2,
    h3,
    h4,
    h5,
    h6,
    p1,
    h7,
    p2,
    h8,
    p3,
    h9,
    p4,
  }: {
    rotateDir: any;
    imagePath: StaticImageData;
    headerColor: any;
    contentColor: any;
    h1: any;
    h2: any;
    h3: any;
    h4: any;
    h5: any;
    h6: any;
    p1: any;
    h7: any;
    p2: any;
    h8: any;
    p3: any;
    h9: any;
    p4: any;
  }) => {
    return (
      <div
        id={String(h1).toLowerCase().replace(/\s+/g, "-")}
        className={`${rotateDir ? profiles[rotateDir] : ""} ${
          profiles["mentor-block"]
        }`}
      >
        <div
          className={`${headerColor ? profiles[headerColor] : ""} ${
            profiles["mentor-block-header"]
          }`}
        >
          <div className={profiles["mentor-block-name"]}>
            <div className={profiles["mentor-block-name-text"]}>{h1}</div>
            <div className={profiles["mentor-block-name-star"]}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="47"
                height="45"
                viewBox="0 0 47 45"
                fill="none"
              >
                <path
                  d="M21.384 2.07584C21.9504 0.223049 24.5569 0.177557 25.1876 2.00945L29.4519 14.3939C29.734 15.2131 30.5116 15.7575 31.3779 15.7424L44.4739 15.5138C46.411 15.48 47.2597 17.9448 45.7124 19.1108L35.2519 26.9934C34.5599 27.5148 34.2824 28.4225 34.5645 29.2418L38.8288 41.6262C39.4595 43.4581 37.3776 45.0269 35.7906 43.9156L25.0613 36.4029C24.3516 35.9059 23.4025 35.9225 22.7105 36.444L12.25 44.3265C10.7027 45.4925 8.56731 43.9973 9.13377 42.1445L12.9633 29.6188C13.2166 28.7902 12.9076 27.8928 12.1978 27.3958L1.46853 19.8831C-0.11853 18.7718 0.643634 16.2789 2.58079 16.2451L15.6768 16.0165C16.5431 16.0014 17.3012 15.4301 17.5545 14.6015L21.384 2.07584Z"
                  fill="#006C8F"
                />
              </svg>
            </div>
          </div>
          <div className={profiles["mentor-block-columns"]}>
            <Image
              className={about["mentor-pic"]}
              alt="Mentor Picture"
              src={imagePath}
            />
            <div className={profiles["mentor-block-headers"]}>
              <div className={profiles["mentor-block-h2"]}>{h2}</div>
              <div className={profiles["mentor-block-h3"]}>{h3}</div>
              <div className={profiles["mentor-block-h4"]}>{h4}</div>
              <div className={profiles["mentor-block-h4"]}>{h5}</div>
            </div>
          </div>
        </div>
        <div
          className={`${contentColor ? profiles[contentColor] : ""} ${
            profiles["mentor-block-content"]
          }`}
        >
          <TextItem h={h6} p={p1} />
          <TextItem h={h7} p={p2} />
          <TextItem h={h8} p={p3} />
          <TextItem h={h9} p={p4} />
        </div>
      </div>
    );
  };

  return (
    <div className={profiles["page-section"]}>
      <SectionHeader header="mentor profiles" />
      <div
        className={`${page["section-paragraph-centered"]} ${page["section-paragraph"]}`}
      >
        Meet the people behind everything we do!
      </div>
      <StarsDark />
      <div className={profiles["mentor-blocks"]}>
        <div className={profiles["mentor-column"]}>
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={kosorPic}
            headerColor="mentor-block-header-1"
            contentColor="mentor-block-content-1"
            h1="kawsar"
            h2="Harvard"
            h3="Class of 2026"
            h4="History"
            h5="Co-Founder"
            h6="What I do for fun:"
            p1="Thrift, flip through old and used books, spend time with friends, and travel"
            h7="I'm serious about:"
            p2="Human rights organizing & activism"
            h8="My favorite maqal temsil:"
            p3="At tapquche éshek min."
            h9="I feel most Uyghur when..."
            p4="I listen to stories of my parents' childhoods; Uyghur children share their ambitions, dreams, and aspirations with me; I plan demonstrations and events with other Uyghur youth."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={ziloloPic}
            headerColor="mentor-block-header-3"
            contentColor="mentor-block-content-3"
            h1="zilala"
            h2="Cornell"
            h3="Class of 2026"
            h4="Government"
            h5="Co-Founder"
            h6="What I do for fun:"
            p1="I love travel, hiking, art, and creative writing!"
            h7="I'm serious about:"
            p2="East Turkestan independence. I dream of one day returning back to the land of our people and of our culture. Free the Uyghurs!!!"
            h8="My favorite maqal temsil:"
            p3="Ishligen chishleydu."
            h9="I feel most Uyghur when..."
            p4="I feel most Uyghur when I learn more about the Uyghur past and our heritage–hearing of our legacy, our land, and the kingdoms we once ruled gives me hope and passion for the future."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={nigaraPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="nigara"
            h2="MIT"
            h3="Class of 2023"
            h4="Chemical Engineering"
            h5="Co-Founder"
            h6="What I do for fun:"
            p1="Tennis and cross-stitch!"
            h7="I'm serious about:"
            p2="Combining my interests in STEM and Business to become an entrepreneur. I majored in chemical engineering and will be getting my MBA in a couple of years. I hope to one day be able to be an entrepreneur and have my own clean tech startup or join one early one."
            h8="My favorite maqal temsil:"
            p3="Qagha balam apaq; kirpe balam yumshaq."
            h9="I feel most Uyghur when..."
            p4="I talk with other Uyghurs and relatable shared Uyghur experience and identity are brought up ~ food, music, language."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={michaelPic}
            headerColor="mentor-block-header-1"
            contentColor="mentor-block-content-1"
            h1="michael"
            h2="University of Washington"
            h3="Class of 2026"
            h4="Computer Science"
            h5="Mentor"
            h6="What I do for fun:"
            p1="I love hiking, working out, playing basketball, spending time with friends and family, and making cool robots."
            h7="I'm serious about:"
            p2="Fighting against genocide through the means of technology."
            h8="My favorite maqal temsil:"
            p3="Uyquda uyat yoq."
            h9="I feel most Uyghur when..."
            p4="Enjoying a plate full of my mom's homemade laghman."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={alipPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="alip"
            h2="University of Virginia"
            h3="Class of 2025"
            h4="Computer Science"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Playing basketball and discovering new movies!"
            h7="I'm serious about:"
            p2="Using the skills and knowledge I've gathered to empower the next generation of Uyghur youth."
            h8="My favorite maqal temsil:"
            p3="Sevir qilsang ghoridin halwa pütër."
            h9="I feel most Uyghur when..."
            p4="Listening to Uyghur music, enjoying my mom's delicious cooking, and sharing our culture with my friends and peers."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={leilaPic}
            headerColor="mentor-block-header-3"
            contentColor="mentor-block-content-3"
            h1="leila"
            h2="Cambridge University"
            h3="Class of 2026"
            h4="History and Politics"
            h5="Mentor"
            h6="What I do for fun:"
            p1="I love reading fiction, especially translated works. I love to travel and spend time exploring new places."
            h7="I'm serious about:"
            p2="Trying my best to learn Uyghurche!"
            h8="My favorite maqal temsil:"
            p3="Jahan saña baqmisa, sen Jahan’gha baq."
            h9="I feel most Uyghur when..."
            p4="I drink etken chai."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={aykutPic}
            headerColor="mentor-block-header-1"
            contentColor="mentor-block-content-1"
            h1="aykut"
            h2="Koç University"
            h3="Class of 2023"
            h4="Law"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Playing and watching football."
            h7="I'm serious about:"
            p2="Uyghur recognition in the international community."
            h8="My favorite maqal temsil:"
            p3="Bilim almighan yash tam tuwidiki tash."
            h9="I feel most Uyghur when..."
            p4="I listen to 'uchrashqanda'."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={samiraPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-3"
            h1="samira"
            h2="UC San Diego"
            h3="Class of 2029"
            h4="Cognitive Science"
            h5="Mentor"
            h6="What I do for fun:"
            p1="I love playing the guitar, making Spotify playlists, reading, and playing with my cat!"
            h7="I'm serious about:"
            p2="Learning about and spreading knowledge on global issues, whether it be the Uyghur genocide or beyond."
            h8="My favorite maqal temsil:"
            p3="Piyazning posti tola, exmeqning dosti tola."
            h9="I feel most Uyghur when..."
            p4="I watch old Uyghur films with my grandma."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={sophiaPic}
            headerColor="mentor-block-header-1"
            contentColor="mentor-block-content-2"
            h1="sophia"
            h2="University of Michigan"
            h3="Class of 2030"
            h4="Business Administration"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Drawing, painting, and swimming."
            h7="I'm serious about:"
            p2="Learning more about Uyghur culture, language, and history."
            h8="My favorite maqal temsil:"
            p3="Yette ölchep, bir kes."
            h9="I feel most Uyghur when..."
            p4="I’m in the Uyghur countryside."
          />
        </div>
        <div
          className={`${profiles["mentor-column-right"]} ${profiles["mentor-column"]}`}
        >
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={iltikinPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="iltikin"
            h2="Carnegie Mellon"
            h3="Class of 2026"
            h4="Artificial Intelligence"
            h5="Co-Founder"
            h6="What I do for fun:"
            p1="I love the outdoors: mountain biking, hiking, running, or simply enjoying a nice view."
            h7="I'm serious about:"
            p2="Using technology to preserve Uyghur culture and language."
            h8="My favorite maqal temsil:"
            p3="Awwal oyla andin sözle."
            h9="I feel most Uyghur when..."
            p4="I'm taking steps towards the collective freedom of our Uyghur people with my inspiring peers."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={mohammadPic}
            headerColor="mentor-block-header-3"
            contentColor="mentor-block-content-3"
            h1="mohammad"
            h2="Yale"
            h3="Class of 2021"
            h4="Global Affairs"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Snorkeling, long-distance running, and being on the water."
            h7="I'm serious about:"
            p2="Learning more about the world through travel and trying new things outside of my comfort zone."
            h8="My favorite maqal temsil:"
            p3="Bir novdan mingtta meva etishadi."
            h9="I feel most Uyghur when..."
            p4="I'm in the kitchen helping my parents prepare a meal or teaching my friends about my Uyghur background."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={mardanPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="mardan"
            h2="Northeastern University"
            h3="Class of 2026"
            h4="Data Analytics Engineering"
            h5="Mentor"
            h6="What I do for fun:"
            p1="I like to play soccer, listen to music, and enjoy exploring new food joints."
            h7="I'm serious about:"
            p2="Leveraging technology to drive positive change for the Uyghur community."
            h8="My favorite maqal temsil:"
            p3="Ashliq asan, hudaliq tas."
            h9="I feel most Uyghur when..."
            p4="I’m making laghman. I love indulging in the traditional flavors of our homeland and enjoy sharing them with my family and friends."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={jahPic}
            headerColor="mentor-block-header-3"
            contentColor="mentor-block-content-3"
            h1="jawhar"
            h2="Princeton University"
            h3="Class of 2029"
            h4="Public Policy"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Write poetry, make music, design jewelry, and spend time with family."
            h7="I'm serious about:"
            p2="Empowering underrepresented voices."
            h8="My favorite maqal temsil:"
            p3="Eytqan soz, atqan oq."
            h9="I feel most Uyghur when..."
            p4="Looking through my family's old photo albums, seeing the landscapes of weten and my parents when they were younger."
          />
          {/* <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={abdullaPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="abdulla"
            h2="Suffolk University"
            h3="Class of 2028"
            h4="Psychology"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Going on walks and exploring new places."
            h7="I'm serious about:"
            p2="Speaking about and teaching others the history of the Uyghurs."
            h8="My favorite maqal temsil:"
            p3="Bilmeslik eyip emes, ögenmeslik eyip."
            h9="I feel most Uyghur when..."
            p4="When I am eating sangza with etkenchay."
          /> */}
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={barnaPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="barna"
            h2="Princeton University"
            h3="Class of 2029"
            h4="Biomedical Engineering"
            h5="Mentor"
            h6="What I do for fun:"
            p1="I love to travel, dance, make art, and watch movies!"
            h7="I'm serious about:"
            p2="Spreading awareness about the Uyghurs and learning more about our culture."
            h8="My favorite maqal temsil:"
            p3="Elge kirseng elingche, sugha kirseng belingche."
            h9="I feel most Uyghur when..."
            p4="I hear my parents' stories about their lives back in the homeland or have discussions with other Uyghur youth about our culture!"
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={muzartPic}
            headerColor="mentor-block-header-1"
            contentColor="mentor-block-content-1"
            h1="muzart"
            h2="Cal Poly SLO"
            h3="Class of 2026"
            h4="Computer Science"
            h5="Mentor"
            h6="What I do for fun:"
            p1="I like playing soccer, going to the gym, and hanging out with friends."
            h7="I'm serious about:"
            p2="Using the things I’ve learned to help make the lives better of those around me."
            h8="My favorite maqal temsil:"
            p3="Aldirimang yarey, Sizgimu barey."
            h9="I feel most Uyghur when..."
            p4="I get to help my parents cook Uyghur food and when I get to speak Uyghurche to my family and friends."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-r"
            imagePath={devranPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="devran"
            h2="James Madison University"
            h3="Class of 2028"
            h4="Computer Science"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Photography, hiking, and making coffee."
            h7="I'm serious about:"
            p2="Creating something from scratch that solves problems for a real person."
            h8="My favorite maqal temsil:"
            p3="Ayrilghanni éyiq yer, bölüngenni böre yer."
            h9="I feel most Uyghur when..."
            p4="I tell someone where I’m from and realize I’m representing more than myself."
          />
          <MentorBlock
            rotateDir="mentor-block-rotate-l"
            imagePath={yinaPic}
            headerColor="mentor-block-header-2"
            contentColor="mentor-block-content-2"
            h1="yina"
            h2="Harvard"
            h3="Class of 2030"
            h4="History, Science, and Philosophy"
            h5="Mentor"
            h6="What I do for fun:"
            p1="Yoga, walking, traveling, and anything with friends!"
            h7="I'm serious about:"
            p2="Kindness."
            h8="My favorite maqal temsil:"
            p3="At tapquche éshek min."
            h9="I feel most Uyghur when..."
            p4="When I’m learning Uyghur."
          />
        </div>
      </div>
      <StarsDark />
      <div className={profiles["paragraph-italic"]}>
        More profiles coming soon...
      </div>
    </div>
  );
}
