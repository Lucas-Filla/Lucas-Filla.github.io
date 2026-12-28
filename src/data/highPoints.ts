export type Photo = {
  src: string
  alt: string
  focus?: string // Part to keep in view on the small card, like '50% 15%' (left-right, top-bottom)
}

type HighPoint = {
  state: string
  date: string
  photos: Photo[] 
}

export const highPoints: HighPoint[] = [
  {
    state: 'Vermont',
    date: 'July 17, 2025',
    photos: [
      {
        src: '/images/high-points/vermont-1.jpg',
        alt: 'Me (Lucas) on the ridge of Mount Mansfield, with a green valley behind',
        focus: '50% 15%',
      },
      {
        src: '/images/high-points/vermont-2.jpg',
        alt: 'The Brass U.S. Geological Survey Summit marker',
      },
      {
        src: '/images/high-points/vermont-3.jpg',
        alt: 'View along the ridge of Mount Mansfield. Lowk epic photo.',
      },
    ],
  },
  {
    state: 'New Hampshire',
    date: 'July 21, 2025',
    photos: [
      {
        src: '/images/high-points/new-hampshire-1.jpg',
        alt: 'Me (Lucas) bundled up in the fog beside the Mount Washington summit sign',
      },
    ],
  },
  {
    state: 'Maine',
    date: 'July 22, 2025',
    photos: [
      {
        src: '/images/high-points/maine-1.jpg',
        alt: 'Me (Lucas) balancing on the wooden Katahdin summit sign',
      },
    ],
  },
  {
    state: 'West Virginia',
    date: 'November 8, 2025',
    photos: [
      {
        src: '/images/high-points/west-virginia-1.jpg',
        alt: 'Me (Lucas) beside the West Virginia Spruce Knob highpoint sign, reading "Welcome to the Top of the Mountain State", elevation 4,863 feet',
        focus: '50% 33%',
      },
    ],
  },
  {
    state: 'Tennessee',
    date: 'December 31, 2025',
    photos: [
      {
        src: '/images/high-points/tennessee-1.jpg',
        alt: 'Me and my dad at the top of Kuwohi\'s observation tower',
      },
      {
        src: '/images/high-points/tennessee-2.jpg',
        alt: 'Me (Lucas) walking up the curved concrete ramp to the Kuwohi observation tower',
      },
    ],
  },
  {
    state: 'New York',
    date: 'August 9, 2026',
    photos: [
      {
        src: '/images/high-points/new-york-1.jpg',
        alt: 'Me and my dad on the summit of Mount Marcy',
      },
      {
        src: '/images/high-points/new-york-2.jpg',
        alt: 'Me (Lucas) on a boulder looking out over the Adirondacks',
      },
      {
        src: '/images/high-points/new-york-3.jpg',
        alt: 'Bronze U.S. Coast and Geodetic Survey Summit marker set in the rock',
      },
    ],
  },
  {
    state: 'Delaware',
    date: 'August 10, 2026',
    photos: [
      {
        src: '/images/high-points/delaware-1.jpg',
        alt: 'Me (Lucas) lounging on a roadside bench next to the blue Ebright Azimuth sign, elevation 447.85 feet',
      },
    ],
  },
]
