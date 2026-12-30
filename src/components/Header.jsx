import {useEffect, useState} from 'react';
import {siteContent} from '../data/siteContent';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(scrollY > 24);
    update();
    addEventListener('scroll', update, {passive: true});
    return () => removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const onKeyDown = event => event.key === 'Escape' && setOpen(false);
    const onResize = () => innerWidth > 768 && setOpen(false);
    addEventListener('keydown', onKeyDown);
    addEventListener('resize', onResize, {passive: true});
    return () => {
      removeEventListener('keydown', onKeyDown);
      removeEventListener('resize', onResize);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <a className="brand" href="#home" aria-label="Go to home" onClick={closeMenu}>
        <span className="monogram">{siteContent.monogram}</span>
        <span><b>{siteContent.name}</b><small>{siteContent.headerSubtitle}</small></span>
      </a>
      <nav aria-label="Primary navigation" id="main-menu">
        {siteContent.nav.map(item => <a href={item.href} onClick={closeMenu} key={item.href}>{item.label}</a>)}
        <a href="#contact" className="button button-small" onClick={closeMenu}>Contact Me</a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(current => !current)} aria-expanded={open} aria-controls="main-menu" aria-label="Toggle navigation"><span /><span /></button>
    </header>
  );
}
