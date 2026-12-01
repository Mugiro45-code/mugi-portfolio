// Every fact on the page lives here, so updating the portfolio is one file.

export const person = {
  first: 'Mugi',
  second: 'lan',
  name: 'Mugilan S',
  role: 'Senior Associate, Technology at Bhumi',
  city: 'Tamil Nadu, India · open to remote',
  email: 'contact@mugilan.tech',
  status: 'Open to freelance projects and to connect',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mugilan-developer' },
    { label: 'GitHub', href: 'https://github.com/Mugiro45-code' },
    { label: 'Instagram', href: 'https://www.instagram.com/mugiro_45/' },
  ],
};

export const work = [
  {
    id: 'bhumi-clubs',
    year: '2025–now',
    title: 'Bhumi Clubs',
    fact: 'Live at hub.bhumi.club',
    href: 'https://hub.bhumi.club',
    field: '#e1ac10',
    ink: '#0b0b0b',
    summary:
      'The volunteer platform for Bhumi, India’s largest youth-led volunteering NGO: clubs, campaigns and the Bhumi Campus Awards on one role-based system.',
    stack: 'React · Supabase · Edge Functions · Apps Script',
  },
  {
    id: 'selten-one',
    year: '2025–26',
    title: 'Selten ONE hospital system',
    fact: 'Next.js · FastAPI · PostgreSQL',
    field: '#24338f',
    ink: '#ffffff',
    summary:
      'A configurable hospital management system: patients, appointments, OP/IP workflow, pharmacy, billing and reports, with a dynamic module builder.',
    stack: 'Next.js · Python FastAPI · PostgreSQL · Docker · VPS',
  },
  {
    id: 'billing',
    year: '2025',
    title: 'Billing and inventory',
    fact: 'React · Laravel · MySQL',
    field: '#d9d6cc',
    ink: '#0b0b0b',
    summary:
      'Invoicing, GST reports, stock tracking and role-based access for a business’s daily counter and back office.',
    stack: 'React.js · Laravel · MySQL · Linux VPS',
  },
  {
    id: 'campus-awards',
    year: '2026',
    title: 'Bhumi Campus Awards',
    fact: 'Jury portal and OTP voting',
    field: '#0b0b0b',
    ink: '#e1ac10',
    ui: 'jury',
    summary:
      'The full awards lifecycle: applications, college outreach, jury scoring in rounds, OTP-verified public voting and summit registration.',
    stack: 'Part of Bhumi Clubs',
  },
];

export const modules = [
  {
    name: 'The problem',
    tone: '#c9a24a',
    ui: 'sheets',
    text: 'Weekend classes in shelter homes were logged in spreadsheets and forms. Data drifted, impact was hard to report and leads saw little.',
  },
  {
    name: 'Clubs and volunteers',
    tone: '#b8b39a',
    ui: 'hierarchy',
    text: 'Clubs, zones and districts with centres mapped to each club. Attendance by centre and subject, with students marked in the same step.',
  },
  {
    name: 'Campaigns',
    tone: '#d1b98a',
    ui: 'referral',
    text: 'Public sign-up with no account, a PIN-protected coordinator portal and a referral engine feeding a live leaderboard with tiers.',
  },
  {
    name: 'Campus Awards',
    tone: '#a9b0a4',
    ui: 'jury',
    text: 'Applications, jury assignment, scoring in rounds, OTP-verified public voting and summit registration, with a full audit trail.',
  },
  {
    name: 'Automation',
    tone: '#c7b7a0',
    ui: 'pipeline',
    text: 'Referrals flow JotForm to Sheets to Apps Script to a Supabase Edge Function; confirmation and OTP emails send themselves.',
  },
];

export const bhumiDetails = [
  'Six levels of access, from Admin through District, Zonal and Club Leads to Members and Volunteers.',
  'Dashboards for each role: club health, contribution history, check-ins and leaderboards.',
  'Onboarding, invites and bulk import, including volunteers without Google accounts.',
  'UTM campaign analytics, impact report collection and a full audit log.',
];

export const experience = [
  {
    org: 'Bhumi',
    role: 'Senior Associate, Technology',
    when: 'Jul 2026 – now',
    text: 'Leading the technology behind Bhumi’s volunteer network: the Bhumi Clubs platform, campaigns and the Campus Awards.',
  },
  {
    org: 'Selten Technologies',
    role: 'Software Engineer',
    when: 'May 2025 – Jun 2026',
    text: 'Built HMS, CRM, billing, inventory and e-commerce systems in FastAPI, Laravel, PostgreSQL and MySQL. Best Performer Award, 2025.',
  },
  {
    org: 'Bluekoode Solutions',
    role: 'MERN stack development intern',
    when: '2024 – 2025',
    text: 'Built and refined features across MongoDB, Express, React and Node, with API integration and database-backed workflows.',
  },
  {
    org: 'Alagappa University',
    role: 'M.Sc. Information Technology, distance',
    when: '2025 – 2027',
    text: 'Postgraduate study alongside full-time work, through the university’s distance education programme.',
  },
  {
    org: 'Alagappa University',
    role: 'B.Voc. Software Development',
    when: '2022 – 2025',
    text: 'Three years of software development, with NSS service and the Youth Parliament running alongside.',
  },
];

export const honours = [
  'Changemaker of the Year 2025–26, Bhumi',
  'Best Performer, Selten Technologies',
  'NSS National Integration Camp',
  'Youth Parliament, three years',
  'State Adventure Camp',
  'Zonal President, Bhumi Tiruchirappalli',
];

export const service = [
  {
    name: 'Zonal President, Bhumi Tiruchirappalli',
    when: '2024 – now',
    text: 'I oversee volunteer clubs across the zone and lead engagement and outreach. Named Changemaker of the Year 2025–26.',
    img: '/img/mugilan-portrait.jpg',
    alt: 'Mugilan S smiling, in a light blue shirt',
    own: true,
  },
  {
    name: 'NSS volunteer and state representative',
    when: '2022 – 2025',
    text: 'Three years of NSS service; one of ten from Tamil Nadu chosen for the Government of India’s National Integration Camp.',
    img: '/img/national-service-schemes-nss.jpg',
    alt: 'A group of NSS volunteers in uniform outside a college building',
  },
  {
    name: 'Youth Parliament delegate',
    when: 'Three years running',
    text: 'One of two students from Alagappa University selected for the National Youth Parliament Scheme.',
    img: '/img/parliament-of-india-seen-from-rajpath.jpg',
    alt: 'The Parliament of India seen across lawns from Rajpath',
  },
];

export const stack = [
  ['Backend', 'Python FastAPI, PHP Laravel, Node and Express, REST APIs, Event-driven workflows'],
  ['Frontend', 'React, Next.js, React Native, TypeScript, Tailwind CSS'],
  ['Data', 'PostgreSQL, MySQL, MongoDB, MSSQL, Supabase'],
  ['Shipping', 'Docker, CI/CD, Linux VPS, Git and GitHub, Figma'],
];

export const credits = [
  ['Free Education for Underprivileged children', 'Tapas Kumar Halder', 'CC BY 4.0', 'https://commons.wikimedia.org/w/index.php?curid=179934561'],
  ['National Service Schemes (NSS)', 'Lalit Mohan thakur63591', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/w/index.php?curid=96349400'],
  ['Parliament of India seen from Rajpath', 'Sivashankar96', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/w/index.php?curid=21737327'],
];
