import { useLanguage } from '../../context/LanguageContext.jsx';
import { content } from '../../data/content.js';
import PageIntro from '../../components/ui/PageIntro.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import styles from './About.module.css';
import cableTrayPhoto from '../../assets/images/cable-tray.webp';
export default function About(){const {language,isArabic}=useLanguage();const t=content[language];return <div dir={isArabic?'rtl':'ltr'}><PageIntro eyebrow="ABOUT AZ SOLUTIONS" title={t.aboutTitle} description={t.aboutText}/><section className={styles.section}><Reveal><div><p className={styles.eyebrow}>OUR APPROACH</p><h2>{t.valuesTitle}</h2></div></Reveal><div className={styles.values}>{t.values.map((v,i)=><Reveal key={v} delay={i*.1}><article><span>0{i+1}</span><h3>{v}</h3></article></Reveal>)}</div></section><section className={styles.imageBand}><img src={cableTrayPhoto} alt="Cable tray installation supporting telecom site infrastructure"/><div><span>AZ SOLUTIONS / SAUDI ARABIA</span><h2>Field expertise.<br/>Dependable delivery.</h2></div></section></div>}
