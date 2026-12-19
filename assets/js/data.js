/*
  Site content. Edit this file to change text, add projects or reorder them.

  cover = thumbnail in lists; card (optional) = image for the large home-page card.
  Image references look like 'm/<file>|<height>':
    m/  = a Behance project image (1400 px wide)
    c/  = a Behance project cover (808 px wide)
    o/  = a Behance cover at its original size
  Every image is stored in assets/img/ as <letter>-<file name>.webp, so the whole
  site is served from github.io. When you add a project from Behance, list its
  images here and run tools/download_images.py to copy the new ones in.
*/
window.SITE = {
  name: 'Isha Kaydalwar',
  email: 'ishakay201@gmail.com', // shown in the footer; the contact buttons are in index.html
  linkedin: '',         // full LinkedIn URL, optional
  behance: 'https://www.behance.net/ishakaydalwar',
  github: 'https://github.com/ishakay03',
  localImages: true
};

window.PROJECTS = [
  {
    slug: 'tiny-treads',
    title: 'Tiny Treads',
    sub: 'An inclusive physiotherapy ladder that doubles as a toy',
    kind: 'Industrial and toy design',
    year: 2025,
    cover: 'c/785b98239324493.Y3JvcCw5NDYsNzQwLDQ4MCwxMjE.png',
    card: 'm/4896a7239324493.6926e0bfeee10.png|788',
    hero: 'm/21c1a4239324493.6926e0bfec0a6.png|771',
    spec: ['04', 'designers on the team'],
    brief: 'Children with developmental delays reach motor milestones more slowly, and physiotherapy only works if they keep coming back to it. The task was to make gait training something a child actually wants to do.',
    response: 'A gait-training ladder built as a toy. It follows universal design principles, and its pieces reconfigure into different walking layouts, so one kit suits a wide range of children while still giving therapists the exercise they need.',
    specs: [
      ['Year', '2025'],
      ['Type', 'Team project'],
      ['Context', 'National Institute of Design, Madhya Pradesh'],
      ['Guided by', 'Dr. Shikha Agarwal, Mr. Harsh Chandra'],
      ['Team', 'Isha Kaydalwar, Priyanka Agarwal, Utkarsh Vhatkar, Syed Abaan Ali']
    ],
    note: 'The design is going through a patent application, so specific details, dimensions and mechanisms are left out on purpose.',
    film: { type: 'behance', label: 'Watch the project film on Behance' },
    behance: 'https://www.behance.net/gallery/239324493/Tiny-Treads-An-inclusive-Physiotherapy-Ladder',
    images: [
      'm/f74c73239324493.6926e0bfe642b.png|788', 'm/47f34b239324493.6926e0bfe6bd0.png|621',
      'm/62c30f239324493.6926e0bfee01c.png|1041', 'm/061de7239324493.6926e0bfee983.png|654',
      'm/1b951c239324493.6926e0bfe7ddd.png|999', 'm/69486c239324493.6926e0bfe72d7.png|788',
      'm/70841d239324493.6926e0bfebbc3.png|904', 'm/341c4b239324493.6926e0bfe97a3.png|799',
      'm/5b43d3239324493.6926e0bfe77dc.png|996', 'm/e88921239324493.6926e0bfea321.png|1474',
      'm/b6c335239324493.6926e0bfec76d.png|644', 'm/078895239324493.6926e0bfecc24.png|655',
      'm/904911239324493.6926e0bfeaa24.png|1425', 'm/a830a0239324493.6926e0bfeb106.png|755',
      'm/bddcb4239324493.6926e0bfe8ac4.png|540', 'm/94e970239324493.6926e0bfed1ff.png|653',
      'm/bb3281239324493.6926e0bfe9e76.png|912', 'm/403b44239324493.6926e0bfeb5b4.png|559',
      'm/7b33ed239324493.6926e0bfe84bc.png|871', 'm/21c1a4239324493.6926e0bfec0a6.png|771',
      'm/4896a7239324493.6926e0bfeee10.png|788', 'm/abf184239324493.6926e0bfe9196.png|788',
      'm/e78843239324493.6926e0bfed93c.png|846', 'm/81ac35239324493.6926e0bfee503.png|699'
    ]
  },
  {
    slug: 'firststrings',
    title: 'FirstStrings',
    sub: 'A violin learning aid for beginners',
    kind: 'Interaction design',
    year: 2025,
    cover: 'c/bd0ab7239048077.Y3JvcCw4MDgsNjMyLDE5OCwyMzA.png',
    hero: 'o/bd0ab7239048077.Y3JvcCw4MDgsNjMyLDE5OCwyMzA.png|1035',
    heroW: 1727,
    spec: ['02', 'weeks, device and app'],
    brief: 'Learning the violin alone is hard. Beginners hit the same early obstacles, lose confidence and stop practising.',
    response: 'FirstStrings pairs a portable device with an app that gives continuous support and real-time feedback, so learners can practise anytime, anywhere and build skill through a personalised path.',
    specs: [
      ['Year', '2025'],
      ['Duration', '2 weeks'],
      ['Type', 'Team project'],
      ['Team', 'Isha Kaydalwar, Priyanka Agarwal'],
      ['Built with', 'Arduino prototype and app concept']
    ],
    behance: 'https://www.behance.net/gallery/239048077/FirstStrings-A-Violin-Learning-Aid',
    images: [
      'm/67a7ca239048077.6920bc958817d.png|13948', 'm/eea992239048077.6920bc95886e1.png|10568'
    ]
  },
  {
    slug: 'einfach',
    title: 'Einfach',
    sub: 'A two-seater bench in wood and metal',
    kind: 'Furniture design',
    year: 2025,
    cover: 'c/a96fb9223194515.Y3JvcCw2ODUsNTM1LDU5Niw5Ng.jpg',
    hero: 'm/e23bc6223194515.67f4d122bfd41.jpg|710',
    spec: ['02', 'seats, wood and metal'],
    brief: 'Design and model a cost-effective bench using wood and metal.',
    response: 'Einfach, German for “simple”, is a two-seater loveseat that balances wood and metal while using as little of each as it can, for a durable, minimal bench. It is made for semi-outdoor spaces such as patios, verandas and covered balconies in malls, cafés and restaurants.',
    specs: [
      ['Year', '2025'],
      ['Course', 'Furniture Design, NID Madhya Pradesh'],
      ['Tools', 'Autodesk Fusion 360, iMovie'],
      ['Also made', 'An advertisement film for the bench']
    ],
    film: { type: 'behance', label: 'Watch the advertisement on Behance' },
    behance: 'https://www.behance.net/gallery/223194515/Einfach-Furniture-Design',
    images: [
      'm/a907b4223194515.67f4d122c2ac3.jpg|788', 'm/e26b13223194515.67f4d122be686.jpg|788',
      'm/cfc6eb223194515.67f4d122beeca.jpg|788', 'm/9bc86f223194515.67f4d122bdde1.jpg|788',
      'm/47161c223194515.67f4d122bd762.jpg|1325', 'm/dfbd13223194515.67f4d122bf4ef.jpg|1369',
      'm/370f74223194515.67f4d122c1401.jpg|788', 'm/0b6a8a223194515.67f4d122cc972.jpg|732',
      'm/89b8fd223194515.67f4d122c4726.jpg|3352', 'm/714ee3223194515.67f4d122c1a0e.jpg|957',
      'm/e23bc6223194515.67f4d122bfd41.jpg|710', 'm/cc9c37223194515.67f4d122c0bb9.jpg|889',
      'm/2ad27d223194515.67f4d122c32ae.jpg|678', 'm/77a610223194515.67f4d122c0363.jpg|788',
      'm/7594e9223194515.67f4d122c3ed8.jpg|1038', 'm/304a6d223194515.67f4d122c38e8.jpg|1007',
      'm/3eed71223194515.67f4d122c22b4.jpg|1228'
    ]
  },
  {
    slug: 'bridging-the-vocal-gap',
    title: 'Bridging the Vocal Gap',
    sub: 'A systemic study and mapping of linguistic diversity and vitality in India',
    kind: 'System and information design',
    year: 2025,
    cover: 'c/8b2422239715517.Y3JvcCwyOTQ2LDIzMDUsNjQxLDA.jpg',
    hero: 'm/2aa636239715517.692f3e0b346b1.png|1912',
    heroPos: 'center 30%',
    spec: ['04', 'weeks of research'],
    brief: 'An old saying goes “Kos kos par badle paani, chaar kos par vaani”: water changes every mile, and language every four. The study set out to map India’s linguistic diversity and how alive each language still is.',
    response: 'A system study told through illustration and animation: research, mapping and a visual identity built around the word bhasha, meaning language, with an animated film that walks through the findings.',
    specs: [
      ['Year', '2025'],
      ['Duration', '4 weeks'],
      ['Tools', 'Procreate'],
      ['Output', 'System map, identity and animation']
    ],
    film: { type: 'youtube', id: 'xYFGmlUwIfM' },
    behance: 'https://www.behance.net/gallery/239715517/Bridging-the-Vocal-Gap-System-Design',
    images: [
      'm/2aa636239715517.692f3e0b346b1.png|1912', 'm/617658239715517.692f3e0b34ceb.png|14639'
    ]
  },
  {
    slug: 'product-semantics',
    title: 'Product Semantics',
    sub: 'Stoneware whistles, designed in the context of sound',
    kind: 'Ceramics and product semantics',
    year: 2025,
    cover: 'c/111332223210693.67f515c40c736.jpg',
    hero: 'm/bc4c56223210693.67f50a6ccd79b.jpg|788',
    spec: ['02', 'weeks, individual'],
    brief: 'Read a whistle through product semantics, from its purpose (a high pitch made by blowing air into a small opening) down to its details, then make an atypical whistle that sparks curiosity.',
    response: 'Wind instruments became the source of metaphor. Isha took survival whistles apart to learn how they work, then hand-built stoneware tubes, varying diameter, outlet angle and length to find what changes the pitch, and shaped the final whistles from what she learned.',
    specs: [
      ['Year', '2025'],
      ['Duration', '2 weeks'],
      ['Type', 'Individual'],
      ['Course', 'Semantics, Semester 5, NID Madhya Pradesh'],
      ['Guided by', 'Dr. Shikha Agarwal'],
      ['Tools', 'Stoneware clay, Procreate, Procreate Dreams']
    ],
    film: { type: 'behance', label: 'Watch the process animation on Behance' },
    behance: 'https://www.behance.net/gallery/223210693/Product-Semantics',
    images: [
      'm/2f8036223210693.67f506847ead9.jpg|897', 'm/094f29223210693.67f506847dda7.jpg|718',
      'm/3b1e06223210693.67f506847e3dd.jpg|725', 'm/a14d66223210693.67f50a6cccb93.jpg|2061',
      'm/a67ae5223210693.67f50a6ccd106.jpg|788', 'm/bc4c56223210693.67f50a6ccd79b.jpg|788'
    ]
  },
  {
    slug: 'packaging-design',
    title: 'Packaging Design',
    sub: 'A honey gift box and a body-lotion range',
    kind: 'Packaging and identity',
    year: 2025,
    cover: 'c/deee67223191617.Y3JvcCwxMzgwLDEwODAsMCww.png',
    hero: 'm/b121cc223191617.67f4c77c7b7fb.jpg|788',
    spec: ['05', 'honey flavours, one box'],
    brief: 'Two briefs. Package a honey gift set from a given key line drawing for five flavours: lavender, rosemary, orange blossom, wild flower and polyflora. Then design a logo for Daily Essentials and labels for its body lotions: cherry blossom, fragrance-free and sweet vanilla.',
    response: 'A hexagonal gift box with a colour and a wave-cut label for each flavour, and a bottle family for Daily Essentials, a brand positioned as simple solutions for everyday living.',
    specs: [
      ['Year', '2025'],
      ['Deliverables', 'Gift box, labels, logo'],
      ['Tools', 'Adobe Illustrator, Autodesk Fusion, Adobe Dimension, Procreate']
    ],
    behance: 'https://www.behance.net/gallery/223191617/Packaging-Design',
    images: [
      'm/45e71e223191617.67f4c77c79516.png|775', 'm/7475ef223191617.67f4c77c7c300.jpg|1299',
      'm/7c4c50223191617.67f4c77c7999b.jpg|788', 'm/951f1b223191617.67f4c77c7b11a.jpg|788',
      'm/b121cc223191617.67f4c77c7b7fb.jpg|788', 'm/2456c6223191617.67f4c77c79f5c.jpg|788',
      'm/6ef471223191617.67f4c77c7aaa3.jpg|1063', 'm/524882223191617.67f4cc78ccbac.jpg|5525',
      'm/e944ec223191617.67f4cc78cae54.jpg|788', 'm/6e9fa4223191617.67f4cc78cd371.jpg|788',
      'm/05b5e7223191617.67f4cc78cc403.jpg|788', 'm/779b8c223191617.67f4cc78cbe81.jpg|788',
      'm/7dee05223191617.67f4cc78cdb58.jpg|788', 'm/5bcfd6223191617.67f4cc78cb613.jpg|1048'
    ]
  },
  {
    slug: 'dimore-internship',
    title: 'Dimore',
    sub: 'Two months designing with tiles at Dimore, surfaces and beyond',
    kind: 'Internship',
    year: 2025,
    cover: 'c/4fff8e239938689.Y3JvcCw3NjYsNTk5LDAsMA.png',
    hero: 'm/b55f4e239938689.6933cbed9b2a3.png|788',
    heroPos: '80% center',
    spec: ['02', 'months in industry'],
    brief: 'An internship at Dimore, a surfaces company, working across exhibition, gifting and décor, and packaging.',
    response: 'The work included a tile stand that is easy to take to exhibitions: it assembles on site, holds an 8 × 4 ft tile, packs down to 4 × 4 ft, offers three viewing angles and leaves space at the top for lights between wooden panels.',
    specs: [
      ['Dates', '12 May – 12 July 2025'],
      ['Company', 'Dimore'],
      ['Areas', 'Exhibition, gifting and décor, packaging']
    ],
    behance: 'https://www.behance.net/gallery/239938689/Internship-at-Dimore-(Tiles)',
    images: [
      'm/b55f4e239938689.6933cbed9b2a3.png|788', 'm/2c8dca239938689.6933cbed9b847.png|788',
      'm/cde9ad239938689.6933cbed9bdad.png|788', 'm/2e16bd239938689.6933cbed9cac2.png|788',
      'm/97c72d239938689.6933cbed9d6ee.png|788', 'm/a928bf239938689.6933cbed9d1b4.png|788',
      'm/f76f19239938689.6933cbed9c4e5.png|788'
    ]
  },
  {
    slug: 'logo-design-2025',
    title: 'Logo Design 2025',
    sub: 'Identities for AstraEdge FX, MuraliChem and Circle',
    kind: 'Logo and identity',
    year: 2025,
    cover: 'c/f3970e223442691.694912eb8bd12.jpg',
    hero: 'm/5e19bf223442691.67f8b327ba718.png|2151',
    heroPos: 'center 8%',
    spec: ['03', 'identities'],
    brief: 'Logo and identity work for three businesses, each with its own palette and applications.',
    response: 'AstraEdge FX pairs a bull and a bear with rising bars. MuraliChem gets a molecular M and the line “Leading to Green Chemistry”, carried onto business cards. Circle is worked through a set of colourways.',
    specs: [
      ['Year', '2025'],
      ['Tools', 'Adobe Illustrator']
    ],
    behance: 'https://www.behance.net/gallery/223442691/Logo-Design-l-2025',
    images: [
      'm/6f7221223442691.67f8b327b92f2.png|766', 'm/9164ee223442691.67f8b327ba246.png|1314',
      'm/5e19bf223442691.67f8b327ba718.png|2151', 'm/b6e6d4223442691.67f8b327b9af7.png|2815'
    ]
  }
];
