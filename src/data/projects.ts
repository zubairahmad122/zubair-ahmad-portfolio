export type ProjectMedia =
  | { kind: 'screenshot'; src: string; alt: string }
  | { kind: 'phones'; screens: { src: string; alt: string }[] }
  | { kind: 'diagram'; title: string; steps: { label: string; detail: string }[] }

export type Project = {
  slug: string
  name: string
  subtitle: string
  role: string
  year?: string
  flagship?: boolean
  summary: string
  highlights: string[]
  note?: string
  stack: string[]
  media: ProjectMedia
  shot?: { src: string; alt: string }
  links?: { href: string; label: string }[]
}

export const projects: Project[] = [
  {
    slug: 'agent-adda',
    name: 'Agent Adda',
    subtitle: 'AI multi-model chat & agentic platform',
    role: 'Independent product',
    year: '2026',
    flagship: true,
    summary:
      'A chat app where a LangGraph agent orchestrates Gemini or Grok, searches the live web when it needs to, and remembers what matters about you across conversations through a separate memory agent.',
    highlights: [
      'Two agents, two jobs: a chat agent calls tools and live web search; a separate agent extracts facts worth remembering.',
      'Search results are fed back into the same run, so the model continues its answer from retrieved information and streams it token by token.',
      'Conversations are persisted with a PostgreSQL checkpointer and restored by thread ID, instead of resending the full history.',
      'Long-term RAG memory: Gemini embeddings stored in pgvector, with the five closest saved facts retrieved for each response.',
      'Better Auth sign-in (email, Google, GitHub), Prisma, private user threads, and profile and memory controls.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'LangGraph', 'LangChain', 'Gemini', 'Grok', 'PostgreSQL', 'pgvector', 'Prisma', 'Better Auth'],
    media: {
      kind: 'diagram',
      title: 'How one message flows',
      steps: [
        { label: 'Chat agent', detail: 'LangGraph orchestrates Gemini or Grok and decides when to call tools.' },
        { label: 'Live web search', detail: 'Results return into the same run; the answer streams token by token.' },
        { label: 'Memory agent', detail: 'A separate agent extracts facts worth remembering from the conversation.' },
        { label: 'pgvector recall', detail: 'Gemini embeddings; the five closest saved facts inform each reply.' },
        { label: 'PostgreSQL checkpointer', detail: 'Conversation state is restored by thread ID, not by resending history.' },
      ],
    },
    shot: { src: '/projects/agent-adda/chat.webp', alt: 'Agent Adda chat interface with model picker, sidebar and prompt box' },
    links: [{ href: 'https://www.loom.com/share/b48fa8b039584c26ba7b235afd741c94', label: 'Watch demo video' }],
  },
  {
    slug: 'engrave-me-now',
    name: 'Engrave Me Now',
    subtitle: 'AI-enhanced e-commerce ordering platform',
    role: 'Full-Stack AI Engineer · Independent',
    year: '2026',
    summary:
      'The complete ordering platform for a laser-engraving business, built from architecture to release: three kinds of users, payments, and an AI support agent that answers from live order, product and policy data.',
    highlights: [
      'Separate customer, wholesale and staff workflows.',
      'A LangChain support agent with custom tools for order status, product specifications and store policies, so answers come from real data rather than guesses.',
      'Supabase Auth plus PostgreSQL Row Level Security, so each role’s access rules are enforced in the database itself.',
      'Stripe and PayPal payments, Google Places address lookup and transactional emails.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'LangChain', 'Stripe', 'PayPal'],
    media: {
      kind: 'screenshot',
      src: '/projects/engrave-me-now/hero.webp',
      alt: 'Engrave Me Now ordering platform homepage',
    },
  },
  {
    slug: 'stache-cups',
    name: 'Stache Cups Customizer',
    subtitle: 'Interactive 2D/3D product customizer',
    role: 'Frontend Developer · IKONIC',
    summary:
      'A real-time product customizer that keeps a 2D design canvas and a 3D preview in sync, with Shopify product and variant data driving the options on offer.',
    highlights: [
      'Live 2D canvas (Konva.js) and 3D preview (Three.js) updating together as the user designs.',
      'Shopify product and variant data integrated into the customizer.',
      'Built with design, backend and QA teams.',
    ],
    stack: ['Nuxt.js', 'Three.js', 'Konva.js', 'Shopify'],
    media: {
      kind: 'screenshot',
      src: '/projects/stachecups/customizer.webp',
      alt: 'Stache Cups real-time 2D/3D product customizer interface',
    },
  },
  {
    slug: 'well-mode',
    name: 'Well Mode',
    subtitle: 'Published mobile wellness application',
    role: 'Independent developer',
    summary:
      'A published app for eye care and daily screen habits, with guided eye breaks, a focus timer, sleep routines and a daily wellness dashboard.',
    highlights: [
      'Firebase Authentication and Firestore sync across sessions.',
      'RevenueCat subscriptions and local notifications.',
      '224+ automated tests.',
    ],
    stack: ['React Native', 'Expo Router', 'TypeScript', 'Firebase', 'NativeWind', 'RevenueCat'],
    media: {
      kind: 'phones',
      screens: [
        { src: '/projects/well-mode/home.webp', alt: 'Well Mode daily wellness home screen' },
        { src: '/projects/well-mode/relax.webp', alt: 'Well Mode guided relaxation screen' },
      ],
    },
    links: [{ href: 'https://play.google.com/store/apps/details?id=com.zubzen.mindpulse', label: 'Google Play' }],
  },
  {
    slug: 'kaptro',
    name: 'Kaptro Video Editor',
    subtitle: 'Published Android video editing application',
    role: 'Independent developer',
    summary:
      'A published Android video editor that handles the everyday jobs on the device: compressing, converting and reframing clips.',
    highlights: [
      'Video templates.',
      'Compression to 720p, 480p or 360p.',
      'Video-to-MP3 conversion.',
      'Aspect-ratio tools.',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Mobile video processing'],
    media: {
      kind: 'diagram',
      title: 'What it does',
      steps: [
        { label: 'Templates', detail: 'Start a video from a ready-made layout.' },
        { label: 'Compression', detail: 'Shrink clips to 720p, 480p or 360p.' },
        { label: 'Video to MP3', detail: 'Extract the audio track as an MP3.' },
        { label: 'Aspect ratio', detail: 'Reframe a video for the format you need.' },
      ],
    },
    links: [{ href: 'https://play.google.com/store/apps/details?id=com.kaptro.videoeditor', label: 'Google Play' }],
  },
]

export const moreWork = [
  {
    name: 'ZUBZEN Store',
    description: 'Personal full-stack e-commerce app: React storefront, Express API and MongoDB.',
    href: 'https://ecommerce-fronted-psi.vercel.app/',
    label: 'Live storefront',
  },
  {
    name: 'LineSkip CRM Dashboard',
    description: 'Restaurant CRM dashboard front end in React, covering customers, campaigns and loyalty.',
  },
  {
    name: 'Innoviti',
    description: 'Corporate website for a payments technology company, delivered at IKONIC.',
    href: 'https://innoviti.com/',
    label: 'View site',
  },
]

export const heroStack = ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'LangGraph', 'RAG']

export const metrics = [
  { value: '3 YRS', label: 'Professional software development' },
  { value: '10+ APPS', label: 'Production client applications' },
  { value: 'MULTI-AGENT', label: 'LangGraph, RAG and tool calling' },
  { value: 'AI + E-COMMERCE', label: 'LangChain support agent, live platform' },
  { value: '2 APPS', label: 'Published on Google Play' },
]

export const skills = [
  { title: 'AI engineering', primary: true, items: ['LangGraph', 'LangChain', 'RAG', 'AI agents', 'Multi-agent orchestration', 'Tool calling', 'Embeddings', 'Vector search', 'pgvector', 'OpenAI API', 'Gemini', 'Grok', 'MCP'] },
  { title: 'Frontend', primary: true, items: ['React.js', 'Next.js', 'React Native', 'Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Material UI', 'Ant Design'] },
  { title: 'Backend', primary: true, items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Prisma'] },
  { title: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
  { title: 'State and UI', items: ['Redux Toolkit', 'Zustand', 'GSAP', 'Framer Motion', 'Three.js', 'Konva.js'] },
  { title: 'Databases and auth', items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Firebase', 'Mongoose', 'Better Auth', 'Row Level Security'] },
  { title: 'Tools and infrastructure', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'Netlify', 'Expo', 'Playwright', 'Vitest'] },
]

export const approach = [
  { title: 'Understand', copy: 'Pin down the product, the users and the requirements before choosing tools.' },
  { title: 'Design the architecture', copy: 'Decide data models, access rules and where AI belongs in the system.' },
  { title: 'Build both sides', copy: 'React and Next.js interfaces on top of Node.js or Python backends and typed APIs.' },
  { title: 'Integrate AI and APIs', copy: 'Agents, RAG, tool calling and external services such as payments, search and email.' },
  { title: 'Test, deploy, maintain', copy: 'Playwright and Vitest for behaviour worth protecting, shipped on Vercel and kept running.' },
]

export const experience = [
  {
    company: 'Self-employed / Independent Contract Work',
    role: 'Full-Stack AI Engineer',
    dates: 'Apr 2026 – Present',
    location: 'Islamabad / Remote',
    bullets: [
      'Built and launched Engrave Me Now, an e-commerce ordering platform for a laser-engraving business, owning it from architecture to release.',
      'Integrated a LangChain support agent that calls custom tools for order status, product specifications and store policies.',
      'Built Agent Adda, a multi-agent LangGraph chat app with web search and long-term memory.',
    ],
  },
  {
    company: 'IKONIC Solutions',
    role: 'Frontend Developer',
    dates: 'Jun 2024 – Mar 2026',
    location: 'Islamabad',
    bullets: [
      'Delivered production features across 10+ e-commerce, CRM and SaaS applications for international clients using React.js, Next.js, Vue.js and Nuxt.js.',
      'Built a real-time 2D/3D product customizer for Stache Cups with Nuxt.js, Three.js and Konva.js, driven by Shopify product and variant data, working with design, backend and QA.',
      'Built reusable UI components and integrated REST APIs, Supabase and authentication flows.',
      'Improved performance and technical SEO with SSR/SSG, lazy loading and image optimization.',
    ],
  },
  {
    company: 'Code Nativex',
    role: 'Frontend Developer (Contract)',
    dates: 'Apr 2024 – May 2024',
    location: 'Remote',
    bullets: ['Delivered React.js features for agency clients, turning requirements into production UI.'],
  },
  {
    company: 'Joyn Group',
    role: 'Frontend Developer',
    dates: 'Dec 2023 – Mar 2024',
    location: 'Islamabad',
    bullets: [
      'Built responsive React.js interfaces from Figma with Tailwind CSS and Redux Toolkit, and integrated REST APIs and authentication.',
    ],
  },
]
