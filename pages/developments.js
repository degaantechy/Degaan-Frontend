import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'

import DevelopmentCard from '../components/DevelopmentCard'
import { useLanguage } from '../contexts/LanguageContext'
import { developments } from '../lib/developments'

const SHOWROOM_PROJECTS = [
  { name: 'Berbera Shoreline Villas', english: '10 beachfront villas + sea-view café · Berbera Beach', somali: '10 guri xeebeed + cafeteria badda u jeedda · Xeebta Berbera' },
  { name: 'Berbera Bay Residences', english: 'Beachfront apartments + resort · Berbera Beach', somali: 'Apartments xeebeed iyo resort · Xeebta Berbera' },
  { name: 'Hargeisa Heights', english: 'G+7 city apartments · Hargeisa', somali: 'Apartments magaalada G+7 · Hargeysa' },
  { name: 'Damal Village', english: 'Bungalows + G+1 family village · East Hargeisa', somali: 'Tuulo qoys oo leh bungalows iyo G+1 · Bariga Hargeysa' },
  { name: 'Berbera Palm Village', english: 'Coastal bungalows + G+1 villas · Berbera', somali: 'Bungalows iyo guryo G+1 ah oo xeebeed · Berbera' },
  { name: 'Arabsiyo Green Village', english: 'Green suburban village · Arabsiyo', somali: 'Tuulo cagaaran oo duleed ah · Arabsiyo' },
  { name: 'Hilaac Mall', english: 'Retail + dining destination · Hargeisa', somali: 'Goob dukaamo iyo maqaayado · Hargeysa' },
]

export default function Developments() {
  const { language, t } = useLanguage()

  return (
    <>
      <Head>
        <title>{t('developments.seoTitle')}</title>
        <meta name="description" content={t('developments.seoDescription')} />
        <link rel="canonical" href="https://www.degaanrealestate.com/developments" />
      </Head>

      <section className="developments-hero">
        <div className="container">
          <p className="section-kicker">{t('developments.kicker')}</p>
          <h1>{t('developments.title')}</h1>
          <p>{t('developments.intro')}</p>
        </div>
      </section>

      <section className="subpage-section">
        <div className="container subpage-split">
          <div>
            <p className="upgrade-kicker">{language === 'so' ? 'Mashruuc soo socda' : 'Upcoming project'}</p>
            <h2>Sareedo Court</h2>
            <p className="section-lead">{t('sareedo.lead')}</p>
            <dl className="project-specs">
              <div><dt>{t('sareedo.location')}</dt><dd>{t('sareedo.locationValue')}</dd></div>
              <div><dt>{t('sareedo.startingPrice')}</dt><dd>USD 63.4K</dd></div>
              <div><dt>{t('sareedo.launch')}</dt><dd>{t('sareedo.launchValue')}</dd></div>
              <div><dt>{t('sareedo.completion')}</dt><dd>{t('sareedo.completionValue')}</dd></div>
            </dl>
            <div className="subpage-actions">
              <Link href="/projects/sareedo-court" className="btn-primary">{language === 'so' ? 'Arag Sareedo Court' : 'Explore Sareedo Court'}</Link>
              <Link href="/contact?project=sareedo-court" className="btn-secondary">{t('sareedo.register')}</Link>
            </div>
          </div>
          <Image src="/images/projects/sareedo-court/residence.webp" alt={t('sareedo.heroAlt')} width={1448} height={1086} style={{ width: '100%', height: 'auto' }} />
        </div>
      </section>

      <section className="projects-showcase developments-listing">
        <div className="container">
          <div className="section-heading-upgrade">
            <div>
              <p className="upgrade-kicker">{language === 'so' ? 'Development pipeline' : 'Development pipeline'}</p>
              <h2>{language === 'so' ? 'Fikradaha mustaqbalka ee hadda la horumarinayo.' : 'Future concepts currently being developed.'}</h2>
            </div>
            <p>{language === 'so' ? 'Qaybtani waxay muujinaysaa fikrado pre-launch ah. Waxay ka duwan yihiin mashruuc la bilaabay ama hanti diyaar u ah heshiis.' : 'These are pre-launch development concepts. They are intentionally separated from an active project or a property available for formal commitment.'}</p>
          </div>
          <div className="developments-grid">
            {developments.map((project, index) => (
              <DevelopmentCard key={project.slug} project={project} index={index} language={language} priority={index < 2} />
            ))}
          </div>
          <p className="concept-note">{t('home.conceptNote')}</p>
        </div>
      </section>

      <section className="development-showroom" aria-labelledby="development-showroom-title">
        <div className="container">
          <div className="section-heading-upgrade">
            <div>
              <p className="upgrade-kicker">{language === 'so' ? 'Showroom-ka moodallada 3D' : '3D development showroom'}</p>
              <h2 id="development-showroom-title">{language === 'so' ? 'Toddobada mashruuc oo moodallo 3D ah lagu soo bandhigay.' : 'Seven projects, brought into view.'}</h2>
            </div>
            <p>{language === 'so' ? 'Ku baro toddobada mashruuc ee Degaan adigoo ka eegaya moodalladooda 3D-ga.' : 'Explore the seven developments featured on this page through detailed 3D model concepts.'}</p>
          </div>

          <figure className="development-showroom-figure">
            <Image
              src="/images/showroom/degaan-seven-development-models.webp"
              alt={language === 'so' ? 'Showroom Degaan oo lagu soo bandhigay toddoba moodal guri iyo dhisme oo 3D ah' : 'Degaan showroom displaying seven distinct 3D development models'}
              width={1448}
              height={1086}
              style={{ width: '100%', height: 'auto' }}
            />
          </figure>

          <div className="development-showroom-models">
            {SHOWROOM_PROJECTS.map((project, index) => (
              <article className="development-showroom-model" key={project.name}>
                <span className="development-showroom-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{project.name}</h3>
                <p>{language === 'so' ? project.somali : project.english}</p>
              </article>
            ))}
          </div>

          <p className="concept-note">
            {language === 'so'
              ? 'Moodalladani waa muuqaallo fikradeed oo loogu talagalay bandhigga; xogta mashruuc kastana waa in lagu xaqiijiyaa boggiisa.'
              : 'These are illustrative 3D showroom concepts. Refer to each project page for its current details and status.'}
          </p>
        </div>
      </section>
    </>
  )
}
