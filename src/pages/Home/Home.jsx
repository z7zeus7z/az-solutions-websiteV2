import { ArrowDown, ArrowUpRight, MapPin, RadioTower, Zap, Users, Cable, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { content, processSteps } from '../../data/content.js';
import Reveal from '../../components/ui/Reveal.jsx';
import styles from './Home.module.css';
import towerPhoto from '../../assets/images/telecom-tower.webp';
import rooftopPhoto from '../../assets/images/rooftop-antenna.webp';

const supportingServices = [
  { key: 'civil', icon: Cable },
  { key: 'power', icon: Zap },
  { key: 'workforce', icon: Users },
];

export default function Home() {
  const { language, isArabic } = useLanguage();
  const t = content[language];

  return (
    <div className={styles.home} dir={isArabic ? 'rtl' : 'ltr'}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroImage} style={{ backgroundImage: `url(${rooftopPhoto})` }} aria-hidden="true" />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={styles.heroContent}>
          <motion.p initial={{ opacity: 0, x: isArabic ? 16 : -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className={styles.eyebrow}>
            <i /> {t.eyebrow}
          </motion.p>
          <motion.h1 id="home-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }}>
            {t.heroTitle}
          </motion.h1>
          <motion.p className={styles.heroText} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            {t.heroText}
          </motion.p>
          <motion.div className={styles.heroActions} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
            <Link to="/services" className={styles.primary}>{t.explore}<ArrowUpRight size={16} /></Link>
            <Link to="/contact" className={styles.secondary}>{t.contact}</Link>
          </motion.div>
        </div>
        <div className={styles.heroMeta}>
          <span>{t.heroMeta}</span>
          <a href="#telecom" aria-label={t.scroll}>{t.scroll} <ArrowDown size={13} /></a>
        </div>
        <div className={styles.vertical}>{t.heroVertical}</div>
      </section>

      <section className={styles.coverage} aria-label={t.coverageLabel}>
        <div className={styles.coverageLead}><MapPin size={17} /><span>{t.coverage}</span></div>
        <div className={styles.coverageItems}>
          <div className={styles.coverageItem}><RadioTower size={17} /><span>{t.focus.telecom}</span></div>
          <div className={styles.coverageItem}><Zap size={17} /><span>{t.focus.power}</span></div>
          <div className={styles.coverageItem}><Users size={17} /><span>{t.focus.workforce}</span></div>
        </div>
      </section>

      <section className={styles.telecom} id="telecom" aria-labelledby="telecom-title">
        <div className={styles.telecomImageWrap}>
          <img src={towerPhoto} alt={t.telecomImageAlt} loading="lazy" />
          <span className={styles.imageLabel}>{t.telecomImageLabel}</span>
          <span className={styles.imageIndex}>01 / 04</span>
        </div>
        <div className={styles.telecomCopy}>
          <Reveal>
            <p className={styles.sectionEyebrow}>{t.telecomEyebrow}</p>
            <h2 id="telecom-title">{t.telecomTitle}</h2>
            <p className={styles.lead}>{t.telecomText}</p>
            <ul className={styles.capabilityList}>
              {t.telecomCapabilities.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}
            </ul>
            <Link to="/services" className={styles.textLink}>{t.telecomLink}<ArrowUpRight size={16} /></Link>
          </Reveal>
        </div>
      </section>

      <section className={styles.vision} aria-labelledby="vision-title">
        <div className={styles.visionNumber}>AZ / 02</div>
        <div className={styles.visionCopy}>
          <Reveal>
            <p className={styles.sectionEyebrow}>{t.visionEyebrow}</p>
            <h2 id="vision-title">{t.visionTitle}</h2>
            <p>{t.visionText}</p>
            <span className={styles.visionNote}>{t.visionNote}</span>
          </Reveal>
        </div>
        <div className={styles.visionAside}><Activity size={22} /><span>{t.visionAside}</span></div>
      </section>

      <section className={styles.supporting} aria-labelledby="supporting-title">
        <div className={styles.supportingHead}>
          <Reveal>
            <p className={styles.sectionEyebrow}>{t.supportingEyebrow}</p>
            <h2 id="supporting-title">{t.supportingTitle}</h2>
            <p>{t.supportingText}</p>
          </Reveal>
          <Link to="/services" className={styles.outline}>{t.learn}<ArrowUpRight size={15} /></Link>
        </div>
        <div className={styles.supportingList}>
          {supportingServices.map(({ key, icon: Icon }, index) => (
            <Reveal key={key} delay={index * 0.07}>
              <article className={styles.supportingRow}>
                <span className={styles.rowNumber}>0{index + 2}</span>
                <Icon className={styles.rowIcon} size={23} strokeWidth={1.6} />
                <div><h3>{t.supportingServices[key].title}</h3><p>{t.supportingServices[key].text}</p></div>
                <Link to="/services" aria-label={`${t.supportingServices[key].title} — ${t.learn}`}><ArrowUpRight size={19} /></Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.process}>
        <div className={styles.processHead}>
          <Reveal>
            <p className={styles.sectionEyebrow}>{t.processEyebrow}</p>
            <h2>{t.processTitle}</h2>
            <p>{t.processText}</p>
          </Reveal>
        </div>
        <div className={styles.steps}>
          {processSteps.map((step, i) => <Reveal key={step.n} delay={i * 0.07}><div className={styles.step}><span>{step.n}</span><h3>{step.title[language]}</h3><p>{step.text[language]}</p></div></Reveal>)}
        </div>
      </section>

      <section className={styles.cta}>
        <div><p className={styles.sectionEyebrow}>{t.ctaEyebrow}</p><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div>
        <Link to="/contact">{t.ctaButton}<ArrowUpRight size={17} /></Link>
      </section>
    </div>
  );
}
