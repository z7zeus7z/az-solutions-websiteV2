import Header from './Header.jsx';
import Footer from './Footer.jsx';
import styles from './Layout.module.css';
import { useLanguage } from '../../context/LanguageContext.jsx';
export default function Layout({ children }) { const { isArabic } = useLanguage(); return <div className={styles.shell} dir={isArabic ? 'rtl' : 'ltr'}><Header/><main>{children}</main><Footer/></div>; }
