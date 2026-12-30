import { getCloudinaryUrl } from './utils/cloudinary';

function projectImages(id) {
  return {
    image: getCloudinaryUrl(id),
    thumbnail: getCloudinaryUrl(id, 'image', { width: 400 }),
  };
}

export const allProjects = [
  {
    title: 'Tredit',
    year: '2026',
    category: 'Travel',
    tagline: 'Travel planner and offline diary',
    liveUrl: 'https://preview-gly2--tredit.amplify.app/',
    sourceUrl: 'https://github.com/sudhanshu-SID/Tredit-Your_Travel_Itinerary_Diary',
    idea: 'I wanted to keep the details that get lost in a camera roll, like where to refill a water bottle or which bus to take, and let the next traveller use them.',
    tools: {
      'React': 'I used reusable components for diary entries and trip planning.',
      'Vite': 'I wanted quick feedback while testing changes to the travel diary.',
      'Express': 'I needed an API to handle private diaries and shared itineraries.',
      'PostgreSQL': 'I wanted to connect each trip to its days, stops and author.',
      'Leaflet': 'I used it to plot daily GPS routes and photo pins on a map.',
    },
    image: '/tredit.webp',
    thumbnail: '/tredit-thumb.webp',
    description:
      'Plan an itinerary, pin photos and notes offline, and trace each day on a GPS map. Diaries stay private until you share them. Travellers can also adapt community itineraries with credit to the original author.',
    color: '#98c5a6',
  },
  {
    title: 'Get-it-done',
    year: '2026',
    category: 'Productivity',
    tagline: 'Anti-Procrastination Task Manager',
    liveUrl: 'https://get-it-done-seven-pi.vercel.app',
    sourceUrl: 'https://github.com/sudhanshu-SID/Get-It-Done',
    idea: 'I wanted to see whether I kept the commitments I made each morning and how my estimates compared with the time I actually spent.',
    tools: {
      'React': 'I used it to keep the task list and dashboard in sync with the timer.',
      'TypeScript': 'I wanted consistent task and goal data across the app.',
      'Node.js': 'I used JavaScript on the server to handle work sessions and progress updates.',
      'Express': 'I needed routes for saving tasks and retrieving daily statistics.',
      'MongoDB': 'I used it to store task records and the metrics tracked for different goals.',
      'TailwindCSS': 'I used utility classes to give the timer and dashboard a consistent, high-contrast design.',
    },
    video: getCloudinaryUrl('get-it-done_DEMO', 'video'),
    ...projectImages('get-it-done-poster'),
    description:
      'A task manager that separates daily commitments from optional work, times each session and shows how much time went into each project.',
    color: '#E84430',
  },
  {
    title: 'YumeCav',
    year: '2025',
    category: 'E-commerce',
    tagline: 'Elevate Your Reality',
    liveUrl: 'https://yumecav-in.vercel.app',
    sourceUrl: 'https://github.com/sudhanshu-SID/Yumecav.in',
    idea: 'I wanted shoppers to browse designs for their devices and walls in one place and find pieces that fit their personal style.',
    tools: {
      'React': 'I used reusable components to present different product collections.',
      'TypeScript': 'I wanted consistent product information across the storefront.',
      'Vite': 'I used it to preview layout changes quickly while building the shop.',
      'Framer Motion': 'I used it for transitions between product views.',
      'GSAP': 'I used it to coordinate the timing of storefront animations.',
    },
    video: getCloudinaryUrl('yumecav_demo', 'video'),
    ...projectImages('yumecav-poster'),
    description:
      'A storefront for custom tech skins and digital wall art.',
    color: '#9333ea',
  },
  {
    title: 'The Ideal Firm',
    year: '2025',
    category: 'Corporate',
    tagline: 'Amplify Your Digital Presence',
    liveUrl: 'https://the-idealfirm-website.vercel.app',
    tools: {
      'React': 'I used reusable sections to present the agency’s services consistently.',
      'TypeScript': 'I used it to keep service descriptions and contact details consistent across pages.',
    },
    video: getCloudinaryUrl('Ideal_Firm_demo', 'video'),
    ...projectImages('Project-TheidealFirm'),
    description:
      'I built this digital marketing agency site to help prospective clients compare services and start a conversation through WhatsApp or a contact form.',
    color: '#0ea5e9',
  },
  {
    title: 'RideWheelz',
    year: '2025',
    category: 'Vehicle Rental',
    tagline: 'Rent. Drive. Discover.',
    liveUrl: 'https://ridewheelz.com',
    tools: {
      'WordPress': 'I wanted the rental team to update vehicles and travel plans themselves.',
      'PHP': 'I used it to customise how WordPress displays rental information.',
      'CSS': 'I used it to make vehicle listings and booking controls easy to read on phones.',
    },
    ...projectImages('Project-RizeWheelz'),
    description:
      'I built this self-drive rental site in Guwahati so travellers could choose a vehicle, plan a route and book a trip in one place.',
    color: '#f97316',
  },
  {
    title: 'Apex Financial Consultancy',
    tabTitle: 'Apex Consultancy',
    year: '2026',
    category: 'Finance',
    tagline: 'Financial services and loan calculators',
    liveUrl: 'https://apex-consultancy-in.vercel.app/',
    tools: {
      'React': 'I used it to update loan estimates as visitors change their inputs.',
      'TypeScript': 'I used it to keep calculator inputs and results consistent.',
      'Vite': 'I wanted to test changes to the calculators and service pages quickly.',
      'Tailwind CSS': 'I used it to keep forms and service pages readable on smaller screens.',
    },
    image: '/apex.webp',
    thumbnail: '/apex-thumb.webp',
    description:
      'I built this Guwahati consultancy site so business owners could explore financing and accounting services, estimate loan eligibility and book a consultation.',
    color: '#38918b',
  },
].map((project, index) => ({ ...project, tech: Object.keys(project.tools), href: project.liveUrl || project.sourceUrl, id: String(index + 1).padStart(2, '0') }));
