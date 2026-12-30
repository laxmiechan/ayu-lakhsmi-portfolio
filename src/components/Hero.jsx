import {useRef} from 'react';
import SignalReel from './SignalReel';
import {siteContent} from '../data/siteContent';
import mascot from '../assets/identity/laxmie-desk.webp';

function SignalDesk() {
  const stage = useRef(null);
  function move(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = stage.current;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width - .5).toFixed(3));
    el.style.setProperty('--my', ((event.clientY - rect.top) / rect.height - .5).toFixed(3));
  }
  function reset() {
    stage.current.style.setProperty('--mx', '0');
    stage.current.style.setProperty('--my', '0');
  }
  return (
    <figure ref={stage} className="studio-art motion-desk" onPointerMove={move} onPointerLeave={reset} aria-label="Illustrated research desk">
      <div className="studio-art-caption" aria-hidden="true"><span><i/> SIGNAL DESK</span><span>FIELD NOTES / 01</span></div>
      <div className="desk-grid" aria-hidden="true"/>
      <span className="studio-art-type" aria-hidden="true">Make<br/>sense.</span>
      <div className="desk-halo" aria-hidden="true"/>
      <div className="desk-portrait">
        <img src={mascot} alt="Stylized 3D illustration of Ayu at a laptop, beside a small bar chart" width="960" height="960" fetchPriority="high"/>
      </div>
      <div className="desk-signal desk-signal-a" aria-hidden="true">
        <span>01 / LISTEN</span><strong>Find the signal</strong>
        <svg viewBox="0 0 112 28" fill="none"><path d="M2 22 16 22 25 11 37 17 48 4 60 16 74 8 84 15 110 2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="110" cy="2" r="2" fill="currentColor"/></svg>
      </div>
      <div className="desk-signal desk-signal-b" aria-hidden="true"><span>02 / CONNECT</span><div className="desk-bars">{[13,26,18,39,31,47].map((h,i)=><i key={i} style={{'--bar-height':h+'px','--bar-index':i}}/>)}</div><strong>See the pattern</strong></div>
      <div className="desk-signal desk-signal-c" aria-hidden="true"><span>03 / DELIVER</span><strong>Clear next step <b>↗</b></strong></div>
      <figcaption>Research → insight → action.</figcaption>
    </figure>
  );
}

export default function Hero({onOpenProject}) {
  return (
    <section className="hero hero-studio" id="home" aria-labelledby="hero-title">
      <div className="hero-grid container">
        <div className="hero-copy">
          <p className="studio-kicker hero-enter" style={{'--enter-delay':'0ms'}}><i/> RESEARCH · ANALYSIS · DELIVERY</p>
          <h1 id="hero-title"><span className="hero-line"><span>From a noisy feed</span></span><span className="hero-line hero-line-two"><em>to a clear next step.</em></span></h1>
          <p className="hero-description hero-enter" style={{'--enter-delay':'230ms'}}>{siteContent.heroDescription}</p>
          <div className="hero-actions hero-enter" style={{'--enter-delay':'340ms'}}>
            <a className="button studio-primary" href="#work">Explore selected work <span aria-hidden="true">↗</span></a>
            <a className="button button-ghost" href="#contact">Get in touch</a>
          </div>
          <a className="career-jump hero-enter" style={{'--enter-delay':'440ms'}} href="#experience">Experience &amp; CV <span aria-hidden="true">↘</span></a>
        </div>
        <SignalDesk/>
      </div>
      <SignalReel onOpen={onOpenProject} />
    </section>
  );
}
