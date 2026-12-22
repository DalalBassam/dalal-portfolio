const messages = {
  ar: {
    dir: 'rtl', other: 'EN', start: 'لنبدأ مشروع جديد',
    nav: ['الرئيسية', 'أعمالي', 'خدماتي', 'من أنا', 'تواصل معي'],
    badge: 'مطور ويب محترف', h1: ['أحول أفكارك إلى', 'مواقع وتطبيقات مميزة'],
    lead: ['أقدم حلول برمجية عصرية باستخدام أحدث التقنيات', 'لتحقيق أهداف أعمالك الرقمية.'],
    seeWork: 'مشاهدة أعمالي', contact: 'تواصل معي', services: 'خدماتي',
    items: [['تطوير تطبيقات ويب', 'باستخدام Laravel وVue.js'], ['مواقع ويب عصرية', 'مواقع سريعة ومتجاوبة'], ['متاجر إلكترونية', 'تصميم وتطوير متاجر احترافية'], ['استضافة ونشر المواقع', 'على خوادم موثوقة وآمنة'], ['صيانة وتطوير الأنظمة', 'دعم وتطوير مستمر لمشاريعك']],
    works: 'أعمالي', all: 'عرض جميع المشاريع', view: 'مشاهدة المشروع',
    projects: ['متجر موبايلات', 'متجر إلكترونيات', 'متجر هدايا'],
    aboutTitle: 'من أنا؟', about: 'أنا مطورة ويب متخصصة في تطوير المواقع والمتاجر الإلكترونية باستخدام Laravel وVue.js. أومن بأهمية التفاصيل وأسعى دائماً لتقديم أفضل الحلول التي تلبي احتياجات عملائي وتساهم في نجاح أعمالهم.', more: 'المعرفة أكثر عني',
    whyTitle: 'لماذا تختارني؟', why: ['خبرة في تطوير المواقع والتطبيقات', 'الالتزام بالمواعيد وجودة عالية', 'دعم فني مستمر', 'أسعار مناسبة ومرنة'],
    contactText: 'لديك فكرة مشروع أو ترغب في معرفة المزيد؟ أنا هنا لمساعدتك', send: 'أرسل رسالة الآن', city: 'عمان، الأردن',
    slogan: 'معاً نحقق أفكاراً أكبر', rights: 'جميع الحقوق محفوظة',
  },
  en: {
    dir: 'ltr', other: 'ع', start: 'Start a new project',
    nav: ['Home', 'My Work', 'Services', 'About Me', 'Contact'],
    badge: 'Professional web developer', h1: ['I turn your ideas into', 'standout websites and apps'],
    lead: ['I build modern software solutions with the latest technologies', 'to achieve your digital business goals.'],
    seeWork: 'View my work', contact: 'Contact me', services: 'My Services',
    items: [['Web app development', 'Using Laravel and Vue.js'], ['Modern websites', 'Fast, responsive websites'], ['Online stores', 'Professional store design and build'], ['Hosting and deployment', 'On reliable, secure servers'], ['System maintenance', 'Ongoing support for your projects']],
    works: 'My Work', all: 'View all projects', view: 'View project',
    projects: ['Mobile phone store', 'Electronics store', 'Gift shop'],
    aboutTitle: 'Who am I?', about: 'I am a web developer specializing in websites and online stores using Laravel and Vue.js. I believe details matter, and I always aim to deliver the best solutions that meet my clients’ needs and help their businesses succeed.', more: 'More about me',
    whyTitle: 'Why choose me?', why: ['Experience in web and app development', 'On-time delivery and high quality', 'Ongoing technical support', 'Fair and flexible pricing'],
    contactText: 'Have a project idea or want to know more? I am here to help', send: 'Send a message', city: 'Amman, Jordan',
    slogan: 'Together we achieve bigger ideas', rights: 'All rights reserved',
  },
}

export function useLang() {
  const lang = useCookie<'ar' | 'en'>('lang', { default: () => 'ar' })
  const t = computed(() => messages[lang.value] ?? messages.ar)
  const toggle = () => { lang.value = lang.value === 'ar' ? 'en' : 'ar' }
  return { lang, t, toggle }
}
