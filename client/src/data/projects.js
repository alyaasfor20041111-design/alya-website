import souq from '../assets/images/souq.jpg'
import khatwaHome from '../assets/images/khatwa/home.jpg'
import khatwaJobs from '../assets/images/khatwa/jobs.jpg'
import khatwaPostJob from '../assets/images/khatwa/post-job.jpg'
import khatwaResume from '../assets/images/khatwa/resume.jpg'
import multaqaWelcome from '../assets/images/multaqa/welcome.jpg'
import multaqaAdmin from '../assets/images/multaqa/admin-dashboard.jpg'
import multaqaManage from '../assets/images/multaqa/manage-bookings.jpg'
import multaqaHalls from '../assets/images/multaqa/halls.jpg'
import multaqaUser from '../assets/images/multaqa/user-dashboard.jpg'
import multaqaBookings from '../assets/images/multaqa/my-bookings.jpg'
import multaqaLogin from '../assets/images/multaqa/login.jpg'
import multaqaSplash from '../assets/images/multaqa/splash.jpg'

export const categories = [
  { id: 'web', label: 'مواقع وأنظمة ويب' },
  { id: 'react', label: 'تطبيقات React' },
  { id: 'desktop', label: 'تطبيقات سطح المكتب' },
  { id: 'tools', label: 'أدوات' },
]

