/* Lovelace Photo Co. — UI kit sample content & imagery.
   Photos are Unsplash URLs used purely as realistic placeholders for the
   recreation; swap for Brian's real galleries in production. */
window.LPC_DATA = {
  img: (id, w) => `https://images.unsplash.com/photo-${id}?w=${w||800}&q=80&auto=format&fit=crop`,
  gallery: [
    '1519741497674-611481863552',
    '1469371670807-013ccf25f16a',
    '1606216794074-735e91aa2c92',
    '1511285560929-80b456fea0bc',
  ],
  work: [
    { id: '1519741497674-611481863552', couple: 'Jordan & Sam',  location: 'Ojai',        date: 'Oct 2025', featured: true,  h: 320 },
    { id: '1465495976277-4387d4b0b4c6', couple: 'Maya & Theo',   location: 'Malibu',      date: 'Sep 2025', h: 240 },
    { id: '1522673607200-164d1b6ce486', couple: 'Priya & Alex',  location: 'Pasadena',    date: 'Aug 2025', h: 300 },
    { id: '1583939003579-730e3918a45a', couple: 'Rhea & Nico',   location: 'Joshua Tree', date: 'Jun 2025', h: 260 },
    { id: '1537633552985-df8429e8048b', couple: 'Lena & Cruz',   location: 'Santa Barbara', date: 'May 2025', h: 280 },
    { id: '1511285560929-80b456fea0bc', couple: 'Quinn & Eli',   location: 'Topanga',     date: 'Apr 2025', h: 230 },
  ],
  venues: [
    { id: '1494774157365-9e04c6720e47', kicker: 'Ojai Valley',     title: 'The Ranch at Live Oak', body: 'Golden-hour ceremony lawn under century oaks.' },
    { id: '1465495976277-4387d4b0b4c6', kicker: 'Malibu Coast',    title: 'Cielo Farms',           body: 'Hilltop vineyard with an ocean horizon at dusk.' },
    { id: '1606216794074-735e91aa2c92', kicker: 'Downtown LA',     title: 'The Millwick',          body: 'Industrial courtyard wrapped in string light.' },
  ],
  packages: [
    { name: 'The Half Day', price: '$3,200', cadence: 'starting', blurb: 'the highlights',
      features: ['6 hours coverage', 'One photographer', '350+ edited images', 'Online gallery'], featured: false, value: 'half-day' },
    { name: 'The Full Day', price: '$5,400', cadence: 'starting', blurb: 'the whole story',
      features: ['10 hours coverage', 'Two photographers', '600+ edited images', 'Engagement session', 'Heirloom print box'], featured: true, value: 'full-day' },
    { name: 'The Weekend', price: '$8,900', cadence: 'starting', blurb: 'every moment',
      features: ['Rehearsal + wedding day', 'Two photographers', '1000+ edited images', 'Engagement + welcome party', 'Album + parent albums'], featured: false, value: 'weekend' },
  ],
  process: [
    { step: '01', title: 'We meet', body: 'Coffee or a call — no pressure, just getting to know you and your day.' },
    { step: '02', title: 'We plan', body: 'A loose timeline so the day breathes. I shoot the in-between, not a shot list.' },
    { step: '03', title: 'We shoot', body: 'I disappear into the day. You forget I am there. That is when it gets honest.' },
    { step: '04', title: 'You relive it', body: 'A hand-edited gallery in 4 weeks, plus an heirloom print box of the best frames.' },
  ],
  instax: [
    { id: '1519741497674-611481863552', caption: 'first look' },
    { id: '1469371670807-013ccf25f16a', caption: 'the vows' },
    { id: '1606216794074-735e91aa2c92', caption: 'golden hour' },
    { id: '1522673607200-164d1b6ce486', caption: 'last dance' },
    { id: '1583939003579-730e3918a45a', caption: 'just married' },
    { id: '1537633552985-df8429e8048b', caption: 'the getaway' },
  ],
  stats: [
    { value: '180+',  label: 'Weddings shot' },
    { value: '9 yrs', label: 'Behind the lens' },
    { value: 'LA',    label: 'Based, travel ready' },
    { value: '4 wks', label: 'Gallery delivery' },
  ],
};
