import ContentWithMedia from "../../../components/ContentWithMedia";
import {SecondaryButton} from "../../../components/button";
import {meta} from "../../../components/Metadata";
import {addLocalBusiness, addLogo} from "../../../components/Schema";

const client = `Katie Fletcher`

const images = [
  {
    src: `/assets/images/reviews/katie-fletcher.webp`,
    altDescription: `Katie Fletcher with her daughter and another mom and daughter at Tiffany's Blue Box Cafe in New York City.`,
    width: 640,
    height: 360,
  },
]

const seo = {
  title: `Review from ${client} / Show Me Tours`,
  description: `Read reviews from ${client}, one of our happy clients.`,
  images: images.map((image) => image.src),
  canonical: `/reviews/katie-fletcher`
}
export const metadata = meta(seo)

export default function KatieFletcher() {
  const pageContent1 = <div>
    <p>This is my 3rd trip planned by Daniel dating back to 2002! He is truly the best in the business! The trip was
      customized to our specific requests. Daniel made every detail of our NYC Christmas trip perfect! Our days were
      full of fun, and he maximized our time in the city! Well planned and thorough! Thanks, Daniel! You're the best!</p>

    <p><strong>Katie Fletcher</strong><br/>
      Elementary Teacher<br/>
      Aucilla Christian Academy</p>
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
    <div className={`flex justify-content-center align-center`}>
      <SecondaryButton children={`Read More Reviews`} href={`/reviews`} additionalClasses={`white`}/>
    </div>
  </main>
}
