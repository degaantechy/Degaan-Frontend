import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '../contexts/LanguageContext'
import styles from '../styles/OffPlanHomes.module.css'

const homes = [
  {
    slug: 'simple-bungalow', name: 'Simple Bungalow', price: 68000, land: 200, bedrooms: 4, parking: 1,
    image: '/images/off-plan/simple-bungalow.webp',
    en: ['Living and dining room', 'Kitchen and store', 'One car parking space'],
    so: ['Fadhi iyo qol cunto', 'Jiko iyo bakhaar', 'Hal meel baabuur la dhigto'],
  },
  {
    slug: 'luxury-bungalow', name: 'Luxury Bungalow', price: 125000, land: 430, bedrooms: 6, parking: 3,
    image: '/images/off-plan/luxury-bungalow.webp',
    en: ['Open living and dining space with dry kitchen', 'Separate outdoor main kitchen and store', 'Three car parking spaces'],
    so: ['Fadhi iyo cunto furan oo leh dry kitchen', 'Jiko weyn iyo bakhaar dibadda ah', 'Saddex meelood oo baabuurta la dhigto'],
  },
  {
    slug: 'simple-g1', name: 'Simple G+1', price: 120000, land: 200, bedrooms: 4, parking: 3,
    image: '/images/off-plan/simple-g1.webp',
    en: ['Ground: open living, dining and kitchen; one bedroom and toilet', 'First floor: three bedrooms', 'Three car parking spaces and backyard seating'],
    so: ['Hoose: fadhi, cunto iyo jiko furan; hal qol jiif iyo musqul', 'Sare: saddex qol jiif', 'Saddex baarkin iyo fadhi daaradda dambe'],
  },
  {
    slug: 'luxury-g1', name: 'Luxury G+1', price: 320000, land: 864, bedrooms: 6, parking: 4,
    image: '/images/off-plan/luxury-g1.webp',
    en: ['Ground: spacious living and dining, dry kitchen, double-height ceiling, two bedrooms and two toilets', 'First floor: four bedrooms and a master bedroom balcony', 'Four car parking spaces, landscaping, service room and swimming pool area'],
    so: ['Hoose: fadhi iyo cunto ballaadhan, dry kitchen, saqaf laba-dherer ah, laba qol jiif iyo laba musqulood', 'Sare: afar qol jiif iyo balcony qolka master-ka', 'Afar baarkin, beerayn, qol adeeg iyo aag barkad dabaal'],
  },
]

