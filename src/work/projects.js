// Work showcase content: short on purpose. Full detail lives in the "View project" panel.
// Each project sits on a free-licence Unsplash photo (see reference/photo-credits.md).
// photo.screens lists the device screens in the photo: their four corners in % of the photo
// (top-left, top-right, bottom-right, bottom-left), and which screen layout to draw there.
// Items marked CONFIRM are assumptions to check before launch.

export const projects = [
  {
    id: 'bhumi-clubs',
    title: 'Bhumi Clubs',
    logo: '/img/logos/bhumi-clubs.png',
    accent: '#f28b1e',
    screen: 'bhumi-signin',
    url: 'hub.bhumi.club',
    kind: 'Volunteer engagement platform',
    line: 'The main platform for Bhumi’s volunteer network across India. It replaced scattered spreadsheets, Google Forms and manual follow-ups with one source of truth for volunteers, leads and coordinators.',
    role: 'Full-stack engineer',
    org: 'Bhumi, India’s largest youth-led volunteering NGO',
    year: '2026', // CONFIRM
    stack: ['React', 'Supabase', 'Edge Functions', 'Apps Script', 'JotForm'],
    highlights: [
      'A hierarchy of clubs, zones and districts, with shelter-home centres mapped to each club',
      'Weekend attendance by centre and subject (Present, Absent or Cancelled Class), with students marked in the same step',
      'Dashboards for volunteers, centre leads, club leads and admins: club health, contribution history, check-ins and leaderboards',
      'Six levels of access, from Admin through District, Zonal and Club Leads to Members and Volunteers',
      'Campaigns: public sign-ups, a PIN-protected coordinator portal and a referral engine with a live leaderboard',
      'Automation: a JotForm → Sheets → Apps Script → Supabase referral pipeline, and confirmation emails sent automatically',
    ],
    link: 'https://hub.bhumi.club',
    photo: {
      // your edit: the Bhumi Clubs dashboard on a laptop
      src: '/img/work/bhumi-clubs.jpg', w: 1717, h: 2576, fx: 0.5, fy: 0.24,
      screens: [],
    },
  },
  {
    id: 'campus-awards',
    title: 'Campus Awards',
    logo: '/img/logos/bhumi-clubs.png',
    accent: '#ffb020',
    url: 'hub.bhumi.club',
    kind: 'Awards platform',
    line: 'The Bhumi Campus Awards run end to end: from public applications and college outreach to jury scoring, public voting and the summit.',
    role: 'Full-stack engineer',
    org: 'Bhumi, India’s largest youth-led volunteering NGO',
    year: '2026', // CONFIRM
    stack: ['React', 'Supabase', 'Serverless functions', 'OTP email'],
    highlights: [
      'Public applications across award categories, with college outreach',
      'Live submission tracking: submissions over time and entries by category',
      'A dedicated jury portal: assignment, reassignment, scoring in rounds and an evaluation kit',
      'Public voting verified by OTP, sent by serverless functions',
      'Summit registration, plus coordinator tools for setup, voting oversight, analytics and audit trails',
    ],
    link: 'https://hub.bhumi.club',
    photo: {
      // your edit: the Campus Awards dashboard on a phone
      src: '/img/work/bhumi-clubs-mobile.jpg', w: 1600, h: 2844, fx: 0.5, fy: 0.53,
      screens: [],
    },
  },
  {
    id: 'selten-one',
    title: 'Selten ONE',
    logo: '/img/logos/selten-one.png',
    accent: '#2f6bff',
    kind: 'Hospital management system',
    line: 'Patients, appointments, OP/IP, pharmacy and billing for hospitals, built from configurable modules.',
    role: 'Software engineer',
    org: 'Selten Technologies',
    year: '2025',
    stack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Docker'],
    highlights: [
      'Dynamic module builder and CRUD handler',
      'OP/IP workflow, medical reports and pharmacy',
      'Notification hub with workflow triggers',
    ],
    photo: {
      // your edit: the real Selten ONE dashboard on the screen
      src: '/img/work/selten-one.jpg', w: 1684, h: 2528, fx: 0.72, fy: 0.48,
      screens: [],
    },
  },
  {
    id: 'billing',
    title: 'Billing and Inventory',
    accent: '#19c37d',
    kind: 'Business operations',
    line: 'Customised billing software for a business’s daily counter: invoicing, GST reports and stock tracking.',
    role: 'Software engineer',
    org: 'Selten Technologies',
    year: '2025',
    stack: ['React', 'Laravel', 'MySQL', 'Linux VPS'],
    highlights: ['Billing flows and GST invoicing', 'Inventory and stock tracking', 'Sales analytics and role-based access'],
    photo: {
      // free-licence Unsplash photo of a billing counter (illustrative, not the client's screen)
      src: '/img/work/billing-pos.jpg', w: 2000, h: 1333, fx: 0.4, fy: 0.5,
      screens: [],
    },
  },
  {
    id: 'crm',
    title: 'CRM',
    accent: '#8b5cf6',
    kind: 'Client work',
    line: 'Customised CRM for a client: customer pipelines, contact management and sales tracking.',
    role: 'Software engineer',
    org: 'Selten Technologies',
    year: '2025',
    stack: ['Laravel', 'MySQL'],
    highlights: ['Customer pipelines', 'Contact management', 'Sales tracking and reports'],
    photo: {
      // free-licence Unsplash photo of an analytics dashboard (illustrative, not the client's screen)
      src: '/img/work/crm-dashboard.jpg', w: 2000, h: 1333, fx: 0.5, fy: 0.45,
      screens: [],
    },
  },
];
