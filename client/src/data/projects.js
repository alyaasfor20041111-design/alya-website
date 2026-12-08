import souq from '../assets/images/souq.jpg'
import khatwaHome from '../assets/images/khatwa/home.jpg'
import khatwaJobs from '../assets/images/khatwa/jobs.jpg'
import khatwaPostJob from '../assets/images/khatwa/post-job.jpg'
import khatwaResume from '../assets/images/khatwa/resume.jpg'
import multaqaWelcome from '../assets/images/multaqa/welcome.jpg'
import multaqaAdmin from '../assets/images/multaqa/admin-dashboard.jpg'
import multaqaManage from '../assets/images/multaqa/manage-bookings.jpg'
import multaqaHalls from '../assets/images/multaqa/halls.jpg'

export const categories = ['web', 'desktop']

export const projects = [
  {
    slug: 'souq-alhal',
    number: '01',
    category: 'web',
    tag: 'REACT · CLIENT',
    color: 'var(--color-sky)',
    stack: ['React', 'Tailwind', 'Supabase'],
    image: souq,
    liveUrl: '',
    repoUrl: '',
    featured: true,
  },
  {
    slug: 'khatwa',
    number: '02',
    category: 'web',
    tag: 'REACT · JOBS',
    color: 'var(--color-leaf)',
    year: '2026',
    stack: ['React', 'React Router', 'Tailwind', 'Chart.js'],
    image: khatwaHome,
    gallery: [khatwaJobs, khatwaPostJob, khatwaResume],
    liveUrl: 'https://alyaasfor20041111-design.github.io/khatwa-project/',
    repoUrl: 'https://github.com/alyaasfor20041111-design/khatwa-project',
  },
  {
    slug: 'multaqa',
    number: '03',
    category: 'desktop',
    tag: 'C# · WPF',
    color: 'var(--color-navy)',
    stack: ['C#', 'WPF', 'XAML', 'MySQL', 'Material Design'],
    image: multaqaWelcome,
    gallery: [multaqaAdmin, multaqaManage, multaqaHalls],
  },
]
