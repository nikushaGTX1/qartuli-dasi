import { Dict } from './ka';

/** English texts — same structure as ka.ts. */
export const en: Dict = {
  brand: {
    name: 'Kartuli Dasi',
    sub: 'POLITICAL PARTY',
    logoAlt: 'Kartuli Dasi logo',
  },

  common: {
    skip: 'Skip to main content',
    join: 'Join us',
    more: 'Read more →',
    all: 'All',
    home: 'Home',
    newWindow: 'opens in a new window',
    language: 'Choose language',
    menu: 'Menu',
    closeMenu: 'Close menu',
    mainMenu: 'Main menu',
    quickNav: 'Quick navigation',
    breadcrumb: 'Breadcrumb',
    close: 'Close',
    hotline: 'Hotline',
    swipe: 'Swipe →',
  },

  contact: {
    address: '15 Tskneti Highway, Tbilisi',
    hours: 'Monday – Saturday, 12:00 – 20:00',
  },

  nav: {
    home: 'Home',
    about: 'About us',
    program: 'Program',
    news: 'News',
    archive: 'Archive',
    team: 'Team',
    regions: 'Regions',
    contact: 'Contact',
  },

  titles: {
    home: 'Kartuli Dasi',
    about: 'About us',
    program: 'Program',
    news: 'News',
    newsItem: 'News',
    archive: 'Video archive',
    team: 'Team',
    regions: 'Regions',
    contact: 'Contact',
    join: 'Join',
    notFound: 'Page not found',
  },

  hero: {
    eyebrow: 'Political party · Founded in January 2007',
    title: 'Social justice and national interests',
    text: 'Kartuli Dasi is an opposition political party founded in 2007 by Jondi Bagaturia. We combine a left-wing economic vision with a strong national position.',
    primary: 'Join us',
    secondary: 'Our program →',
    imageAlt: 'Kartuli Dasi emblem',
  },

  quick: {
    label: 'Quick links',
    items: [
      { title: 'About us', short: 'About us', hint: 'History and charter' },
      { title: 'Our program', short: 'Program', hint: 'Core principles' },
      { title: 'News', short: 'News', hint: 'Statements and videos' },
      { title: 'Regional offices', short: 'Regions', hint: 'Find the nearest one' },
    ],
  },

  news: {
    title: 'News',
    subtitle: 'Statements, meetings, regional events and videos.',
    all: 'All news →',
    filterLabel: 'Category filter',
    empty: 'There is no news in this category yet.',
    pages: 'Pages',
    categories: {
      statement: 'Statement',
      meeting: 'Meeting',
      regions: 'Regions',
      video: 'Video',
    },
    placeholder: {
      title: '[News headline]',
      summary: '[Short summary of the story, two or three lines.]',
      date: '[Date]',
      body: [
        '[First paragraph — what happened, where and when.]',
        '[Second paragraph — details, participants and the party’s position.]',
        '[Third paragraph — next steps or conclusion.]',
      ],
    },
    share: 'Share:',
    copy: 'Copy link',
    copied: 'Copied ✓',
    related: 'More news',
    notFound: 'News item not found',
    notFoundCrumb: 'Not found',
    back: 'Back to news',
  },

  program: {
    title: 'Our program',
    intro:
      'Kartuli Dasi’s policy rests on five core principles: a fair economy, national interests, restoring territorial integrity, protecting the nation’s wealth and Georgian traditions.',
    toc: 'Contents',
    tocLabel: 'Program contents',
    pdf: 'Download PDF',
    details: '[Detailed description of the principle — specific initiatives and goals.]',
    principles: [
      {
        id: 'social-justice',
        title: 'Social justice',
        text: 'A left-wing economic vision: fair working conditions, decent pay and social protection for everyone.',
      },
      {
        id: 'national-interests',
        title: 'National interests',
        text: 'Georgia’s interests come first — state policy must serve the Georgian people.',
      },
      {
        id: 'territorial-integrity',
        title: 'Restoring territorial integrity',
        text: 'Restoring Georgia’s territorial integrity — the return of Abkhazia and Samachablo — is one of the country’s most important national tasks.',
      },
      {
        id: 'national-wealth',
        title: 'National wealth',
        text: 'The party supports the nationalisation of companies and property bought by foreigners.',
      },
      {
        id: 'traditional-values',
        title: 'Traditional values',
        text: 'Protecting and cherishing the Georgian family, language, faith and culture.',
      },
    ],
  },

  history: {
    title: 'Our history',
    items: [
      {
        date: 'January 2007',
        title: 'A new beginning',
        text: 'Jondi Bagaturia founds Kartuli Dasi — a left-wing political party with a strong national direction.',
      },
      {
        date: 'November 2007',
        title: 'United Opposition',
        text: 'Kartuli Dasi joins the United Opposition (United National Council).',
      },
      {
        date: '2008',
        title: 'In Parliament',
        text: 'Jondi Bagaturia is elected to Parliament in the parliamentary elections. The party soon leaves the alliance, disagreeing with its tactic of boycotting Parliament.',
      },
      {
        date: 'Since 2012',
        title: 'An independent path',
        text: 'Kartuli Dasi runs in parliamentary elections on its own.',
      },
    ],
  },

  chairman: {
    eyebrow: 'Party chairman',
    short: 'Chairman',
    name: 'Jondi Bagaturia',
    role: 'Founder and chairman of the party',
    bio: 'Jondi Bagaturia founded Kartuli Dasi in January 2007. In the 2008 parliamentary elections he was elected a Member of the Parliament of Georgia.',
    photo: 'Chairman’s portrait',
    meetTeam: 'Meet the team →',
  },

  join: {
    title: 'Become a member of Kartuli Dasi',
    text: 'Join Kartuli Dasi — take part in local meetings, party activities and elections. Fill in the form and we will get in touch.',
    firstName: 'First name',
    lastName: 'Last name',
    phone: 'Phone',
    region: 'Region',
    regionPick: 'Choose a region',
    consent: 'I agree to the processing of my personal data',
    submit: 'Join',
    errors: {
      firstName: 'Please enter your first name',
      lastName: 'Please enter your last name',
      phone: 'Please enter a valid number',
      region: 'Please choose a region',
      consent: 'Your consent is required',
    },
    thanks: 'Thank you!',
    received: 'Your application has been received. We will contact you soon.',
    again: 'New application',
    pageTitle: 'Join',
    pageSubtitle: 'Become a member of Kartuli Dasi and help shape the country’s future.',
    reasons: [
      { title: 'Volunteering', text: 'Take part in party campaigns and events.' },
      { title: 'Local meetings', text: 'Meet party members in your city and region.' },
      { title: 'Elections', text: 'Help us at elections — as an observer or an activist.' },
    ],
  },

  archive: {
    title: 'Video archive',
    crumb: 'Archive',
    subtitle: 'Kartuli Dasi representatives on television — interviews, debates and reports.',
    teaserText: 'Our TV appearances — interviews, debates and reports.',
    all: 'Full archive →',
    filterLabel: 'Video type',
    kinds: {
      interview: 'Interview',
      debate: 'Debate',
      speech: 'Speech',
      report: 'Report',
    },
    empty: 'There are no videos in this category yet.',
    more: 'Show more',
    play: 'Play video',
    soon: 'Video coming soon',
    placeholder: {
      title: '[Video title]',
      show: '[TV show]',
      channel: '[Channel]',
      date: '[Date]',
    },
  },

  about: {
    title: 'About us',
    subtitle: 'Kartuli Dasi is an opposition political party that combines a left-wing economic vision with a strong national position.',
    whoTitle: 'Who we are',
    paragraphs: [
      'Kartuli Dasi was founded in January 2007 by Jondi Bagaturia.',
      'The party is a left-wing opposition force with a strong national direction. Our policy is built on social justice, national interests, protecting the nation’s wealth and Georgian traditions.',
      '[Additional text about the party’s mission and goals.]',
    ],
    programBtn: 'Our program',
    charter: 'Party charter (PDF)',
    facts: [
      { label: 'Founded', value: 'January 2007' },
      { label: 'Chairman', value: 'Jondi Bagaturia' },
      { label: 'Political direction', value: 'Left-wing, national' },
      { label: 'Status', value: 'Opposition party' },
    ],
    ctaTitle: 'Meet our team',
    ctaBtn: 'Team →',
  },

  team: {
    title: 'Team',
    subtitle: 'The people who lead the work of Kartuli Dasi.',
    boardTitle: 'Political council and leadership',
    photo: 'Chairman’s photo',
    namePlaceholder: '[Full name]',
    roles: [
      '[General secretary]',
      '[Political council member]',
      '[Political council member]',
      '[Head of press office]',
      '[Head of youth wing]',
      '[Regional coordinator]',
    ],
  },

  regions: {
    title: 'Regions',
    subtitle: 'Find the Kartuli Dasi office in your region and join us locally.',
    addressPlaceholder: '[Office address]',
    phonePlaceholder: '[Phone]',
    list: [
      { region: 'Tbilisi', center: 'Tbilisi' },
      { region: 'Adjara', center: 'Batumi' },
      { region: 'Guria', center: 'Ozurgeti' },
      { region: 'Imereti', center: 'Kutaisi' },
      { region: 'Kakheti', center: 'Telavi' },
      { region: 'Mtskheta-Mtianeti', center: 'Mtskheta' },
      { region: 'Racha-Lechkhumi and Kvemo Svaneti', center: 'Ambrolauri' },
      { region: 'Samegrelo-Zemo Svaneti', center: 'Zugdidi' },
      { region: 'Samtskhe-Javakheti', center: 'Akhaltsikhe' },
      { region: 'Kvemo Kartli', center: 'Rustavi' },
      { region: 'Shida Kartli', center: 'Gori' },
    ],
  },

  contactPage: {
    title: 'Contact',
    subtitle: 'Have a question or a suggestion? Write to us or give us a call.',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    hours: 'Opening hours',
    mapTitle: 'Kartuli Dasi office on the map',
    follow: 'Follow us on social media',
    write: 'Write to us',
    name: 'Name',
    subject: 'Subject',
    message: 'Message',
    send: 'Send',
    sent: 'Thank you! Your message has been sent.',
    again: 'New message',
    errors: {
      name: 'Please enter your name',
      email: 'Please enter a valid email',
      message: 'The message is too short',
    },
  },

  footer: {
    follow: 'Follow us',
    party: 'Party',
    media: 'Media',
    archive: 'Video archive',
    joinLink: 'Join',
    donate: 'Donate',
    newsletter: 'Subscribe to our news',
    emailPh: 'Email',
    subscribe: 'Subscribe',
    subscribed: 'Thank you! You are now subscribed.',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    donationRules: 'Donation rules',
  },

  notFound: {
    title: 'Page not found',
    text: 'The link may have changed or the page may have been removed.',
    back: 'Back to the home page',
  },
};
