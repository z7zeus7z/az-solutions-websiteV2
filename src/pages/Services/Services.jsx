import { useLanguage } from '../../context/LanguageContext.jsx';
import { content } from '../../data/content.js';
import PageIntro from '../../components/ui/PageIntro.jsx';
import ServiceGrid from '../../components/sections/ServiceGrid.jsx';
import styles from './Services.module.css';
export default function Services(){const {language,isArabic}=useLanguage();const t=content[language];return <div dir={isArabic?'rtl':'ltr'}><PageIntro eyebrow="OUR CAPABILITIES" title={t.servicesPageTitle} description={t.servicesPageText}/><section className={styles.section}><ServiceGrid/></section></div>}
