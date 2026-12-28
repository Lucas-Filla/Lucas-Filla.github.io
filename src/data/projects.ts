export type Project = {
  slug: string // end of link
  name: string
  summary: string
  inProgress: boolean
  tags: string[]
  image: string // A picture, GIF or .mp4 from public/images
  still?: string // still image
  imageAlt: string
  about: string
  process: string[]
  result: string[]
  links: { name: string; url: string }[]
}

// In this order. First is opened by default - CURRENTLY FOCUS BUDDY
export const projects: Project[] = [
  {
    slug: 'focus-buddy',
    name: 'Focus Buddy',
    summary: 'Stay focused with a cute focus buddy!',
    inProgress: true,
    tags: ['C++20', 'raylib', 'Win32', 'GoogleTest'],
    image: '/images/focus-buddy-demo.mp4',
    still: '/images/focus-buddy-demo-still.png',
    imageAlt:
      'Focus Buddy demo: a pixel-art cat starts a 25-minute timer, gets angry and pauses it when you get distracted, then resumes when you go back to work',
    about:
      'A pixel-art cat that sits on top of your screen and gets agitated when you wander off task.',
    process: [
      'I sometimes struggle to stay focused while studying for long stretches, but I do much better when I study with someone, or something.',
      'Focus Buddy is that something. It times your session, checks the title of the window you’re using, and reacts when you drift off task. The rules for what counts as a distraction have unit tests that run on every push.',
      'I drew the cat myself in Pixelorama.',
      'The hardest part was keeping the cat on top of everything while its own window stayed see-through. I first tried a green screen trick, where Windows hides one exact color, but it didn’t work at all. Now I draw each frame off-screen, then hand it to a Windows layered window that sets how see-through every pixel is.',
    ],
    result: [
      'Timed sessions, a stopwatch, and idle detection work today on Windows.',
      'Next up: settings and per-class sessions, saved session history, more animations and pets, and classes pulled in from Canvas. After that, buttons to tell the cat when it’s wrong, and a small on-device model that learns from them.',
    ],
    links: [{ name: 'View on GitHub', url: 'https://github.com/Lucas-Filla/focus-buddy' }],
  },
  { //UPDATE AS MORE WORK IS DONE!!!
    slug: 'offbeat',
    name: 'OffBeat',
    summary: 'A running app that distorts your music when you fall off pace.',
    inProgress: true,
    tags: ['C++', 'Swift', 'CMake', 'GoogleTest'],
    image: '/images/offbeat-concept.mp4', 
    still: '/images/offbeat-concept-still.png',
    imageAlt:
      'Concept animation for OffBeat: when a runner’s pace drops below the goal, the music’s waveform turns jagged, then smooths out as they get back on pace',
    about:
      'A running app that keeps you on pace by ear. Hold your goal pace and your music sounds normal. Fall off and it starts to distort.',
    process: [
      'As a runner, I sometimes find it hard to hold my target pace. A lot of runners already listen to music, so OffBeat uses that. You hear when you’re slipping instead of checking your watch or phone.',
      'I don’t have a Mac yet, so I’m building the core in C++ on Windows first. That way, most of the app can be written and tested before I start on the iPhone side.',
    ],
    result: [
      'The core is set up, with tests and automatic builds on Linux and Windows. Next, I’m working on comparing your pace to your goal and distorting the music to match.',
      'The goal is a free iPhone app that fits into your normal running routine.',
    ],
    links: [{ name: 'View on GitHub', url: 'https://github.com/Lucas-Filla/offbeat' }],
  },
  {
    slug: 'sylvasense',
    name: 'SylvaSense-NRT',
    summary: 'A Near-Real-Time Deforestation Tracker via Multi-Spectral U-Net Architecture',
    inProgress: false,
    tags: ['Python', 'PyTorch', 'Rasterio', 'Streamlit'],
    image: '/images/sylvasense-scan.jpg',
    imageAlt:
      'A SylvaSense scan in Pará, Brazil: a satellite photo with new forest loss outlined in red, beside a map of the surrounding 50 km where cleared land forms a fishbone pattern',
    about:
      'A tool that checks each new satellite photo of the Amazon for forest loss. I care a lot about sustainability, so I wanted to build something that helps.',
    process: [
      'Each time a Sentinel-2 satellite passes over, a U-Net I trained in PyTorch compares the new photo with last year’s dry season. It uses visible light, plus infrared that people can’t see.',
      'Clouds and haze can look like clearing, so loss only counts once two clear photos in a row agree.',
      'It also searches the surrounding 50 km for “fishbone” patterns: roads cut into the forest with cleared strips branching off them, like the bones of a fish. They’re a common sign that more clearing will follow.',
    ],
    result: [
      'I replayed May to December 2026 as if it were live, on three regions the model never trained on. It caught all 36 clearings, usually within 5 days of the first clear photo.',
      '82% of the area it flagged was real forest loss, compared to 29% when I only checked for a drop in plant health (NDVI).',
    ],
    links: [{ name: 'View on GitHub', url: 'https://github.com/Lucas-Filla/SylvaSense-NRT' }],
  },
  {
    slug: 'stealthcli',
    name: 'StealthCLI',
    summary: 'Terminal-style AI coding assistant',
    inProgress: false,
    tags: ['Python', 'Bash', 'Groq API'],
    image: '/images/stealthcli-demo.gif',
    still: '/images/stealthcli-demo-still.png',
    imageAlt: 'StealthCLI running in a terminal',
    about:
      'A terminal AI assistant that searches, reads, and edits code without leaving your shell.',
    process: [
      'StealthCLI started as a simple prank on a friend, but I found that it was actually useful. You can ask about your code, find something in a file, or make a quick fix without leaving the terminal.',
      'It’s also good for privacy. If you’re working in a library or coffee shop, anyone glancing at your screen just sees an ordinary terminal. The prompt, the replies, and even the errors look like normal bash.',
      'The hardest part was implementing the file editing. I wanted the AI to make small, exact edits instead of rewriting whole files, which is slow and can break code that already works. The problem is that the AI has to copy the existing text perfectly, and that text might show up in more than one place. To fix this, I made it so an edit only goes through if it matches exactly one spot. If it doesn’t, the AI gets told why and tries again.',
      'It can only open files inside the folder you launched it from. The AI runs on Groq, so any file it reads is sent there.',
    ],
    result: ['Version 1 is finished and installs with one script on Linux and macOS.'],
    links: [{ name: 'View on GitHub', url: 'https://github.com/Lucas-Filla/StealthCLI' }],
  },
  {
    slug: 'lucasfilla-com',
    name: 'lucasfilla.com',
    summary: 'My personal portfolio website. You’re here!',
    inProgress: false,
    tags: ['React', 'TypeScript', 'Vite', 'CSS', 'Figma'],
    image: '/images/lucasfilla-com-demo.mp4',
    still: '/images/lucasfilla-com-demo-still.png',
    imageAlt:
      'Demo of this site: picking a state on the high points map, then the page turning like a book to show the projects',
    about:
      'My personal portfolio website, built with React and Vite and deployed with GitHub Pages. I wanted a place where I could share my projects and who I am.',
    process: [
      'It started as a barebones business-card style website. I was happy for a time, but I’m loyal to improvement.',
      'I’ve always been a big reader, so when I was thinking of unique ways to make a portfolio, a book was the obvious choice.',
      'The first step was to design it in Figma. Working out the layout, colors, and tabs first made building it much more streamlined.',
      'I used React and Vite to turn the design into a working book. The page flips are done with CSS, and each turning page shows the real page behind it, not a blank sheet. My projects and jobs live in simple lists, and blog posts are Markdown files, so adding a new one doesn’t mean touching the design.',
      'A two-page book doesn’t fit on a phone, so phones get one page at a time with the tabs along the bottom.',
    ],
    result: [
      'A book you can flip through on a computer or read on a phone, where every page has its own link.',
    ],
    links: [
      { name: 'View on GitHub', url: 'https://github.com/Lucas-Filla/Lucas-Filla.github.io' },
    ],
  },
  {
    slug: 'snipboard',
    name: 'SnipBoard',
    summary: 'Code Snippet Manager built for a class project',
    inProgress: false,
    tags: ['C++', 'Qt', 'QML', 'SQLite'],
    image: '/images/snipboard-demo.mp4',
    still: '/images/snipboard-demo-still.png',
    imageAlt:
      'SnipBoard demo: searching for a snippet, filtering by tag, copying one, viewing favorites, and adding a new snippet',
    about:
      'A desktop app for saving, tagging, and searching pieces of code you want to reuse, with a VSCode extension. Built with a team for class.',
    process: [
      'In my team I worked on the frontend in QML and helped connect it to the C++ backend. I built the search bar, sorting, favorites, snippet editing, and the grid that shows your snippets.',
      'Copying a snippet to the clipboard was trickier than I expected. I couldn’t get it to work from QML alone, so I wrote a small C++ helper that QML could call.',
      'I learned a lot by working on a team with other students. We each worked on our own branch and required reviews on GitHub, so nobody could merge unreviewed code into main. Merge conflicts still happened a few times, but we solved them on dev before they reached main.',
      'Most of my work was in one large home page file. Next time, I’d split it into smaller pieces, so two people could work on the same page without getting in each other’s way.',
    ],
    result: ['Finished in December 2025.'],
    links: [{ name: 'View on GitHub', url: 'https://github.com/Ohio-University-CS/snipboard' }],
  },
]
