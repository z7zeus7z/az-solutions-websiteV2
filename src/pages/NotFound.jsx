import { Link } from 'react-router-dom';
export default function NotFound(){return <section style={{minHeight:'70vh',padding:'180px 8vw 90px',background:'#101923',color:'white'}}><p style={{color:'#e39a50'}}>404 / NOT FOUND</p><h1 style={{font:'700 clamp(45px,8vw,90px) Manrope'}}>This page is off the map.</h1><Link to="/" style={{color:'#e39a50'}}>Return home →</Link></section>}
