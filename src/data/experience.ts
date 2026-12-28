type Job = {
  place: string
  role: string
  dates: string
  short: string 
  color: string 
  points: string[]
}

export const experience: Job[] = [
  {
    place: 'Ohio University',
    role: 'Student Software Engineer',
    dates: 'Aug 2025 - Present',
    short: 'OU',
    color: '#1f5a41',
    points: [
      'Developed on an Agile team with Git, Dev Containers, and testing workflows.',
      'Engineered a full-stack task manager from Figma designs using Angular, TypeScript, Node.js, and SQL.',
      'Modernized legacy Angular and Node.js apps from start to finish, from Jira issue to deployment.',
    ],
  },
  {
    place: 'The Ohio State University',
    role: 'Undergraduate Research Fellow',
    dates: 'June 2026 - July 2026',
    short: 'OSU',
    color: '#a3262f',
    points: [
      'Built NSF-funded computer vision pipelines with OSU Athletics and Google Engineering to capture athletes’ body measurements and movement using LiDAR and MediaPipe.',
      'Automated body measurement and mobility tests with ARKit, Vertex AI, and NumPy, targeting ±1 cm accuracy without lab equipment.',
      'Built a native iOS app in Swift that lets anyone run the assessments on-device, without special training.',
    ],
  },
]
