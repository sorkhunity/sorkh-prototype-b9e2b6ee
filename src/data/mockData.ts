import { Chapter, Challenge, Quiz, UserProfile, LeaderboardUser } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'nova-student-01',
  firstName: 'آریا',
  lastName: 'رضایی',
  age: 12,
  parentPhone: '09123456789',
  studentPhone: '09198765432',
  avatar: '🚀',
  character: 'ربات ربو',
  aiExperience: 'beginner',
  xp: 450,
  gems: 120,
  streak: 5,
  completedLessons: ['ch1-l1', 'ch1-l2'],
  completedQuizzes: ['quiz-1'],
  completedChallenges: ['chal-1'],
  unlockedChapters: [1],
  purchasedChapters: [1]
};

export const MOCK_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'فصل اول: هوش مصنوعی چیست؟',
    description: 'آشنایی پایه با دنیای شگفت‌انگیز هوش مصنوعی، یادگیری ماشین و ربات‌های هوشمند بدون فرمول‌های سخت.',
    badge: 'رایگان',
    isFree: true,
    price: 0,
    image: '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg',
    lessons: [
      {
        id: 'ch1-l1',
        chapterId: 1,
        title: '۱.۱ جادوگر نامرئی: هوش مصنوعی دور و بر ما',
        duration: '۸ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'در این درس یاد می‌گیریم هوش مصنوعی کجای زندگی روزمره ماست؛ از بازی‌های کامپیوتری تا دستیارهای صوتی و فیلترهای اینستاگرام.',
        xpReward: 50
      },
      {
        id: 'ch1-l2',
        chapterId: 1,
        title: '۱.۲ کامپیوترها چطور مثل انسان فکر می‌کنند؟',
        duration: '۱۰ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'بررسی تفاوت بین تفکر انسان و پردازش سریع رایانه‌ها با استفاده از تصاویر و مثال‌های جذاب.',
        xpReward: 60
      },
      {
        id: 'ch1-l3',
        chapterId: 1,
        title: '۱.۳ هوش مصنوعی چطور یاد می‌گیرد؟ (یادگیری ماشین)',
        duration: '۱۲ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'چطور به کامپیوتر با هزاران عکس یاد بدهیم گربه را از سگ تشخیص دهد؟ داستان جذاب آموزش هوش مصنوعی.',
        xpReward: 70
      },
      {
        id: 'ch1-l4',
        chapterId: 1,
        title: '۱.۴ تاریخچه کوتاه و آینده شگفت‌انگیز AI',
        duration: '۹ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'از ماشین‌های تورینگ تا ربات‌های امروزی؛ آینده دنیای ما چه شکلی خواهد بود؟',
        xpReward: 50
      }
    ]
  },
  {
    id: 2,
    title: 'فصل دوم: گفتگو با هوش مصنوعی (ChatGPT)',
    description: 'چگونه با مدل‌های زبانی بزرگ صحبت کنیم، پاسخ‌های دقیق بگیریم و مثل یک حرفه‌ای از آن‌ها استفاده کنیم.',
    badge: 'پشتیبانی پیشرفته',
    isFree: false,
    price: 189000,
    image: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    lessons: [
      {
        id: 'ch2-l1',
        chapterId: 2,
        title: '۲.۱ چت‌جی‌پتی چیست و چطور کار می‌کند؟',
        duration: '۱۱ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'آشنایی با ربات سخنگوی معروف دنیا و نحوه کارکرد کلمات در ذهن این هوش مصنوعی.',
        xpReward: 60
      },
      {
        id: 'ch2-l2',
        chapterId: 2,
        title: '۲.۲ هنر پرامپت‌نویسی (فرمان دادن به هوش مصنوعی)',
        duration: '۱۵ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'فرمول طلایی نوشتن دستورات دقیق و خلاقانه برای گرفتن بهترین پاسخ‌ها از ChatGPT.',
        xpReward: 80
      },
      {
        id: 'ch2-l3',
        chapterId: 2,
        title: '۲.۳ دستیار تحصیلی و حل تمرین من',
        duration: '۱۳ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'چطور از هوش مصنوعی برای یادگیری درس‌ها، تحقیق و برنامه‌ریزی درسی کمک بگیریم.',
        xpReward: 70
      },
      {
        id: 'ch2-l4',
        chapterId: 2,
        title: '۲.۴ خط قرمزها و اشتباهات رایج چت‌بات‌ها',
        duration: '۱۰ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'چرا هوش مصنوعی گاهی اشتباه می‌کند (توهم هوش مصنوعی) و چطور اطلاعات را راست‌آزمایی کنیم.',
        xpReward: 60
      }
    ]
  },
  {
    id: 3,
    title: 'فصل سوم: خلق تصاویر و محتوا با AI',
    description: 'با ابزارهای تولید تصویر، صدا و ویدیو آشنا شوید و ایده‌های خلاقانه خود را به اثر هنری تبدیل کنید.',
    badge: 'پروژه‌محور',
    isFree: false,
    price: 229000,
    image: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    lessons: [
      {
        id: 'ch3-l1',
        chapterId: 3,
        title: '۳.۱ جادوی تبدیل متن به عکس (Midjourney & DALL-E)',
        duration: '۱۴ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'توصیف کنید تا هوش مصنوعی برایتان نقاشی بکشد! تکنیک‌های ساخت تصاویر شگفت‌انگیز.',
        xpReward: 80
      },
      {
        id: 'ch3-l2',
        chapterId: 3,
        title: '۳.۲ ساخت ارائه و پاورپوینت با هوش مصنوعی',
        duration: '۱۲ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'چطور پروژه‌های مدرسه و ارائه‌های کلاسی را در چند دقیقه با کمک هوش مصنوعی بسازیم.',
        xpReward: 70
      },
      {
        id: 'ch3-l3',
        chapterId: 3,
        title: '۳.۳ موسیقی و صدای هوشمند',
        duration: '۱۰ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'ساخت آهنگ، صداهای جالب و دوبله با ابزارهای صوتی هوش مصنوعی.',
        xpReward: 60
      },
      {
        id: 'ch3-l4',
        chapterId: 3,
        title: '۳.۴ گالری شاهکارهای دانش‌آموزی',
        duration: '۸ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'بررسی آثار خلق شده توسط بچه‌ها و اصول اخلاقی کپی‌رایت.',
        xpReward: 50
      }
    ]
  },
  {
    id: 4,
    title: 'فصل چهارم: ایجنت‌ها و آینده هوش مصنوعی',
    description: 'ساخت دستیارهای اختصاصی، آشنایی با ربات‌های خودمختار و ورود به دنیای مهندسی هوش مصنوعی.',
    badge: 'پیشرفته',
    isFree: false,
    price: 269000,
    image: '/__l5e/assets-v1/73aaeffc-03f6-4dd8-b652-a097efe0b551/prototype-healthcare.jpg',
    lessons: [
      {
        id: 'ch4-l1',
        chapterId: 4,
        title: '۴.۱ ایجنت هوش مصنوعی چیست؟ (ربات‌های مستقل)',
        duration: '۱۳ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'فرق چت‌بات معمولی با ایجنت‌های هوشمندی که می‌توانند کارها را خودکار انجام دهند.',
        xpReward: 80
      },
      {
        id: 'ch4-l2',
        chapterId: 4,
        title: '۴.۲ ساخت اولین دستیار اختصاصی خودت',
        duration: '۱۶ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'بدون حتی یک خط کدنویسی، یک ربات دستیار اختصاصی برای درس‌هایتان بسازید.',
        xpReward: 100
      },
      {
        id: 'ch4-l3',
        chapterId: 4,
        title: '۴.۳ اخلاق در هوش مصنوعی و ربات‌های خوب',
        duration: '۱۱ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'چطور مطمئن شویم از هوش مصنوعی برای کارهای مفید و مثبت استفاده می‌کنیم.',
        xpReward: 70
      },
      {
        id: 'ch4-l4',
        chapterId: 4,
        title: '۴.۴ جشن فارغ‌تحصیلی و ورود به آینده',
        duration: '۱۵ دقیقه',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: 'مرور دستاوردها، دریافت گواهی‌نامه رسمی نوا و نقشه راه آینده.',
        xpReward: 150
      }
    ]
  }
];

