const asset = file => import.meta.env.BASE_URL + 'assets/cases/' + file;
export const projects = [
  {
    id:'project-01',index:'01',title:'Public Sector Conversation Intelligence',sector:'Government & Public Sector Institution',
    role:'Data Analysis, Sentiment Mapping, Narrative Analysis, and Strategic Reporting',
    scope:'Public sentiment, issue clusters, media distribution, stakeholder narratives, reputational pressure, and communication priorities.',
    output:'Executive summary, sentiment mapping, issue deep dives, stakeholder interpretation, and strategic recommendations.',
    description:'A structured intelligence study of public conversation, emerging issues, stakeholder narratives, and communication priorities.',
    imageLabel:'Public sector intelligence report',cover:asset('case-01-cover.svg'),
    gallery:[asset('case-01-cover.svg'),asset('case-01-method.svg'),asset('case-01-output.svg')],
    assetsAvailable:true,accent:'purple'
  },
  {
    id:'project-02',index:'02',title:'Digital Financial Platform Intelligence',sector:'Digital Financial Services Platform',
    role:'Social Intelligence, Competitive Analysis, and Digital Performance Reporting',
    scope:'Share of voice, sentiment, competitor positioning, campaign performance, channel behavior, consumer concerns, and industry signals.',
    output:'Competitive intelligence report, audience analysis, performance dashboard, and action plan.',
    description:'A competitive intelligence study connecting market conversation, audience behavior, channel performance, and industry signals.',
    imageLabel:'Digital financial platform report',cover:asset('case-02-cover.svg'),
    gallery:[asset('case-02-cover.svg'),asset('case-02-method.svg'),asset('case-02-output.svg')],
    assetsAvailable:true,accent:'cyan'
  },
  {
    id:'project-03',index:'03',title:'Reputation Crisis & Narrative Analysis',sector:'National Media & Entertainment Group',
    role:'Crisis Intelligence, Reputation Analysis, and Strategic Communication Assessment',
    scope:'Crisis trigger, escalation timeline, public sentiment, stakeholder response, media framing, reputational impact, and recovery signals.',
    output:'Crisis chronology, risk mapping, stakeholder analysis, narrative assessment, and response recommendations.',
    description:'An evidence-led assessment of crisis escalation, public response, media framing, reputational impact, and recovery signals.',
    imageLabel:'Reputation crisis analysis report',cover:asset('case-03-cover.svg'),
    gallery:[asset('case-03-cover.svg'),asset('case-03-method.svg'),asset('case-03-output.svg')],
    assetsAvailable:true,accent:'pink'
  },
  {
    id:'project-04',index:'04',title:'Campaign & Audience Engagement Intelligence',sector:'Sports, Youth & Entertainment Platform',
    role:'Audience Analysis, Campaign Performance, and Engagement Strategy',
    scope:'Share of voice, audience comments, content performance, platform efficiency, campaign dependency, community behavior, and growth opportunities.',
    output:'Audience insight report, content performance analysis, campaign evaluation, and strategic recommendations.',
    description:'An audience intelligence study translating community behavior, content performance, and campaign signals into growth opportunities.',
    imageLabel:'Campaign engagement intelligence report',cover:asset('case-04-cover.svg'),
    gallery:[asset('case-04-cover.svg'),asset('case-04-method.svg'),asset('case-04-output.svg')],
    assetsAvailable:true,accent:'violet'
  }
];
