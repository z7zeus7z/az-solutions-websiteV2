import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { serviceItems } from '../../data/content.js';
import { useLanguage } from '../../context/LanguageContext.jsx';
import Reveal from '../ui/Reveal.jsx';
import styles from './ServiceGrid.module.css';
export default function ServiceGrid({limit}){const {language}=useLanguage();const items=limit?serviceItems.slice(0,limit):serviceItems;return <div className={styles.grid}>{items.map((item,i)=><Reveal key={item.key} delay={i*.08}><article className={styles.card}><div className={styles.image} style={{backgroundImage:`linear-gradient(180deg,transparent 30%,rgba(7,12,17,.82)),url(${item.image})`}}><span>{item.number}</span><span className={styles.tag}>{item.tag}</span></div><div className={styles.body}><h3>{item.title[language]}</h3><p>{item.description[language]}</p><Link to="/services" aria-label={`Explore ${item.title.en}`}><ArrowUpRight size={19}/></Link></div></article></Reveal>)}</div>}