export const MOCK_QUIZZES: Record<number, Quiz> = {
  1: {
    id: 'quiz-1',
    chapterId: 1,
    title: 'آزمون فصل اول: هوش مصنوعی و شناخت آن',
    questions: [
      {
        id: 'q1',
        question: 'کدام‌یک از گزینه‌های زیر نمونه‌ای از هوش مصنوعی در زندگی روزمره است؟',
        options: [
          'چراغ راهنمایی و رانندگی ساده تایمردار',
          'پیشنهاد فیلم و انیمیشن در نتفلیکس یا آپارات بر اساس سلیقه شما',
          'مداد رنگی ۲۴ رنگ',
          'دوچرخه دنده‌ای'
        ],
        correctIndex: 1,
        explanation: 'سامانه‌های پیشنهاددهنده با یادگیری سلیقه شما از هوش مصنوعی استفاده می‌کنند.'
      },
      {
        id: 'q2',
        question: '«یادگیری ماشین» (Machine Learning) یعنی چه؟',
        options: [
          'روغن‌کاری قطعات داخلی ربات‌ها',
          'یادگیری نحوه تعمیر سخت‌افزار کامپیوتر',
          'روش آموزش به کامپیوتر با دادن نمونه‌ها و داده‌های زیاد تا الگوها را خودش کشف کند',
          'خواباندن کامپیوتر در شب'
        ],
        correctIndex: 2,
        explanation: 'در یادگیری ماشین، رایانه با بررسی داده‌ها یاد می‌گیرد تصمیم بگیرد.'
      },
      {
        id: 'q3',
        question: 'کدام جمله درباره هوش مصنوعی درست است؟',
        options: [
          'هوش مصنوعی احساسات واقعی مثل غم و شادی دارد.',
          'هوش مصنوعی خستگی‌ناپذیر است و داده‌ها را با سرعت بالا پردازش می‌کند.',
          'هوش مصنوعی نیاز به هیچ برقی ندارد.',
          'هوش مصنوعی فقط در آزمایشگاه‌های فضایی استفاده می‌شود.'
        ],
        correctIndex: 1,
        explanation: 'هوش مصنوعی سرعت پردازش بسیار بالایی دارد اما احساسات واقعی ندارد.'
      }
    ]
  },
  2: {
    id: 'quiz-2',
    chapterId: 2,
    title: 'آزمون فصل دوم: تسلط بر ChatGPT و پرامپت‌نویسی',
    questions: [
      {
        id: 'q2-1',
        question: '«پرامپت» (Prompt) چیست؟',
        options: [
          'نوعی بازی کامپیوتری اکشن',
          'دستور یا متنی که به هوش مصنوعی می‌دهیم تا برایمان کاری انجام دهد',
          'کابل اتصال اینترنت پرسرعت',
          'برق اضطراری سرورها'
        ],
        correctIndex: 1,
        explanation: 'پرامپت همان متنی است که کاربر به عنوان ورودی به مدل زبانی می‌دهد.'
      },
      {
        id: 'q2-2',
        question: 'برای اینکه ChatGPT بهترین پاسخ را به ما بدهد، چه کاری باید انجام دهیم؟',
        options: [
          'با حروف بزرگ انگلیسی بنویسیم',
          'نقش، جزئیات دقیق و خروجی مورد انتظار را شفاف در پرامپت بنویسیم',
          'فقط از شکلک استفاده کنیم',
          'کامپیوتر را ریستارت کنیم'
        ],
        correctIndex: 1,
        explanation: 'دادن نقش و جزئیات دقیق کیفیت پاسخ هوش مصنوعی را بسیار بیشتر می‌کند.'
      }
    ]
  }
};

