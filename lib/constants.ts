// All site copy lives here. Keep claims to what exists today: a clickable demo
// with made-up data, no customers, and no live AI or Procore connection yet.

export const COMPANY = {
  name: 'RoseraOps',
  domain: 'roseraops.com',
  email: 'roseraops@gmail.com',
  pitch:
    'RoseraOps chases every material and submittal on a construction job and tells the project manager only what needs a decision.',
};

export const DEMO_URL = '/demo/index.html';

export const MAILTO = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
  'Try RoseraOps on one job',
)}&body=${encodeURIComponent(
  'Company and trade:\nNumber of active jobs:\nHow you track materials and submittals today:\n',
)}`;

export const NAV_LINKS = [
  { label: 'The problem', href: '#problem' },
  { label: 'How it works', href: '#how' },
  { label: 'With Procore', href: '#procore' },
  { label: 'Founder', href: '#founder' },
  { label: 'Contact', href: '#contact' },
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

// The same made-up job as the demo in public/demo/index.html.
export const FLAGS: Flag[] = [
  {
    id: 'jbox',
    name: 'Junction boxes, 12 inch',
    problem: '180 of 250 received',
    needed: 'Jan 22',
    supplier: 'Oakridge Cable',
    who: 'Sam',
    found: 'The packing slip says 180 shipped. The order says 250.',
    source: 'Packing slip, January 8, and order PO-1044',
    draft:
      'Hi Sam, we received 180 of 250 junction boxes on PO-1044. When will the other 70 arrive? We need them on site by Jan 22.',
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

export const PROBLEM_ROWS = [
  {
    today: 'Export purchasing data and filter it line by line',
    after: 'Drop in the export and see late, missing and short items',
  },
  {
    today: 'Keep a second submittal log, because "Open" does not say who must act',
    after: 'See whose court each submittal is in, and for how long',
  },
  {
    today: 'Match packing slips to orders by hand',
    after: 'See what arrived, what is partial and what is still owed',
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

// Every material on the sample job, with the reason where one is flagged.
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
  {
    title: 'Upload two files',
    body: 'The purchasing export and the submittal log from Procore.',
  },
  {
    title: 'It matches them',
    body: 'By item, order and submittal number. It asks about anything it cannot match.',
  },
  {
    title: 'It checks every date',
    body: 'Each item is compared with the day it is needed on site.',
  },
  {
    title: 'You decide the exceptions',
    body: 'Problems go to one short list, each with a drafted email and its source.',
  },
];

export const AI_HANDLES = [
  'Reading supplier replies and packing slips',
  'Updating dates, quantities and status',
  'Filing each email with the right item',
  'Drafting follow-ups and the weekly report',
];

export const YOU_DECIDE = [
  'Any date later than the day you need it',
  'Any change to price, quantity or product',
  'A supplier who has ignored two follow-ups',
  'Any reply the AI is unsure about',
];

export const DATA_FACTS = [
  {
    title: 'Starts with exported files',
    body: 'A first job needs no Procore login. You choose which files to share.',
  },
  {
    title: 'Nothing sends without you',
    body: 'A person approves every outgoing email at the start.',
  },
  {
    title: 'Every flag shows its source',
    body: 'Open the row, slip or email behind it and check for yourself.',
  },
  {
    title: 'What we do not have yet',
    body: 'A direct Procore connection or a security certification. If you need either, tell us first.',
  },
];

export const NEXT_UP = [
  { title: 'Cost', body: 'Compare quotes, orders and invoices, and flag what does not match.' },
  { title: 'Contracts', body: 'List deadlines and duties, and flag notice dates before they pass.' },
  { title: 'Drawings', body: 'Compare revisions, and flag changes that affect something already ordered.' },
];

export const STAGE = [
  { label: 'Built', body: 'A clickable demo of the full daily routine, using a made-up job.' },
  { label: 'Now', body: 'Finding the first contractors to try it on one real job.' },
  { label: 'Not yet', body: 'Customers, revenue or measured time savings. The first jobs will measure them.' },
];
