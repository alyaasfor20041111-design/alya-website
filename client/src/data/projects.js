import souq from '../assets/images/souq.jpg'
import khatwaHome from '../assets/images/khatwa/home.jpg'
import khatwaJobs from '../assets/images/khatwa/jobs.jpg'
import khatwaPostJob from '../assets/images/khatwa/post-job.jpg'
import khatwaResume from '../assets/images/khatwa/resume.jpg'
import khatwaMobile from '../assets/images/khatwa/mobile.jpg'
import multaqaWelcome from '../assets/images/multaqa/welcome.jpg'
import multaqaAdmin from '../assets/images/multaqa/admin-dashboard.jpg'
import multaqaManage from '../assets/images/multaqa/manage-bookings.jpg'
import multaqaHalls from '../assets/images/multaqa/halls.jpg'
import alBabHome from '../assets/images/al-bab/home.jpg'
import alBabLandmarks from '../assets/images/al-bab/landmarks.jpg'
import alBabOldTown from '../assets/images/al-bab/old-town.jpg'
import alBabAbout from '../assets/images/al-bab/about-dark.jpg'
import alBabMobile from '../assets/images/al-bab/mobile.jpg'
import sawmakTimer from '../assets/images/sawmak/timer.jpg'
import sawmakSplash from '../assets/images/sawmak/splash.jpg'
import sawmakStats from '../assets/images/sawmak/stats.jpg'
import sawmakHistory from '../assets/images/sawmak/history-dark.jpg'
import sawmakCelebration from '../assets/images/sawmak/celebration.jpg'
import sawmakWelcome from '../assets/images/sawmak/welcome.jpg'
import sawmakMobile from '../assets/images/sawmak/mobile.jpg'
import alyaLoadingCover from '../assets/images/alya-loading/cover.jpg'

export const categories = ['web', 'desktop']

export const projects = [
  {
    slug: 'souq-alhal',
    category: 'web',
    color: 'var(--color-sky)',
    image: souq,
    liveUrl: '',
    hidden: true,
  },
  {
    slug: 'khatwa',
    category: 'web',
    color: 'var(--color-leaf)',
    year: '2026',
    image: khatwaHome,
    mobileImage: khatwaMobile,
    gallery: [khatwaJobs, khatwaPostJob, khatwaResume],
    liveUrl: 'https://alyaasfor20041111-design.github.io/khatwa-project/',
    featured: true,
  },
  {
    slug: 'multaqa',
    category: 'desktop',
    color: 'var(--color-navy)',
    image: multaqaWelcome,
    gallery: [multaqaAdmin, multaqaManage, multaqaHalls],
  },
  {
    slug: 'al-bab-city',
    category: 'web',
    color: 'var(--color-ocean)',
    year: '2026',
    inProgress: true,
    image: alBabHome,
    mobileImage: alBabMobile,
    gallery: [alBabLandmarks, alBabOldTown, alBabAbout],
    liveUrl: 'https://al-bab-city.pages.dev/',
  },
  {
    slug: 'sawmak-sehtak',
    category: 'web',
    color: 'var(--color-pink)',
    year: '2026',
    inProgress: true,
    image: sawmakTimer,
    mobileImage: sawmakMobile,
    gallery: [sawmakCelebration, sawmakSplash, sawmakStats, sawmakHistory, sawmakWelcome],
    liveUrl: 'https://sawmak-sehtak.pages.dev/',
  },
  {
    slug: 'alya-loading',
    category: 'web',
    color: 'var(--color-sun)',
    year: '2026',
    inProgress: true,
    image: alyaLoadingCover,
    liveUrl: '',
  },
]
