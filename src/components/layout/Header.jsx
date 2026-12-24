import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext.jsx';
import { content } from '../../data/content.js';
import styles from './Header.module.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { language, isArabic, toggleLanguage } = useLanguage();
  const t = content[language];
  const links = [['/', t.nav.home], ['/services', t.nav.services], ['/about', t.nav.about], ['/careers', t.nav.careers]];

  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo} onClick={() => setOpen(false)} aria-label="AZ Solutions home">
          <span className={styles.mark}>AZ<span>.</span></span>
          <span className={styles.brand}>AZ SOLUTIONS<small>INFRASTRUCTURE</small></span>
        </Link>
        <nav id="primary-navigation" className={`${styles.nav} ${open ? styles.open : ''}`} aria-label={t.nav.main}>
          <div className={styles.mobileBrand}>MENU <span> / AZ SOLUTIONS</span></div>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `${isActive ? styles.active : ''} ${to === '/services' ? styles.telecomLink : ''}`}>
              {label}{to === '/services' && <span className={styles.navPriority}>01</span>}
            </NavLink>
          ))}
          <Link to="/contact" className={styles.mobileContact} onClick={() => setOpen(false)}>{t.nav.contact}<ArrowUpRight size={16} /></Link>
        </nav>
        <div className={styles.actions}>
          <button className={styles.lang} onClick={toggleLanguage} aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}>{isArabic ? 'EN' : 'عربي'}</button>
          <Link to="/contact" className={styles.contact}>{t.nav.contact}<ArrowUpRight size={15} /></Link>
          <button className={styles.menu} onClick={() => setOpen((value) => !value)} aria-label={open ? t.nav.closeMenu : t.nav.openMenu} aria-expanded={open} aria-controls="primary-navigation">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
