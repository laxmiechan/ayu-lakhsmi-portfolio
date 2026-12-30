import {useEffect, useRef, useState} from 'react';
import {projects} from '../data/projects';
import './SignalReel.css';

const themes = [
  {title: 'Public Conversations', label: 'SOCIAL LISTENING', color: '#c7bbff', ink: '#282046', detail: 'Map the conversation'},
  {title: 'Digital Finance', label: 'MARKET INTELLIGENCE', color: '#b4f0d8', ink: '#18362a', detail: 'See the market in context'},
  {title: 'Reputation & Crisis', label: 'NARRATIVE ANALYSIS', color: '#ffc4d8', ink: '#432838', detail: 'Follow the turning points'},
  {title: 'Campaigns & Audiences', label: 'AUDIENCE INTELLIGENCE', color: '#f7deab', ink: '#48321f', detail: 'See what resonated'},
];
const count = themes.length;
const wrap = n => ((n + count / 2) % count + count) % count - count / 2;

function ChartMark({index}) {
  return (
    <svg viewBox="0 0 160 100" fill="none" aria-hidden="true">
      <path d="M9 23h142M9 50h142M9 77h142M40 10v80M80 10v80M120 10v80" stroke="currentColor" strokeOpacity=".19"/>
      {index === 0 && <g stroke="currentColor" strokeWidth="1.8"><path d="m32 64 35-35 26 37 33-20M32 64l61 2-26-37 59 17" opacity=".48"/>{[[32,64],[67,29],[93,66],[126,46]].map(([x,y],i)=><circle key={x} cx={x} cy={y} r={i===1?10:6} fill={i===1?'currentColor':'var(--reel-color)'}/>)}</g>}
      {index === 1 && <g fill="currentColor">{[25,38,29,55,48,68].map((h,i)=><rect key={i} x={20+i*21} y={84-h} width="12" height={h} rx="3" opacity={.45+i*.11}/>)}</g>}
      {index === 2 && <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="M10 70h24l13-11 12 7 15-22 12 13 12-35 15 32 15-7 18 10" strokeWidth="2.6"/><circle cx="98" cy="22" r="7" fill="var(--reel-color)" strokeWidth="2"/></g>}
      {index === 3 && <g stroke="currentColor" strokeLinecap="round" strokeWidth="2"><path d="m14 75 31-10 23-16 17 8 34-32 26-9"/><path d="m14 79 32-4 21-6 19 3 33-16 26-8" opacity=".4"/><circle cx="119" cy="25" r="6" fill="var(--reel-color)"/></g>}
    </svg>
  );
}

