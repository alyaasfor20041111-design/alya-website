import souq from '../assets/images/souq.jpg'
import khatwaHome from '../assets/images/khatwa/home.jpg'
import khatwaJobs from '../assets/images/khatwa/jobs.jpg'
import khatwaPostJob from '../assets/images/khatwa/post-job.jpg'
import khatwaResume from '../assets/images/khatwa/resume.jpg'
import multaqaWelcome from '../assets/images/multaqa/welcome.jpg'
import multaqaAdmin from '../assets/images/multaqa/admin-dashboard.jpg'
import multaqaManage from '../assets/images/multaqa/manage-bookings.jpg'
import multaqaHalls from '../assets/images/multaqa/halls.jpg'
import alBabHome from '../assets/images/al-bab/home.jpg'
import alBabLandmarks from '../assets/images/al-bab/landmarks.jpg'
import alBabOldTown from '../assets/images/al-bab/old-town.jpg'
import alBabAbout from '../assets/images/al-bab/about-dark.jpg'
import sawmakTimer from '../assets/images/sawmak/timer.jpg'
import sawmakSplash from '../assets/images/sawmak/splash.jpg'
import sawmakStats from '../assets/images/sawmak/stats.jpg'
import sawmakHistory from '../assets/images/sawmak/history-dark.jpg'
import sawmakCelebration from '../assets/images/sawmak/celebration.jpg'
import sawmakWelcome from '../assets/images/sawmak/welcome.jpg'

export const categories = ['web', 'desktop']

export const projects = [
  {
    slug: 'souq-alhal',
    category: 'web',
    tag: 'REACT · CLIENT',
    color: 'var(--color-sky)',
    stack: ['React', 'Tailwind', 'Supabase'],
    image: souq,
    liveUrl: '',
    repoUrl: '',
    hidden: true,
  },
  {
    slug: 'khatwa',
    category: 'web',
    tag: 'REACT · JOBS',
    color: 'var(--color-leaf)',
    year: '2026',
    stack: ['React', 'React Router', 'Tailwind', 'Chart.js'],
    image: khatwaHome,
    gallery: [khatwaJobs, khatwaPostJob, khatwaResume],
    liveUrl: 'https://alyaasfor20041111-design.github.io/khatwa-project/',
    repoUrl: 'https://github.com/alyaasfor20041111-design/khatwa-project',
    featured: true,
  },
  {
    slug: 'multaqa',
    category: 'desktop',
    tag: 'C# · WPF',
    color: 'var(--color-navy)',
    stack: ['C#', 'WPF', 'XAML', 'MySQL', 'Material Design'],
    image: multaqaWelcome,
    gallery: [multaqaAdmin, multaqaManage, multaqaHalls],
  },
  {
    slug: 'al-bab-city',
    category: 'web',
    tag: 'REACT · CITY GUIDE',
    color: 'var(--color-ocean)',
    year: '2026',
    inProgress: true,
    stack: ['React', 'React Router', 'Tailwind', 'Leaflet'],
    image: alBabHome,
    gallery: [alBabLandmarks, alBabOldTown, alBabAbout],
    liveUrl: 'https://alyaasfor20041111-design.github.io/al-bab-city/',
    repoUrl: 'https://github.com/alyaasfor20041111-design/al-bab-city',
  },
  {
    slug: 'sawmak-sehtak',
    category: 'web',
    tag: 'REACT · PWA',
    color: 'var(--color-pink)',
    year: '2026',
    inProgress: true,
    stack: ['React', 'React Router', 'Tailwind', 'PWA', 'Vitest'],
    image: sawmakTimer,
    gallery: [sawmakCelebration, sawmakSplash, sawmakStats, sawmakHistory, sawmakWelcome],
    liveUrl: 'https://alyaasfor20041111-design.github.io/sawmak-sehtak/',
    repoUrl: 'https://github.com/alyaasfor20041111-design/sawmak-sehtak',
  },
]
