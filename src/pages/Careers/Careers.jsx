import { Link } from 'react-router-dom';
import { ArrowUpRight, HardHat, RadioTower, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { content } from '../../data/content.js';
import PageIntro from '../../components/ui/PageIntro.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import styles from './Careers.module.css';
export default function Careers(){const {language,isArabic}=useLanguage();const t=content[language];const roles=[{icon:RadioTower,title:language==='ar'?'مهندسو الاتصالات':'Telecom engineers'},{icon:HardHat,title:language==='ar'?'الفنيون وفرق التركيب':'Field technicians & riggers'},{icon:ShieldCheck,title:language==='ar'?'المشرفون ومسؤولو السلامة':'Supervisors & HSE'}];return <div dir={isArabic?'rtl':'ltr'}><PageIntro eyebrow="CAREERS AT AZ" title={t.careersTitle} description={t.careersText}/><section className={styles.section}><p className={styles.eyebrow}>WORK WITH US</p><h2>{language==='ar'?'خبرات متنوعة، هدف واحد.':'Different expertise. One shared standard.'}</h2><div className={styles.roles}>{roles.map(({icon:Icon,title},i)=><Reveal key={title} delay={i*.1}><article><Icon/><h3>{title}</h3><span>0{i+1}</span></article></Reveal>)}</div><div className={styles.apply}><p>{language==='ar'?'هل ترغب بالانضمام إلى فريقنا؟ أرسل سيرتك الذاتية.':'Interested in joining our network of specialists? Send your profile to our team.'}</p><Link to="/contact">{language==='ar'?'تواصل معنا':'Contact our team'}<ArrowUpRight size={16}/></Link></div></section></div>}