export default function OffPlanHomes() {
  const { language } = useLanguage()
  const so = language === 'so'
  const money = (amount) => `USD ${amount.toLocaleString('en-US')}`

  return (
    <>
      <Head>
        <title>{so ? 'Guryaha Off-Plan | Degaan Real Estate' : 'Off-Plan Homes | Degaan Real Estate'}</title>
        <meta name="description" content={so ? 'Afar nooc oo guryo Degaan ah oo Hargeysa laga dalban karo. Qiimuhu dhulka wuu ku jiraa; 40% hore, inta kalena inta dhismuhu socdo.' : 'Explore four Degaan off-plan home designs in Hargeisa. Starting prices include land, with 40% upfront and the balance paid during construction.'} />
        <link rel="canonical" href="https://www.degaanrealestate.com/off-plan-homes" />
      </Head>

      <section className={styles.hero}>
        <div className="container">
          <p className={styles.kicker}>Degaan Real Estate · Off-Plan Homes</p>
          <h1>{so ? 'Gurigaaga xiga, qorshe cad.' : 'Your next home, clearly planned.'}</h1>
          <p>{so ? 'Dooro mid ka mid ah afarta naqshadood ee bungalow iyo G+1. Qiimayaasha bilowga ah dhulka way ku jiraan.' : 'Choose from four bungalow and G+1 concepts. Every starting price includes land.'}</p>
          <a className={styles.heroLink} href="#homes">{so ? 'Eeg guryaha' : 'Explore the homes'} <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section id="homes" className={styles.catalogue} aria-labelledby="homes-heading">
        <div className="container">
          <div className={styles.heading}>
            <div>
              <p className={styles.kicker}>{so ? 'Afar doorasho' : 'Four home designs'}</p>
              <h2 id="homes-heading">{so ? 'Dooro qaabka qoyskaaga ku habboon.' : 'Find the right space for your family.'}</h2>
            </div>
            <p>{so ? 'Sawirradu waa muuqaallo fikradeed. Naqshadda, dhulka iyo qiimaha kama dambaysta ah waa la xaqiijiyaa ka hor heshiiska.' : 'Images are concept renders. Design, plot and final pricing are confirmed before an agreement.'}</p>
          </div>

          <div className={styles.grid}>
            {homes.map((home) => (
              <article className={styles.card} key={home.slug}>
                <div className={styles.visual}>
                  <Image src={home.image} alt={`${home.name} — ${so ? 'muuqaal fikradeed' : 'concept render'}`} fill sizes="(max-width: 760px) 100vw, 50vw" />
                  <span className={styles.imageBadge}>{so ? 'Muuqaal fikradeed' : 'Concept render'}</span>
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardTop}>
                    <div><p className={styles.modelType}>{home.name.includes('Bungalow') ? 'Bungalow' : 'G+1'}</p><h3>{home.name}</h3></div>
                    <div className={styles.price}><small>{so ? 'Laga bilaabo · dhulku ku jiro' : 'From · land included'}</small><strong>{money(home.price)}</strong></div>
                  </div>
                  <dl className={styles.facts}>
                    <div><dt>{so ? 'Dhul' : 'Plot'}</dt><dd>{home.land} m²</dd></div>
                    <div><dt>{so ? 'Qolal jiif' : 'Bedrooms'}</dt><dd>{home.bedrooms}</dd></div>
                    <div><dt>{so ? 'Baarkin' : 'Parking'}</dt><dd>{home.parking}</dd></div>
                  </dl>
                  <ul className={styles.features}>{home[so ? 'so' : 'en'].map((feature) => <li key={feature}>{feature}</li>)}</ul>
                  <div className={styles.payment}><span>{so ? '40% bixinta hore' : '40% upfront'}</span><strong>{money(home.price * 0.4)}</strong></div>
                  <Link className={styles.cta} href={`/contact?offplan=${home.slug}`}>{so ? 'Codso faahfaahin' : 'Enquire about this home'} <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.locations}>
        <div className="container">
          <p className={styles.kicker}>{so ? 'Goobaha' : 'Locations'}</p>
          <h2>{so ? 'Hargeysa hadda. Magaalooyin kale dhawaan.' : 'Hargeisa now. More cities coming soon.'}</h2>
          <div className={styles.locationGrid}>
            <div className={styles.locationCard}>
              <span className={styles.status}>{so ? 'Hadda la heli karo' : 'Available in Hargeisa'}</span>
              <h3>Hargeisa</h3>
              <p>{so ? 'Masallaha (Masalle View iyo agagaarka xafiiska UNICEF HQ), Jigjigayar iyo 100 Jire. Dhulka gaarka ah waxaa la xaqiijiyaa marka la codsado.' : 'Masallaha (Masalle View and near the UNICEF HQ office), Jigjigayar and 100 Jire. Specific plot availability is confirmed on enquiry.'}</p>
            </div>
            <div className={styles.locationCard}>
              <span className={styles.status}>{so ? 'Coming Soon' : 'Coming Soon'}</span>
              <h3>Jigjiga · Dire Dawa · Mogadishu</h3>
              <p>{so ? 'Jigjiga iyo Dire Dawa, Itoobiya; Muqdisho, Soomaaliya. Hadda waxaad diiwaangelin kartaa xiisahaaga.' : 'Jigjiga and Dire Dawa, Ethiopia; Mogadishu, Somalia. Register your interest for future availability.'}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.terms}>
        <div className="container">
          <p className={styles.kicker}>{so ? 'Qorshaha bixinta' : 'Payment plan'}</p>
          <h2>{so ? '40% hore. 60% inta dhismuhu socdo.' : '40% upfront. 60% during construction.'}</h2>
          <p>{so ? 'Qiimaha bilowga ahi dhulka wuu ku jiraa. Inta soo hadhay waxaa lagu bixiyaa wejiyada dhismaha ee lagu heshiiyo. Qiimaha kama dambaysta ah, dhulka la heli karo, shuruudaha iyo muddada dhismaha waxaa lagu xaqiijiyaa heshiis gaar ah.' : 'Starting prices include land. The remaining balance is paid at agreed construction milestones. Final price, plot availability, terms and delivery schedule are confirmed in an individual agreement.'}</p>
          <Link href="/contact?offplan=general" className={styles.cta}>{so ? 'La hadal Degaan' : 'Talk to Degaan'} <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  )
}
