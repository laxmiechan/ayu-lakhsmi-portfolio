import './Experience.css';

const career = [
  {title: 'Senior Data Analyst', company: 'Trans Media Sosial', dates: '2018–Present', context: 'Builds reporting systems, tracks audience and competitor signals, and turns findings into recommendations for clients and internal teams.'},
  {title: 'Community Engagement', company: 'PT Bobotoh Indonesia Gemilang', dates: '2020–2023'},
  {title: 'Digital PR & Community Engagement', company: 'BLANJA.com', dates: '2017–2018', context: 'Worked with communities, media, institutions and KOLs on events, digital PR and issue response.'},
  {title: 'Social Media Strategy', company: 'Mediawave Interaktif', dates: '2013–2016'},
];

const strategy = [
  {tag: 'CREATOR PARTNERSHIPS', title: 'KOL Specialist', copy: 'I shortlist creators for audience and format fit, not follower count alone. I compare relevant past work, shape the brief, and review performance against the campaign goal.'},
  {tag: 'COMMUNITY & AMPLIFICATION', title: 'Community Engagement', copy: 'I plan how a campaign reaches communities and coordinate amplification partners (buzzers) and short-form video editors (clippers). I set the brief, review what goes out, and track coordinated activity separately from organic response.'},
];

export default function Experience() {
  return (
    <section className="section career" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <div className="career-intro">
          <div>
            <p className="eyebrow">EXPERIENCE &amp; STRATEGY</p>
            <h2 id="experience-title">From insight to activation.</h2>
            <p className="career-summary">I lead R&amp;D and manage digital projects. I also help campaigns reach the right people, through creator partnerships, community engagement and a plan to measure what worked.</p>
          </div>
          <a className="career-cv" href={import.meta.env.BASE_URL + 'assets/cv/Ayu-Lakhsmi-Public-CV.pdf'} target="_blank" rel="noopener noreferrer">
            <span className="career-cv-mark" aria-hidden="true">PDF</span>
            <span><strong>View CV</strong><small>Public résumé · opens in a new tab</small></span>
          </a>
        </div>
        <div className="career-strategy">
          {strategy.map(item => (
            <article key={item.title}>
              <p>{item.tag}</p><h3>{item.title}</h3><div>{item.copy}</div>
            </article>
          ))}
        </div>
        <div className="career-history">
          <h3>Career timeline</h3>
          <ol>
            {career.map(item => (
              <li key={item.company}>
                <p className="career-dates">{item.dates}</p>
                <div><h4>{item.title}</h4><p className="career-company">{item.company}</p>{item.context && <p className="career-context">{item.context}</p>}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
