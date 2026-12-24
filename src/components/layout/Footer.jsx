import { ArrowUpRight, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { content } from '../../data/content.js';
import styles from './Footer.module.css';
export default function Footer(){const {language}=useLanguage();const t=content[language];return <footer className={styles.footer}><div className={styles.top}><div><Link to="/" className={styles.logo}>AZ<span>.</span></Link><p>{t.footerText}</p></div><div className={styles.links}><span>EXPLORE</span><Link to="/about">{t.nav.about}</Link><Link to="/services">{t.nav.services}</Link><Link to="/careers">{t.nav.careers}</Link><Link to="/contact">{t.nav.contact}<ArrowUpRight size={13}/></Link></div><div className={styles.contact}><span>LET’S CONNECT</span><Link to="/contact">Contact form <ArrowUpRight size={13}/></Link><small>Kingdom of Saudi Arabia</small></div></div><div className={styles.bottom}><span>© {new Date().getFullYear()} AZ Solutions. All rights reserved.</span><span>ENGINEERING THE CONNECTION.</span></div></footer>}
