export const articles = [
  {
    slug: '25-days-of-python',
    title: 'شو تعلّمت من ٢٥ يوم بايثون علني؟',
    excerpt: 'ليش قررت أتعلّم قدام الناس، وشو غيّرت بأسلوب الشرح لما المشاهدات وقفت، وشو تعلّمت عن نفسي.',
    category: 'رحلتي',
    minutes: 6,
    featured: true,
  },
  {
    slug: 'souq-alhal-website',
    title: 'كيف بنيت موقع لتجارة عائلتي بسوق الهال',
    excerpt: 'من مكالمة كل صبح لصفحة أسعار يومية.',
    category: 'مشاريع',
    minutes: 5,
  },
  {
    slug: 'python-challenge',
    title: 'تحدي بايثون: ليش الأسئلة جابت تفاعل أكتر من الدروس؟',
    excerpt: 'شو تعلّمت من أرقام الريلات.',
    category: 'محتوى',
    minutes: 4,
  },
  {
    slug: 'ai-engineering-plan-2027',
    title: 'خطتي لتعلّم هندسة الذكاء الاصطناعي بـ 2027',
    excerpt: 'المراحل والمصادر وتوزيع الوقت.',
    category: 'ذكاء اصطناعي',
    minutes: 7,
  },
  {
    slug: 'assign-vs-equal',
    title: 'الفرق بين = و == ببساطة',
    excerpt: 'أكتر غلطة بتصير بالبداية، وكيف تتجنّبها.',
    category: 'بايثون',
    minutes: 3,
  },
  {
    slug: 'reading-error-messages',
    title: 'كيف تقرأ رسالة الخطأ بدل ما تخاف منها',
    excerpt: 'رسالة الخطأ صاحبتك، مش عدوّتك.',
    category: 'بايثون',
    minutes: 4,
  },
  {
    slug: 'what-is-machine-learning',
    title: 'شو يعني Machine Learning؟',
    excerpt: 'المصطلح ببساطة، ومن غير ولا معادلة.',
    category: 'ذكاء اصطناعي',
    minutes: 5,
  },
  {
    slug: 'lists-vs-dicts',
    title: 'القوائم والقواميس: إيمتى بستعمل كل وحدة؟',
    excerpt: 'مثالين عمليين بيوضّحوا الفرق.',
    category: 'بايثون',
    minutes: 5,
  },
]

export const readTime = (minutes) => `${minutes.toLocaleString('ar-EG')} دقائق قراءة`