export default function SignalReel({onOpen}) {
  const band = useRef(null);
  const cards = useRef([]);
  const pausedByUser = useRef(false);
  const hovering = useRef(false);
  const hasFocus = useRef(false);
  const suppressClick = useRef(false);
  const state = useRef({position: .45, target: null, coast: 0, pitch: 210, width: 0, active: false, reduced: false, drag: null, visible: false});
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const el = band.current;
    const s = state.current;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const layout = () => {
      s.width = el.clientWidth;
      s.pitch = cards.current[0].offsetWidth + (s.width < 540 ? 8 : 15);
    };
    const paint = () => {
      const reach = Math.max(.8, s.width / (2 * s.pitch));
      cards.current.forEach((card, i) => {
        const phase = wrap(i - s.position);
        const x = phase * s.pitch;
        const bias = s.reduced ? 0 : Math.min(1, Math.abs(phase) / reach);
        const y = 9 + 26 * bias ** 1.65;
        const rotate = phase < 0 ? -10 * bias : 10 * bias;
        card.style.zIndex = String(10 - Math.round(Math.abs(phase)*3));
        card.style.transform = `translate3d(calc(-50% + ${x}px), ${y}px, 0) rotate(${rotate}deg) scale(${1.03 - .11*bias*bias})`;
      });
    };
    const resize = new ResizeObserver(() => { layout(); paint(); });
    const observer = new IntersectionObserver(([entry]) => { s.visible = entry.isIntersecting; });
    const motion = () => { s.reduced = media.matches; s.target = null; s.coast = 0; setReduced(media.matches); paint(); };
    resize.observe(el);
    observer.observe(el);
    media.addEventListener('change', motion);
    layout();
    motion();
    el.dataset.ready = 'true';
    let frame;
    let last = performance.now();
    const tick = now => {
      const dt = Math.min((now - last)/1000, .05);
      last = now;
      if (s.visible && !s.drag) {
        if (s.target !== null) {
          s.position += (s.target - s.position) * (1-Math.exp(-10*dt));
          if (Math.abs(s.target - s.position) < .005) { s.position = s.target; s.target = null; }
        } else if (Math.abs(s.coast) > .015) {
          s.position += s.coast * dt;
          s.coast *= Math.exp(-3.2*dt);
        } else if (s.active && !s.reduced && !pausedByUser.current && !hovering.current && !hasFocus.current && !document.body.classList.contains('modal-active')) {
          s.position += 23 / s.pitch * dt;
        }
        if (s.target === null) s.position = wrap(s.position);
      }
      if (s.visible) paint();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect(); media.removeEventListener('change', motion); };
  }, []);

  function move(direction) {
    const s = state.current;
    s.coast = 0;
    const next = Math.round(s.target ?? s.position) + direction;
    if (s.reduced) s.position = next;
    else s.target = next;
  }
  function focusCard(index) {
    const s = state.current;
    s.position += wrap(index - s.position);
    s.target = null;
    s.coast = 0;
  }
  function pointerDown(event) {
    if (event.button !== 0 || state.current.drag) return;
    const s = state.current;
    suppressClick.current = false;
    s.target = null;
    s.coast = 0;
    s.drag = {id:event.pointerId, x:event.clientX, y:event.clientY, lastX:event.clientX, lastAt:event.timeStamp, velocity:0, start:s.position, moved:false};
  }
  function pointerMove(event) {
    const s = state.current;
    const drag = s.drag;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
      drag.moved = true;
      band.current.setPointerCapture(event.pointerId);
      band.current.dataset.dragging = 'true';
    }
    const dt = Math.max(10,event.timeStamp - drag.lastAt);
    drag.velocity = Math.max(-4, Math.min(4, -(event.clientX - drag.lastX) / s.pitch * 1000 / dt));
    drag.lastX = event.clientX;
    drag.lastAt = event.timeStamp;
    s.position = drag.start - dx / s.pitch;
  }
  function pointerEnd(event) {
    const s = state.current;
    const drag = s.drag;
    if (!drag || drag.id !== event.pointerId) return;
    s.drag = null;
    delete band.current.dataset.dragging;
    if (!drag.moved) return;
    suppressClick.current = true;
    if (event.type === 'pointerup' && !s.reduced && event.timeStamp - drag.lastAt < 110) s.coast = drag.velocity;
  }
  function open(index, event) {
    if (suppressClick.current && event.detail !== 0) return;
    onOpen(index);
  }
  function toggle() {
    pausedByUser.current = !pausedByUser.current;
    state.current.active = true;
    if (pausedByUser.current) { state.current.coast = 0; state.current.target = null; }
    setPaused(pausedByUser.current);
  }

  return (
    <div className="signal-reel container" role="region" aria-labelledby="signal-reel-title"
      onPointerEnter={e => { if (e.pointerType === 'mouse') hovering.current = true; }}
      onPointerLeave={e => { if (e.pointerType === 'mouse') hovering.current = false; }}
      onFocus={() => {hasFocus.current = true;}}
      onBlur={e => {if (!e.currentTarget.contains(e.relatedTarget)) hasFocus.current = false;}}>
      <div className="signal-reel-head">
        <div><p className="signal-reel-tag"><i /> THE CASE STUDY REEL</p><h2 id="signal-reel-title">A few signals worth following.</h2></div>
        <p className="signal-reel-note"><svg viewBox="0 0 52 34" aria-hidden="true"><path d="M48 5C37 24 23 27 6 24m0 0 10-7M6 24l11 5"/></svg>Drag to explore</p>
      </div>
      <div className="signal-reel-band" id="signal-reel-cards" ref={band} onAnimationEnd={() => {state.current.active = true;}}
        onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerEnd} onPointerCancel={pointerEnd} onLostPointerCapture={pointerEnd}
        onPointerLeave={() => {if (state.current.drag && !state.current.drag.moved) state.current.drag = null;}}>
        {themes.map((item,i) => (
          <button type="button" key={item.title} ref={el => {cards.current[i]=el;}} className="signal-reel-card"
            style={{'--reel-color':item.color,'--reel-ink':item.ink,'--reel-order':i}}
            aria-label={`Open case study: ${projects[i].title}`} aria-haspopup="dialog"
            onFocus={e => {if (e.currentTarget.matches(':focus-visible')) focusCard(i);}}
            onClick={e => open(i,e)}>
            <span className="signal-card-index">FILE / 0{i+1}</span>
            <ChartMark index={i}/>
            <span className="signal-card-tag">{item.label}</span>
            <strong>{item.title}</strong>
            <span className="signal-card-foot">{item.detail}<span aria-hidden="true">↗</span></span>
          </button>
        ))}
      </div>
      <div className="signal-reel-controls">
        <button type="button" onClick={() => move(-1)} aria-controls="signal-reel-cards" aria-label="Previous case card">←</button>
        {!reduced && <button className="signal-reel-toggle" type="button" onClick={toggle} aria-controls="signal-reel-cards">{paused ? 'Play motion' : 'Pause motion'}</button>}
        <button type="button" onClick={() => move(1)} aria-controls="signal-reel-cards" aria-label="Next case card">→</button>
      </div>
    </div>
  );
}
