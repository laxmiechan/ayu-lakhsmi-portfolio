import {siteContent} from '../data/siteContent';

export default function Contact() {
  return <section id="contact" className="section contact"><div className="container contact-grid">
    <div className="contact-copy">
      <div className="section-label light"><span>06</span> Contact</div>
      <p className="eyebrow">START A CONVERSATION</p><h2>Let’s turn complex data into clearer decisions.</h2>
      <p>{siteContent.availability}</p>
      <div className="contact-details"><a href={siteContent.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span>View profile ↗</a><div><span>Based in</span>{siteContent.location}</div></div>
    </div>
    <div className="contact-panel">
      <p className="contact-panel-kicker">HAVE A BRIEF IN MIND?</p><h3>Tell me what you're trying to solve.</h3>
      <p>Research, reporting, audience strategy, or a digital project that needs a clearer path from idea to delivery.</p>
      <a className="button studio-primary" href={siteContent.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span>↗</span></a>
      <a className="contact-cv-link" href={import.meta.env.BASE_URL + 'assets/cv/Ayu-Lakhsmi-Public-CV.pdf'} target="_blank" rel="noopener noreferrer">View my public CV ↗</a>
    </div>
  </div></section>;
}
