import {useCallback, useEffect, useRef, useState} from 'react';
import {projects} from '../data/projects';

const anonymizationNotice = 'The written case study summarizes the scope and methods. All displayed graphics are illustrative reconstructions made for this public portfolio, not client report screenshots or actual results.';

function Visual({project, src, alt, modal = false}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  const showImage = project.assetsAvailable && src && !failed;

  return (
    <div className={`project-visual ${project.accent} ${modal ? 'report-page' : ''}`}>
      {showImage && <img src={src} alt={alt} onError={() => setFailed(true)} />}
      {!showImage && <div className="visual-fallback"><span>{project.index}</span><i>INTELLIGENCE / REPORT</i><b>{project.title}</b><em>Preview being prepared</em></div>}
    </div>
  );
}

function ZoomViewer({project, src, page, onClose}) {
  const closeButton = useRef(null);
  useEffect(() => {
    closeButton.current?.focus();
    const handleKey = event => event.key === 'Escape' && onClose();
    addEventListener('keydown', handleKey);
    return () => removeEventListener('keydown', handleKey);
  }, [onClose]);

  return <div className="zoom-overlay" role="dialog" aria-modal="true" aria-label={`Zoomed ${project.imageLabel} page ${page + 1}`} onMouseDown={event => event.target === event.currentTarget && onClose()}><button ref={closeButton} onClick={onClose} aria-label="Close image zoom">×</button><div className="zoom-scroll" onMouseDown={event => event.target === event.currentTarget && onClose()}><img src={src} alt={`${project.imageLabel} page ${page + 1}`} /></div></div>;
}

function Modal({project, onClose, onMove}) {
  const [page, setPage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [galleryFailed, setGalleryFailed] = useState(false);
  const dialog = useRef(null);
  const previouslyFocused = useRef(null);
  const count = project.gallery.length;

  useEffect(() => { setPage(0); setZoomed(false); setGalleryFailed(false); }, [project.id]);
  useEffect(() => { if (page >= count) setPage(Math.max(0, count - 1)); }, [count, page]);

  useEffect(() => {
    previouslyFocused.current = document.activeElement;
    document.body.classList.add('modal-active');
    dialog.current?.focus();
    return () => { document.body.classList.remove('modal-active'); previouslyFocused.current?.focus(); };
  }, []);

  useEffect(() => {
    const onKeyDown = event => {
      if (zoomed) return;
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' && page < count - 1) setPage(current => current + 1);
      if (event.key === 'ArrowLeft' && page > 0) setPage(current => current - 1);
      if (event.key === 'Tab' && dialog.current) {
        const focusable = [...dialog.current.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    addEventListener('keydown', onKeyDown);
    return () => removeEventListener('keydown', onKeyDown);
  }, [count, onClose, page, zoomed]);

  const changePage = direction => { setGalleryFailed(false); setPage(current => Math.min(count - 1, Math.max(0, current + direction))); };
  const hasGallery = count > 0;

  return <div className="modal-overlay" onMouseDown={event => event.target === event.currentTarget && onClose()}><div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex="-1" ref={dialog}><button className="modal-close" onClick={onClose} aria-label="Close project">×</button><div className="modal-gallery">{hasGallery ? <><button className="gallery-image" onClick={() => !galleryFailed && setZoomed(true)} aria-label={`Zoom ${project.imageLabel} page ${page + 1}`}><div className="project-visual report-page">{!galleryFailed ? <img src={project.gallery[page]} alt={`${project.imageLabel} page ${page + 1}`} onError={() => setGalleryFailed(true)} /> : <div className="visual-fallback"><i>INTELLIGENCE / REPORT</i><b>{project.title}</b><em>Preview being prepared</em></div>}</div></button>{count > 1 && <><button className="gallery-arrow prev" onClick={() => changePage(-1)} disabled={page === 0} aria-label="Previous screenshot">←</button><button className="gallery-arrow next" onClick={() => changePage(1)} disabled={page === count - 1} aria-label="Next screenshot">→</button><div className="gallery-dots" aria-label="Report pages">{project.gallery.map((_, index) => <button key={index} className={index === page ? 'active' : ''} onClick={() => { setGalleryFailed(false); setPage(index); }} aria-label={`View ${project.imageLabel} page ${index + 1}`} />)}</div></>}<span className="page-indicator" aria-live="polite">{page + 1} / {count}</span></> : <Visual project={project} alt="" modal />}</div><div className="modal-copy"><p className="eyebrow">{project.sector}</p><h2 id="modal-title">{project.title}</h2><p>{project.description}</p><p className="anonymization-notice">{anonymizationNotice}</p><dl><div><dt>Role</dt><dd>{project.role}</dd></div><div><dt>Scope</dt><dd>{project.scope}</dd></div><div><dt>Output</dt><dd>{project.output}</dd></div></dl><div className="modal-project-nav"><button onClick={() => onMove(-1)} aria-label="Previous project">← Previous</button><span>{project.index} / {String(projects.length).padStart(2, '0')}</span><button onClick={() => onMove(1)} aria-label="Next project">Next →</button></div></div></div>{zoomed && <ZoomViewer project={project} src={project.gallery[page]} page={page} onClose={() => setZoomed(false)} />}</div>;
}

export default function SelectedWork({active, setActive}) {
  const closeModal = useCallback(() => setActive(null), [setActive]);
  const move = direction => setActive(current => (current + direction + projects.length) % projects.length);
  return <section id="work" className="section work"><div className="container"><div className="section-label"><span>03</span> Selected Work</div><div className="section-heading"><div><p className="eyebrow">CASE STUDIES</p><h2>What I’ve worked on</h2></div><p className="confidentiality">These public case studies show my approach and deliverables through illustrative visuals. Original client reports, identifying details, and performance figures are not published.</p></div><div className="project-grid studio-case-grid">{projects.map((project, index) => <button className="project-card" key={project.id} onClick={() => setActive(index)} aria-label={`Open case study: ${project.title}`}><Visual project={project} src={project.cover} alt={`${project.imageLabel} cover`} /><div className="project-meta"><div><span>{project.sector}</span><small>ILLUSTRATIVE CASE STUDY</small></div><h3>{project.title}</h3><p>{project.role}</p><b>View case study</b></div></button>)}</div></div>{active !== null && <Modal key={projects[active].id} project={projects[active]} onClose={closeModal} onMove={move} />}</section>;
}
