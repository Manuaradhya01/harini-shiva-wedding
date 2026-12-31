export const WEDDING = {
  invocation: '|| Sri Ganesha Namaha ||',
  closingMantra: '|| Shubhamastu ||',
  coupleShort: 'Harini & Shiva Prasad',
  monogramLeft: 'H',
  monogramRight: 'S',
  bride: {
    prefix: 'Chi. Sou.',
    name: 'Harini L',
    parents: ['Smt. P. Renuka', 'Sri S. Lingaraj'],
    relationLabel: 'Daughter of',
  },
  groom: {
    prefix: 'Chi. Ry.',
    name: 'Shiva Prasad S.U.',
    parents: ['Smt. Prema Kumari M.S.', 'Sri Umapathy S.R.'],
    relationLabel: 'Son of',
  },
  brothers: 'Mr. Manoranjan L & Mr. Poorna Prasad S.U.',
  tagline: 'Together with their families, warmly invite you to celebrate their wedding.',
  closingNote:
    'Your gracious presence and blessings will make our celebration truly memorable.',
  dateSummary: '10th & 11th February 2027',
  muhurthamIso: '2027-02-11T10:30:00+05:30',
  venue: {
    name: 'Sri Manjunatha Swamy Kalyana Mantapa',
    addressLine1: 'Kattamnallur Cross, Hoskote,',
    addressLine2: 'Whitefield Road, Bengaluru',
    fullAddress:
      'Sri Manjunatha Swamy Kalyana Mantapa, Kattamnallur Cross, Hoskote, Whitefield Road, Bengaluru',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sri+Manjunatha+Swamy+Kalyana+Mantapa+Kattamnallur+Cross+Hoskote+Whitefield+Road',
    embedUrl:
      'https://maps.google.com/maps?q=Sri%20Manjunatha%20Swamy%20Kalyana%20Mantapa,%20Kattamnallur%20Cross,%20Hoskote,%20Whitefield%20Road,%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  events: [
    {
      id: 'reception',
      title: 'Reception',
      subtitle: 'Evening of Celebration & Blessings',
      date: 'Wednesday, 10 February 2027',
      time: '6:30 PM onwards',
      note: 'Dinner & musical evening to celebrate with family and friends.',
      calendar: {
        text: 'Wedding Reception – Harini & Shiva Prasad',
        dates: '20270210T183000/20270210T223000',
        details:
          'You are warmly invited to the wedding reception of Chi. Sou. Harini L & Chi. Ry. Shiva Prasad S.U. at Sri Manjunatha Swamy Kalyana Mantapa, Kattamnallur Cross, Hoskote, Whitefield Road, Bengaluru.',
      },
    },
    {
      id: 'muhurtham',
      title: 'Muhurtham',
      subtitle: 'The Auspicious Wedding Ceremony',
      date: 'Thursday, 11 February 2027',
      time: '10:30 AM – 11:30 AM',
      note: 'Followed by traditional South Indian wedding feast.',
      calendar: {
        text: 'Wedding Muhurtham – Harini & Shiva Prasad',
        dates: '20270211T103000/20270211T113000',
        details:
          'With the blessings of elders, join us for the auspicious Muhurtham of Chi. Sou. Harini L & Chi. Ry. Shiva Prasad S.U. at Sri Manjunatha Swamy Kalyana Mantapa, Kattamnallur Cross, Hoskote, Whitefield Road, Bengaluru.',
      },
    },
  ],
} as const;

export function buildGoogleCalendarUrl(event: (typeof WEDDING.events)[number]): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.calendar.text,
    dates: event.calendar.dates,
    ctz: 'Asia/Kolkata',
    details: event.calendar.details,
    location: WEDDING.venue.fullAddress,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
