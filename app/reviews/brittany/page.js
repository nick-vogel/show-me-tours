import ContentWithMedia from "../../../components/ContentWithMedia";
import RenderCarousel from "../../../components/Carousel";
import {SecondaryButton} from "../../../components/button";
import {meta} from "../../../components/Metadata";
import {addLocalBusiness, addLogo} from "../../../components/Schema";

const client = `Brittany`


const images = [
  {
    src: `https://images.showmetours.biz/IMG_6691.webp`,
    altDescription: `Southwest Christian Schools choir group posed in front of Carnegie Hall in formal attire.`,
    width: 640,
    height: 360,
  },
  {
    src: `https://images.showmetours.biz/IMG_6329.webp`,
    altDescription: `Southwest Christian Schools group photo in front of Lincoln Center.`,
    width: 640,
    height: 360,
  },
  {
    src: `https://images.showmetours.biz/IMG_6467.webp`,
    altDescription: `Daniel and Brittany at Summit One Vanderbilt with the NYC skyline at night.`,
    width: 640,
    height: 360,
  },
  {
    src: `https://images.showmetours.biz/IMG_6573.webp`,
    altDescription: `Students posing on the Brooklyn Bridge with the Manhattan skyline in the background.`,
    width: 640,
    height: 360,
  },
  {
    src: `https://images.showmetours.biz/IMG_6597.webp`,
    altDescription: `Group selfie with Daniel outside The Outsiders on Broadway.`,
    width: 640,
    height: 360,
  },
]

const seo = {
  title: `Review from ${client} / Show Me Tours`,
  description: `Read reviews from ${client}, one of our happy clients.`,
  images: images.map((image) => image.src),
  canonical: `/reviews/${client.toLowerCase()}`
}
export const metadata = meta(seo)

export default function Brittany() {
  const pageContent1 = <div>
    <p>Years ago I worked with Daniel and ShowMeTours for an arts appreciation trip at another school. I had one of my
      best trips to the city ever. Now at a new school, when my choir earned an invitation to perform at Carnegie Hall
      last spring I knew who I needed to call to ensure a great experience.</p>

    <p>We are a private Christian school from rural MN farm country and Daniel did a great job at introducing us to city
      life during a 5-day/4-night tour of NYC. We had a group of 27 high school choir students and 12 adult chaperones
      who came along to supervise the students and watch the concert. Daniel customized our tour by helping our students
      travel to and from our rehearsal hotel and Carnegie Hall with ease. While the students rehearsed, Daniel did some
      independent tours with the adult chaperones on the trip.</p>
  </div>


  const pageContent2 = <div>
    <p>When Daniel wasn't shuttling us to and from rehearsals he was showing us the best of the city and arranging meals
      both to eat on our own and as a group. He also made sure we got to see all the highlights of NYC by taking us to
      Summit One Vanderbilt, the 9/11 Memorial, Central Park, the Brooklyn Bridge and taking us to a Broadway musical.
      Along the way he gave us the background and history of the city with personal stories and a sense of humor all
      while getting to know each and every individual on the trip.</p>

    <p>If we return we absolutely plan to hire Daniel again and recommend that you do too!</p>

    <p><strong>Brittany Forness</strong><br/>
      K-12 Vocal Music Instructor<br/>
      Southwest Christian Schools</p>
  </div>

  const schema = [
    addLogo, addLocalBusiness
  ]

  return <main className={`max-width`}>
    <script type={`application/ld+json`}
            dangerouslySetInnerHTML={{__html: JSON.stringify(schema.map(s => s))}}/>
    <h1 className={`ms-1`}>{client}'s Review of Show Me Tours</h1>
    <ContentWithMedia
      textPosition={`Right`}
      content={pageContent1}
      featuredImage={images[0]}
      aspectRatio={`square`} header={{}}/>
    <ContentWithMedia
      textPosition={`Left`}
      content={pageContent2}
      featuredImage={images[3]}
      aspectRatio={`square`} header={{}}/>
    <div className={`flex justify-content-center align-center`}>
      <SecondaryButton children={`Read More Reviews`} href={`/reviews`} additionalClasses={`white`}/>
    </div>
    <h2 className={`ms-1`}>More Photos from {client}'s Trip</h2>
    <RenderCarousel images={images} mainImages={false} includeHeader={false}/>
  </main>
}