export const VERIFICATION_TIERS = {
  CANON: { label: 'CANON', tone: 'border-amber-400/40 text-amber-200 bg-amber-500/10' },
  VARIANT: { label: 'VARIANT / MULTIVERSE', tone: 'border-emerald-400/40 text-emerald-200 bg-emerald-500/10' },
  CURRENT: { label: 'CURRENT RELEASE', tone: 'border-sky-400/40 text-sky-200 bg-sky-500/10' },
  SPECULATION: { label: 'SPECULATION', tone: 'border-zinc-500/40 text-zinc-300 bg-zinc-800/60' },
};

export const THOR_ERAS = [
  { year: '2011', title: 'Thor', realm: 'Asgard & New Mexico', tier: 'CANON', summary: 'Stripped of Mjolnir for arrogance; regains worthiness through self-sacrifice.' },
  { year: '2017', title: 'Thor: Ragnarok', realm: 'Sakaar & Asgard', tier: 'CANON', summary: 'Loses Mjolnir, eye, and realm; unlocks innate lightning and realizes Asgard is a people.' },
  { year: '2018–19', title: 'Infinity War & Endgame', realm: 'Nidavellir & Earth', tier: 'CANON', summary: 'Forges Stormbreaker, endures grief, and reclaims worthiness through Frigga.' },
  { year: '2026', title: 'Avengers: Doomsday', realm: 'End of Time / Valhalla', tier: 'CURRENT', summary: 'Confronts Doctor Doom with Odinforce lightning; official status updates list Valhalla.' },
];

export const LOKI_ERAS = [
  { year: '2011–18', title: 'Sacred Timeline Arc', realm: 'Asgard to Sanctuary II', tier: 'CANON', summary: 'From Frost Giant revelation and rivalry to his final stand protecting Thor.' },
  { year: '2021–23', title: 'TVA & God of Stories', realm: 'Citadel at the End of Time', tier: 'VARIANT', summary: 'Accepts Glorious Purpose and weaves temporal strands into a living Yggdrasil tree.' },
  { year: '2026', title: 'Avengers: Doomsday', realm: 'Yggdrasil / Valhalla', tier: 'CURRENT', summary: 'World Heart breached during Doom incursion; official character status reflects Valhalla.' },
];

export const BROTHERHOOD_MOMENTS = [
  {
    era: 'Asgard Youth',
    source: 'Ragnarok Lore',
    tier: 'CANON',
    quote: '“We were eight when I shifted into a snake.”',
    context: 'Playful cruelty masking early rivalry and fear of standing in Thor’s shadow.',
  },
  {
    era: 'Stark Tower Aftermath',
    source: 'The Avengers (2012)',
    tier: 'CANON',
    quote: '“He’s my brother.”',
    context: 'Thor refuses to abandon hope even as Loki’s pride fractures their trust.',
  },
  {
    era: 'The Elevator Truce',
    source: 'Thor: Ragnarok (2017)',
    tier: 'CANON',
    quote: '“Get help.”',
    context: 'Comedy and muscle memory bridge years of betrayal before Asgard falls.',
  },
  {
    era: 'Sanctuary II',
    source: 'Avengers: Infinity War (2018)',
    tier: 'CANON',
    quote: '“The sun will shine on us again.”',
    context: 'A quiet vow turned into an elegy as Loki dies defending his brother.',
  },
];

export const DIALOGUES = [
  { id: 'd1', category: 'Brotherhood', source: 'Thor: Ragnarok (2017)', tier: 'CANON', line: '“We’re not doing ‘Get help.’”', note: 'Shared comedic shorthand after years of estrangement.' },
  { id: 'd2', category: 'Sacrifice', source: 'Avengers: Infinity War (2018)', tier: 'CANON', line: '“I assure you, brother, the sun will shine on us again.”', note: 'Loki’s final words on the Sacred Timeline.' },
  { id: 'd3', category: 'Destiny', source: 'Loki S2 Finale (2023)', tier: 'VARIANT', line: '“For you. For all of us.”', note: 'Variant Loki’s ascent into the God of Stories.' },
  { id: 'd4', category: 'Doomsday', source: 'Archive Spotlight — “Find me, brother”', tier: 'SPECULATION', line: 'Treat fan-circulated “Find me, brother” edits as tribute/speculation unless verified in official script releases.', note: 'Explicitly separated from confirmed canon in the UI.' },
];

export const GALLERY_ITEMS = [
  { id: 'g1', title: 'Odinforce Storm', category: 'Thor', realm: 'thunder', caption: 'Golden lightning arc over dark Asgardian slate.' },
  { id: 'g2', title: 'Yggdrasil Loom', category: 'Loki', realm: 'stories', caption: 'Emerald branches woven across fractured timelines.' },
  { id: 'g3', title: 'Two Realms, One Bond', category: 'Together', realm: 'eternity', caption: 'Gold and emerald converging at the center spine.' },
  { id: 'g4', title: 'Valhalla Horizon', category: 'Doomsday', realm: 'eternity', caption: 'Post-release status archive marker (Dec 2026).' },
];

export const LEGACY_PILLARS = [
  'Brotherhood', 'Family', 'Redemption', 'Forgiveness',
  'Sacrifice', 'Identity', 'Destiny', 'Love Beyond Rivalry',
];