export const projects = [
  {
    slug: 'souq-alhal',
    number: '01',
    title: 'موقع سوق الهال',
    category: 'web',
    badge: 'زبون حقيقي · مشروع عائلي',
    tag: 'REACT · CLIENT',
    color: 'var(--color-sky)',
    summary: 'موقع لتجارة عائلتي بالخضرة والفواكه بالجملة، بيخدم أصحاب المحلات والمطاعم كل صبح.',
    problem: 'اتصالات كل صبح للسؤال عن الأسعار',
    solution: 'أسعار يومية وطلب مباشر على واتساب',
    audience: 'أصحاب المحلات والمطاعم',
    stack: ['React', 'Tailwind', 'Supabase'],
    image: souq,
    liveUrl: '',
    repoUrl: '',
    featured: true,
  },
  {
    slug: 'khatwa',
    number: '02',
    title: 'خطوة',
    category: 'web',
    tag: 'REACT · JOBS',
    summary: 'منصة توظيف كاملة: بحث عن وظائف وشركات، تقديم، ولوحة تحكم للسيرة الذاتية والطلبات.',
    status: 'منشور',
    note: 'done ✓',
    color: 'var(--color-leaf)',
    badge: 'مشروع شخصي · منصة توظيف',
    year: '2026',
    idea: 'منصة توظيف عربية بتجمع الباحث عن عمل والشركات بمكان واحد، من أول بحث لحد متابعة الطلب.',
    problem: 'الباحث عن عمل بيتنقّل بين مواقع كتير، وما بيعرف شو صار بطلباته.',
    solution: 'منصة وحدة للبحث والتقديم ومتابعة حالة كل طلب، مع لوحة تحكم للسيرة الذاتية.',
    audience: 'الباحثين عن عمل والشركات',
    role: 'اشتغلت المشروع لحالي: صممت الواجهات وبرمجتها باستخدام Tailwind، وبعدين نقلته إلى React بصفحات ومكوّنات بتنعاد استخدامها.',
    features: [
      'بحث وفلترة للوظائف والشركات مع ترقيم للصفحات',
      'صفحة تفاصيل لكل وظيفة ولكل شركة',
      'إنشاء حساب بأربع خطوات وتسجيل دخول واستعادة كلمة المرور',
      'لوحة تحكم: سيرة ذاتية، طلبات، رسائل وإشعارات',
      'نشر وظيفة بتظهر مباشرة بقائمة الوظائف',
      'وضع ليلي ونهاري',
    ],
    stack: ['React', 'React Router', 'Tailwind', 'Chart.js'],
    image: khatwaHome,
    gallery: [khatwaJobs, khatwaPostJob, khatwaResume],
    liveUrl: 'https://alyaasfor20041111-design.github.io/khatwa-project/',
    repoUrl: 'https://github.com/alyaasfor20041111-design/khatwa-project',
  },
  {
    slug: 'multaqa',
    number: '03',
    title: 'نظام ملتقى',
    category: 'desktop',
    tag: 'C# · WPF',
    badge: 'تطبيق سطح مكتب · SmartHallBooking',
    summary: 'منصة ذكية لحجز وإدارة القاعات بدل التسجيل اليدوي، مع منع تعارض المواعيد.',
    status: 'تطبيق سطح مكتب',
    note: 'C# app',
    color: 'var(--color-navy)',
    idea: 'نظام إلكتروني بيعرض القاعات المتاحة وتفاصيلها، وبيخلّي المستخدم يختار القاعة المناسبة ويحجزها مباشرة بدل الاعتماد على التسجيل اليدوي.',
    problem: 'الحجز اليدوي بيسبب تعارض بالمواعيد وصعوبة بمتابعة القاعات المتاحة.',
    solution: 'نظام بيعرض الأوقات المتاحة لكل قاعة، وبيتحقق تلقائياً من التعارض قبل تأكيد أي حجز.',
    audience: 'الموظفين ومسؤولي القاعات',
    features: [
      'إدارة القاعات وإضافة قاعات جديدة',
      'عرض تفاصيل كل قاعة وسعتها وتجهيزاتها',
      'عرض مواعيد الحجز والأوقات المتاحة',
      'إنشاء حجز جديد',
      'متابعة الحجوزات وتعديلها أو إلغاؤها',
      'إدارة بيانات المستخدمين',
      'منع تعارض المواعيد تلقائياً',
      'واجهات عربية RTL بتصميم Material Design',
    ],
    steps: [
      { title: 'تسجيل الدخول', text: 'الموظف أو المسؤول بيدخل على النظام.' },
      { title: 'اختيار القاعة', text: 'بيستعرض القاعات ومعلوماتها.' },
      { title: 'تحديد الموعد', text: 'بيختار تاريخ الحجز ووقته.' },
      { title: 'تأكيد الحجز', text: 'النظام بيتحقق إنه ما في حجز متعارض.' },
      { title: 'إدارة الحجوزات', text: 'المسؤول بيتابع الطلبات وبيحدّث حالتها.' },
    ],
    stack: ['C#', 'WPF', 'XAML', 'MySQL', 'Material Design'],
    image: multaqaWelcome,
    gallery: [multaqaAdmin, multaqaManage, multaqaHalls, multaqaUser, multaqaBookings, multaqaLogin, multaqaSplash],
  },
  {
    slug: 'creators-tool',
    number: '04',
    title: 'أداة لصنّاع المحتوى',
    category: 'tools',
    tag: 'FOR CREATORS',
    summary: 'أداة بتختصر شغل صانع المحتوى اليومي، من الفكرة للنشر.',
    status: 'قيد البناء',
    note: 'loading...',
    color: 'var(--color-pink)',
  },
  {
    slug: 'weather-prayer',
    number: '05',
    title: 'الطقس ومواقيت الصلاة',
    category: 'react',
    tag: 'REACT · API',
    summary: 'تطبيقين بيجيبوا بيانات حيّة من API ويعرضوها بوضوح.',
    status: 'منشور',
    note: 'done ✓',
    color: 'var(--color-orange)',
  },
  {
    slug: 'bookstore',
    number: '06',
    title: 'متجر الكتب',
    category: 'react',
    tag: 'REACT · STORE',
    summary: 'متجر إلكتروني للكتب: عرض، بحث، وسلة مشتريات.',
    status: 'قيد البناء',
    note: 'loading...',
    color: 'var(--color-ocean)',
  },
]