export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: 'chal-1',
    title: 'کارآگاه هوش مصنوعی در خانه',
    description: '۳ ابزار یا وسیله هوشمند در خانه پیدا کنید و بنویسید چطور از هوش مصنوعی استفاده می‌کنند.',
    xp: 120,
    difficulty: 'آسان',
    category: 'مشاهده‌ای',
    completed: true
  },
  {
    id: 'chal-2',
    title: 'نویسنده خلاق با چت‌جی‌پتی',
    description: 'یک داستان کوتاه درباره یک ربات فضایی با کمک پرامپت‌های دقیق بنویسید.',
    xp: 180,
    difficulty: 'متوسط',
    category: 'متنی',
    completed: false
  },
  {
    id: 'chal-3',
    title: 'خالق پوستر علمی تخیلی',
    description: 'با ابزارهای تولید تصویر، تصویری از شهر آینده در سال ۳۰۰۰ بسازید.',
    xp: 250,
    difficulty: 'پیشرفته',
    category: 'تصویری',
    completed: false
  }
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { id: 'u1', name: 'سارا احمدی', avatar: '🌟', xp: 1420, rank: 1 },
  { id: 'u2', name: 'پارسای عزیز', avatar: '⚡', xp: 1290, rank: 2 },
  { id: 'nova-student-01', name: 'آریا رضایی', avatar: '🚀', xp: 450, rank: 3, isCurrentUser: true },
  { id: 'u4', name: 'مهرشاد کریمی', avatar: '🎨', xp: 390, rank: 4 },
  { id: 'u5', name: 'باران ناصری', avatar: '🐱', xp: 310, rank: 5 }
];
