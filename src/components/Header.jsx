import { useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { navigation, profile } from "../data/profile";

export default function Header({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Dork Meas home"><span className="brand-mark">D</span><span>DORK MEAS<span className="brand-dot">.</span></span></a>
      <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
        {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
        <a className="header-cta" href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15}/></a>
        <button className="icon-button menu-toggle" onClick={() => setOpen(value => !value)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      </div>
    </header>
  );
}