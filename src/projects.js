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
    tech: ['React', 'Vite', 'Express', 'PostgreSQL', 'Leaflet'],
    href: 'https://github.com/sudhanshu-SID/Tredit-Your_Travel_Itinerary_Diary',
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
    tech: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'TailwindCSS'],
    video: getCloudinaryUrl('get-it-done_DEMO', 'video'),
    ...projectImages('get-it-done-poster'),
    href: 'https://github.com/sudhanshu-SID/Get-it-done',
    description:
      'A brutalist, anti-procrastination task manager designed for maximum focus, strict timeboxing, dynamic goals, and severe accountability systems with automated penalty strikes.',
    color: '#E84430',
  },
  {
    title: 'YumeCav',
    year: '2025',
    category: 'E-commerce',
    tagline: 'Elevate Your Reality',
    tech: ['React', 'TypeScript', 'Supabase', 'Razorpay', 'Shiprocket'],
    video: getCloudinaryUrl('yumecav_demo', 'video'),
    ...projectImages('yumecav-poster'),
    description:
      'A fully customised e-commerce platform selling high-quality posters and stickers with an aesthetic design targeting GenZ audiences. Features B2B selling capabilities, Razorpay payment integration, and Shiprocket logistics. Deployed on Vercel.',
    color: '#9333ea',
  },
  {
    title: 'The Ideal Firm',
    year: '2025',
    category: 'Corporate',
    tagline: 'Amplify Your Digital Presence',
    tech: ['React', 'TypeScript'],
    video: getCloudinaryUrl('Ideal_Firm_demo', 'video'),
    ...projectImages('Project-TheidealFirm'),
    description:
      'A clean, professional static site showcasing digital marketing services provided by the company. Integrated with WhatsApp for quick inquiries and a contact form for lead generation.',
    color: '#0ea5e9',
  },
  {
    title: 'RideWheelz',
    year: '2025',
    category: 'Vehicle Rental',
    tagline: 'Rent. Drive. Discover.',
    tech: ['WordPress', 'PHP', 'CSS'],
    ...projectImages('Project-RizeWheelz'),
    description:
      'A vehicle rental platform with integrated travel plans, built for a self-drive rental business in Guwahati. Includes booking system and travel itinerary features.',
    color: '#f97316',
  },
  {
    title: 'Apex Financial Consultancy',
    tabTitle: 'Apex Consultancy',
    year: '2026',
    category: 'Finance',
    tagline: 'Financial services and loan calculators',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    href: 'https://apex-consultancy-in.vercel.app/',
    image: '/apex.webp',
    thumbnail: '/apex-thumb.webp',
    description:
      'A website for a Guwahati consultancy where business owners can explore financing and accounting services, estimate loan eligibility, and book a consultation.',
    color: '#38918b',
  },
].map((project, index) => ({ ...project, id: String(index + 1).padStart(2, '0') }));
