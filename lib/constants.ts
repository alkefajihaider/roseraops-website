// Site copy and data. Keep claims to what exists today: a clickable demo with
// made-up data, no app open to the public, no customers, and nothing tested on a real project.
// RoseraOps is for every project manager. Construction is the main market and the worked example.

export const COMPANY = {
  name: 'RoseraOps',
  email: 'roseraops@gmail.com',
  pitch:
    'RoseraOps turns the spreadsheets, invoices and PDFs a project manager already has into one clear list of what needs a decision today.',
};

export const DEMO_URL = '/demo/index.html';

export const MAILTO = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
  'RoseraOps',
)}`;

export const PAGES = [
  { href: '/', label: 'The idea', short: 'Idea' },
  { href: '/how-it-helps/', label: 'How it helps', short: 'How it helps' },
  { href: '/research/', label: 'Market research', short: 'Research' },
  { href: '/about/', label: 'About us', short: 'About us' },
];

export const FILES = [
  { type: 'Excel', name: 'Project tracker' },
  { type: 'SAP export', name: 'Purchase orders' },
  { type: 'PDF', name: 'Supplier invoice' },
  { type: 'PDF', name: 'Packing slip' },
  { type: 'CSV', name: 'Approval log' },
];

// Who RoseraOps is for. Construction leads, because it is the main market.
export const FIELDS = [
  { name: 'Manufacturing', chase: 'Parts, suppliers and inspection dates' },
  { name: 'IT and software', chase: 'Vendors, licenses and sign-offs' },
  { name: 'Healthcare and facilities', chase: 'Equipment, contractors and inspections' },
  { name: 'Events and marketing', chase: 'Venues, vendors and client approvals' },
];

export type Flag = {
  id: string;
  name: string;
  problem: string;
  needed: string;
  supplier: string;
  who: string;
  found: string;
  source: string;
  draft: string;
};

// The same made-up construction project as the demo in public/demo/index.html.
export const FLAGS: Flag[] = [
  {
    id: 'jbox',
    name: 'Junction boxes, 12 inch',
    problem: 'Billed for 250, received 180',
    needed: 'Jan 22',
    supplier: 'Oakridge Cable',
    who: 'Sam',
    found: 'The invoice bills for all 250. The packing slip shows 180.',
    source: 'Invoice PDF, packing slip and order PO-1044',
    draft:
      'Hi Sam, your invoice for PO-1044 bills 250 junction boxes, and we received 180. When will the other 70 arrive, and can you correct the invoice?',
  },
  {
    id: 'gen',
    name: 'Generator control panel',
    problem: 'No answer to 2 follow-ups',
    needed: 'Feb 19',
    supplier: 'Halden Controls',
    who: 'Luis',
    found: 'Two emails went out, on January 4 and January 7. Neither got a reply.',
    source: 'Email history for order PO-1047',
    draft:
      'Hi Luis, this is our third request about the generator control panel on PO-1047. Please confirm the Feb 8 delivery by end of day tomorrow.',
  },
  {
    id: 'msb',
    name: 'Main switchgear MSB-1',
    problem: 'Arrives 11 days too late',
    needed: 'Feb 22',
    supplier: 'Corven Switchgear',
    who: 'Dana',
    found: 'The supplier moved delivery from February 12 to March 5.',
    source: 'Email from Dana about order PO-1041',
    draft:
      'Hi Dana, Mar 5 is 11 days after we need MSB-1 on site. Can you send me options to deliver by Feb 22, with any added cost?',
  },
  {
    id: 'ats',
    name: 'Transfer switch ATS-2',
    problem: 'In production before approval',
    needed: 'Mar 1',
    supplier: 'Pellworth Power',
    who: 'Marcus',
    found: 'The supplier is building it, but the submittal came back "revise and resubmit."',
    source: 'Submittal log, number 014, and email from Marcus',
    draft:
      'Hi Marcus, the submittal for ATS-2 came back "revise and resubmit." Please stop production until we send written approval.',
  },
];

export const BEFORE_AFTER = [
  {
    today: 'Export the tracker and filter it line by line',
    after: 'Drop in the file and see late, missing and short items',
  },
  {
    today: 'Check each invoice against the order and the packing slip',
    after: 'See only the invoices that do not match what arrived',
  },
  {
    today: 'Keep a second approval log, because "Open" does not say who must act',
    after: 'See who has each approval, and for how long',
  },
  {
    today: 'Write a separate email to everyone holding something up',
    after: 'Approve one ready email per person, listing everything they hold',
  },
  {
    today: 'Rewrite the same facts for the boss and for the team',
    after: 'Get a short summary for the boss and a full list for the team',
  },
];

// Every material on the sample project, with the reason where one is flagged.
export const SAMPLE_JOB: { name: string; flag?: string }[] = [
  { name: 'Grounding kit' },
  { name: 'Conduit, 2 inch' },
  { name: 'Junction boxes', flag: 'Short delivery' },
  { name: 'Conduit racks', flag: 'No order' },
  { name: 'Cable tray' },
  { name: 'Equipment stands', flag: 'No order' },
  { name: 'Feeder cable' },
  { name: 'High-bay lights', flag: 'Wrong quantity' },
  { name: 'Disconnect switches' },
  { name: 'Lighting panels' },
  { name: 'Pump starters', flag: 'Product swap' },
  { name: 'Panelboards' },
  { name: 'Transformer T-4' },
  { name: 'Surge protection', flag: 'No order' },
  { name: 'Generator panel', flag: 'No reply' },
  { name: 'Main switchgear', flag: 'Late' },
  { name: 'Exit signs' },
  { name: 'Power meters' },
  { name: 'Occupancy sensors' },
  { name: 'Transfer switch', flag: 'Not approved' },
  { name: 'Battery backup' },
  { name: 'Fire alarm panel' },
  { name: 'Variable drives' },
  { name: 'Busway' },
];

export const STEPS = [
  { title: 'Drop in your files', body: 'Spreadsheets, SAP exports, invoices, packing slips and logs.' },
  { title: 'It connects them', body: 'By item, order and document number. It asks when something does not match.' },
  { title: 'It checks the project', body: 'Dates, quantities, approvals and amounts, against the day each item is needed.' },
  { title: 'You make the calls', body: 'One short list, each item with its source and a drafted email.' },
];

export const AI_HANDLES = [
  'Reading invoices, packing slips and replies',
  'Updating dates, quantities and status',
  'Filing each document with the right item',
  'Drafting follow-ups and the weekly report',
];

export const YOU_DECIDE = [
  'Any date later than the day you need it',
  'Any change to price, quantity or product',
  'A supplier who has ignored two follow-ups',
  'Anything the AI is unsure about',
];

// Published by each company, checked December 26 and 28, 2026.
export const GENERAL_PLATFORMS = [
  {
    name: 'Microsoft Planner',
    what: 'Tasks and dates',
    formats: 'Excel',
    url: 'https://support.microsoft.com/en-us/planner/export-a-plan-to-excel',
  },
  {
    name: 'Smartsheet',
    what: 'Project sheets',
    formats: 'Excel, PDF',
    url: 'https://help.smartsheet.com/articles/770623-exporting-sheets-reports-from-smartsheet',
  },
  {
    name: 'Jira',
    what: 'Work items',
    formats: 'Excel, CSV',
    url: 'https://support.atlassian.com/jira-software-cloud/docs/export-search-results/',
  },
  {
    name: 'Asana',
    what: 'Tasks and dates',
    formats: 'CSV',
    url: 'https://help.asana.com/s/article/project-importing-and-exporting?language=en_US',
  },
  { name: 'SAP', what: 'Purchase orders and invoices', formats: 'Spreadsheet, PDF' },
];

export const CONSTRUCTION_PLATFORMS = [
  {
    name: 'Procore',
    what: 'Submittals',
    formats: 'Excel, CSV, PDF',
    url: 'https://support.procore.com/faq/which-file-formats-are-supported-when-exporting-a-projects-submittals',
  },
  {
    name: 'Trimble ProjectSight',
    what: 'Submittals',
    formats: 'Excel',
    url: 'https://prod.projectsightapp.trimble.com/Web/Web%20Help/en/Content/Online_Help/Records/Document_Control/Submittals.htm',
  },
  {
    name: 'Clearstory',
    what: 'Change order requests',
    formats: 'Excel, CSV, PDF',
    url: 'https://knowledge.clearstory.build/how-to-export-your-cor-log',
  },
  {
    name: 'Autodesk Build',
    what: 'Submittals',
    formats: 'Excel, PDF',
    url: 'https://help.autodesk.com/cloudhelp/ENU/Build-Submittals/files/work-submittals/Export_Submittals.html',
  },
  {
    name: 'Oracle Submittal Exchange',
    what: 'Submittal logs',
    formats: 'Excel',
    url: 'https://docs.oracle.com/en/industries/construction-engineering/primavera-submittal-exchange/design-user-guide/exportinglogdata.html',
  },
];

export const NEXT_UP = [
  { title: 'Cost', body: 'Track quotes, change orders and budget against what was bought.' },
  { title: 'Contracts', body: 'List deadlines and duties, and flag notice dates before they pass.' },
  { title: 'Drawings', body: 'For construction: compare revisions, and flag changes that affect something already ordered.' },
];

export const SOURCES = {
  wellingtone: {
    label: 'Wellingtone, State of Project Management 2026',
    url: 'https://pmworldlibrary.net/wp-content/uploads/2026/03/260316-Wellingtone-state-of-PM-2026-press-release.pdf',
  },
  asana: {
    label: 'Asana, survey of over 10,000 knowledge workers',
    url: 'https://asana.com/resources/why-work-about-work-is-bad',
  },
  smartsheet: {
    label: 'Smartsheet, 2025, more than 650 professionals',
    url: 'https://www.smartsheet.com/content/hidden-cost-of-spreadsheets-report',
  },
  pmi: {
    label: 'Project Management Institute, 2025',
    url: 'https://www.pmi.org/about/press-media/2025/shortage-of-project-talent-endangers-global-growth',
  },
  blsProject: {
    label: 'U.S. Bureau of Labor Statistics, 2025',
    url: 'https://www.bls.gov/ooh/business-and-financial/project-management-specialists.htm',
  },
  fmi: {
    label: 'PlanGrid and FMI, 2018, 599 construction leaders',
    url: 'https://www.autodesk.com/blogs/construction/survey-plangrid-fmi/',
  },
  dodge: {
    label: 'Dodge Data & Analytics for Procore, 2022, 537 specialty contractors',
    url: 'https://mkt-cdn.procore.com/downloads/reports/top-business-issues-SCs.pdf',
  },
  agc: {
    label: 'Associated General Contractors of America, 2026, 1,830 responses',
    url: 'https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf',
  },
  dpr: {
    label: 'DPR Construction, October 2026 forecast',
    url: 'https://www.dpr.com/view/q4-2026-market-conditions-report',
  },
  changeOrders: {
    label: 'Clearstory and Dodge Construction Network, 2026',
    url: 'https://www.clearstory.build/construction-blog/2026-sc-change-order-report',
  },
  spending: {
    label: 'U.S. Census Bureau, October 2026 estimate',
    url: 'https://www.census.gov/construction/c30/current/index.html',
  },
  bls: {
    label: 'U.S. Bureau of Labor Statistics, 2025',
    url: 'https://www.bls.gov/ooh/management/construction-managers.htm',
  },
  census: {
    label: 'Worked out from U.S. Census Bureau 2023 figures, published by Optracs',
    url: 'https://optracs.com/research/',
  },
};

// PlanGrid and FMI, 2018: more than 14 hours a week per person in total.
export const LOST_HOURS = [
  { label: 'Looking for project data', hours: 5.5, shown: '5.5' },
  { label: 'Resolving conflicts', hours: 5, shown: 'Almost 5' },
  { label: 'Fixing mistakes and rework', hours: 4, shown: '4' },
];

// Clearstory and Dodge, 2026: average days for a specialty contractor.
export const CHANGE_ORDER_DAYS = [
  { label: 'to price the change', days: 22 },
  { label: 'to get it signed', days: 26 },
];

export const BELIEFS = [
  {
    title: 'Prune the busywork',
    body: 'Copying, matching and chasing should not fill a day. Software can do that part.',
  },
  {
    title: 'Keep the roots visible',
    body: 'Every flag shows the row, invoice or email it came from, so you can check it yourself.',
  },
  {
    title: 'People make the calls',
    body: 'AI prepares the work. A person decides on dates, money and products, and approves what goes out.',
  },
  {
    title: 'Grow with care',
    body: 'We would rather do a few things well than promise to replace everything you use.',
  },
];

export const STAGE = [
  { label: 'Built', body: 'A clickable demo of the daily routine, using a made-up construction project.' },
  { label: 'Now', body: 'Looking for funding and mentorship to take the idea further, starting with construction.' },
  { label: 'Not yet', body: 'An app open to the public, customers, revenue or measured time savings.' },
];
