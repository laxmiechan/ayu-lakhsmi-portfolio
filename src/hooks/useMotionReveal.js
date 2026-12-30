import {useEffect} from 'react';
export default function useMotionReveal() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const nodes = [...document.querySelectorAll('.section-label,.section-heading,.about-intro,.focus-card,.expertise-card,.career-intro,.career-strategy article,.career-history li,.project-card,.process-line article,.tools-layout>div:first-child,.tools-grid article,.contact-copy,.contact-panel')];
    nodes.forEach((el,i) => {el.classList.add('motion-reveal');el.style.setProperty('--reveal-delay', String((i % 3) * 65)+'ms');});
    const root = document.documentElement;
    const show = el => el.classList.add('motion-visible');
    let observer;
    if (preference.matches || !('IntersectionObserver' in window)) nodes.forEach(show);
    else {
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) if (entry.isIntersecting) {show(entry.target);observer.unobserve(entry.target);}
      }, {threshold:.07,rootMargin:'0px 0px 30px 0px'});
      nodes.forEach(el => observer.observe(el));
    }
    root.classList.add('motion-ready');
    let frame = 0;
    function measure() {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty('--scroll-progress', String(max > 0 ? scrollY / max : 0));
    }
    function schedule() {if (!frame) frame = requestAnimationFrame(measure);}
    function reduce() {if (preference.matches) {nodes.forEach(show);observer?.disconnect();}}
    measure();
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',schedule,{passive:true});
    preference.addEventListener('change',reduce);
    return () => {observer?.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);preference.removeEventListener('change',reduce);root.classList.remove('motion-ready');nodes.forEach(el=>el.classList.remove('motion-reveal','motion-visible'));};
  },[]);
}
