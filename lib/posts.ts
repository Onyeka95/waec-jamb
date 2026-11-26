export type CtaButton = { label: string; href: string; external?: boolean };

export type Benefit = { title: string; text: string };

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[]; style?: 'check' | 'cross' | 'bullet' }
  | { type: 'benefits'; items: Benefit[] }
  | { type: 'callout'; title?: string; text: string }
  | { type: 'guarantee'; title: string; text: string; points?: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'cta'; title: string; text?: string; buttons: CtaButton[] }
  | { type: 'ps'; label: string; text: string };

export type SalesConfig = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: CtaButton;
  secondaryCta?: CtaButton;
  stats: { value: string; label: string }[];
  testimonials?: { quote: string; name: string; role: string }[];
  screenshots?: { src: string; caption?: string }[];
};

export type Post = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  excerpt: string;
  cover: string;
  images: { src: string; caption?: string }[];
  body: string[]; // plain paragraphs (older posts)
  layout?: 'article' | 'sales';
  sales?: SalesConfig; // used when layout === 'sales'
  blocks?: Block[]; // rich content (offer letters)
};

export const posts: Post[] = [
  {
    slug: 'say-yes-campaign',
    title: 'Say Yes Campaign Awareness',
    date: '2026-10-9',
    excerpt:
      'We visited the students to introduce Prepzora and show how WhatsApp can make WAEC and JAMB practice easier.',
    cover: '/blog/say-yes-campaign/sayyescover.jpg',
    images: [
      { src: '/blog/say-yes-campaign/sayyes20.jpeg', caption: 'Introducing Prepzora to the students' },
      { src: '/blog/say-yes-campaign/sayyes2.jpeg', caption: 'Prepzora team in action' },
      { src: '/blog/say-yes-campaign/sayyes3.jpeg', caption: 'Students trying their first practice questions' },
      { src: '/blog/say-yes-campaign/sayyes4.jpeg', caption: 'Prepzora and Say Yes Team' },
    ],
    body: [ "What should students say YES to after saying NO to cultism, drugs, and other social vices? Education. Learning. Personal growth. A better future.",

      "Last Friday, we had the opportunity to visit a government secondary school as part of the Say Yes Campaign, an initiative organized to encourage students to say no to cultism, drug abuse, and other negative influences while saying YES to education, healthy living, learning, and positive choices.",

      "We were grateful to collaborate with the campaign organizer, who gave us the opportunity to introduce Prepzora to the students and demonstrate how we are making exam preparation more accessible through WhatsApp.",

      "During my session with the students, I shared a lesson I learned from one of my secondary school teachers: at every stage of life, do what is necessary to successfully complete that stage.",

      "I explained that when you fail to do what is required at a particular stage, you may have to return to complete it later. Imagine spending extra time, paying additional school fees, and repeating examinations simply because you didn't put in the necessary effort when you had the opportunity.",

      "For these students, that stage is secondary school. This is their time to learn, build a solid foundation, develop good study habits, and prepare adequately for their WAEC and JAMB examinations.",

      "That is one of the problems we are building Prepzora to solve. Students don't always need another complicated platform. Sometimes, they need a simple and consistent way to learn.",

      "Since many students already use WhatsApp, Prepzora meets them where they are. Our WhatsApp-native exam preparation platform helps students practise past questions, learn from explanations, and build the consistency they need as they prepare for their examinations.",

      "One of the highlights of the event was an interactive English Language quiz. We selected questions from Prepzora and challenged the students to answer them. The first question came and nobody got it right. The second question came, and still no correct answer. We continued until the fourth question, when a student finally got the answer.",

      "That moment was a powerful reminder that there is so much more to learn and practise. From English Language to Mathematics, Chemistry, Biology, and Physics, students need regular opportunities to test their knowledge, identify what they don't know, and improve. And that is exactly why consistent practice matters.",

      "We rewarded the winner with a cash prize and shared Prepzora flyers with students and the teachers, encouraging them to explore the platform and continue practising.",

      "I'm grateful to the Say Yes Campaign team for creating this opportunity and allowing us to contribute to a cause that aligns with our mission.",

      "At Prepzora, we believe every student deserves an accessible opportunity to prepare better for their examinations. We also believe that small, consistent learning efforts can make a meaningful difference over time. The journey to better examination outcomes starts with a decision to learn and the discipline to keep practising.",

      "Say NO to negative influences. Say YES to education. Say YES to learning. Say YES to your future. And when you say YES to learning, let Prepzora be part of your journey.",
      
    ],
  },
  {
    slug: 'weekly-mock-tests-on-whatsapp-for-schools',
    title:
      'How To Run Weekly JAMB & WAEC Mock Tests For Every Student Without Printing, Computers or Manual Marking',
    date: '2026-11-25',
    excerpt:
      'An open letter to school administrators, tutorial directors and affiliates: how Prepzora turns the WhatsApp your students already use into a weekly mock-exam centre.',
    cover: '/blog/two.jpeg',
    images: [],
    body: [],
        layout: 'sales',
    sales: {
      eyebrow: 'FOR SCHOOLS, TUTORIAL CENTRES & AFFILIATES',
      headline:
        'Run Weekly Assessment, JAMB & WAEC Mock Tests For Every Student. No Printing. No Computers. No Manual Marking.',
      subheadline:
        'Prepzora turns the WhatsApp your students already use into a mock-exam centre, with a Detailed Report that shows you every result and weak topic.',
      primaryCta: {
        label: 'Book my 10-minute walkthrough',
        href: 'mailto:hello@prepzora.com',
      },
      secondaryCta: {
        label: 'Become an affiliate',
        href: 'https://forms.gle/jHwBZprsAnFbYQJk6',
        external: true,
      },
      stats: [
        { value: '₦0', label: 'hardware or server cost' },
        { value: 'Instant', label: 'marking and feedback' },
        { value: '10 mins', label: 'to see it working' },
      ],
      // Add ONLY real ones. The section stays hidden while this is empty.
      testimonials: [
        {
          quote: 'I have discovered that Prepzora have literally increased my study time and I have found it very good for different purposes',
          name: 'Calab O.E',
          role: 'Jambite, 2027',
        },
        {
          quote: 'Prepzora makes setting assessments very easy, and the students are able to get instant feedback on their performance.',
          name: 'Israel Ime',
          role: 'Private Teacher, Port Harcourt',
        },
        {
          quote: 'Fast and smooth reply from the WhatsApp coach bot.',
          name: 'Nyesom emmanuella',
          role: 'Jambite, 2027',
        },
        // add more objects here (best with 3, so the grid fills a row)
      ],
      // Dashboard / WhatsApp screenshots go in /public/blog/weekly-mock-tests/
      screenshots: [
        {
          src: '/blog/menupage.jpeg',
          caption: 'Teacher Dashboard: class completion and streaks',
        },
        {
          src: '/blog/completepractice.jpeg',
          caption: 'See exactly which topics your class is failing',
        },
        {
          src: '/blog/interface.jpeg',
          caption: 'A student answering a JAMB question inside WhatsApp',
        },
      ],
    },
    blocks: [
      {
        type: 'p',
        text: 'Dear School Owner, Principal, Tutorial Director and Affiliates,',
      },
      {
        type: 'p',
        text: 'Would you like every student in your school or class to write a full mock exam or assessment this Friday, with the results, the weak topics and the class ranking sitting on your phone by Friday evening, without printing a single page, buying a single computer or marking a single script?',
      },
      {
        type: 'p',
        text: 'If you answered yes, please read this letter to the end. It could save you hundreds of thousands of naira this term, time spent in setting and grading assessment and it could save a few of your students from a failed JAMB and other examinations.',
      },

      { type: 'h2', text: 'Who is writing, and why should you listen?' },
      {
        type: 'p',
        text: 'My name is Onyeka Iwuji, co-founder of Prepzora, a WhatsApp-native WAEC and JAMB exam preparation platform built for Nigerian secondary school students. We do not sit in an office and guess what schools need. We go to the schools. Recently we visited a government secondary school in Port Harcourt for the Say Yes Campaign. We put real Prepzora questions to the students in a live English quiz. The first question: nobody got it right. The second: nobody. It was the fourth question before a single student answered correctly.',
      },
      {
        type: 'p',
        text: 'That moment says it all. Students do not fail because they are not intelligent. They fail because they do not get enough regular, honest practice, and nobody finds out where they are weak until it is too late to fix it. Prepzora exists to fix that.',
      },

      { type: 'h2', text: 'The three problems quietly draining your school' },
      {
        type: 'p',
        text: 'Almost every school and tutorial centre we speak to is stuck on the same three problems when it comes to continuous assessment before JAMB and WAEC:',
      },
      {
        type: 'list',
        style: 'cross',
        items: [
          'The printing bill. Every weekly mock for 200+ students means thousands of pages, toner, paper and photocopy runs. It eats your budget every single week.',
          'The CBT bottleneck. A proper CBT hall needs 100+ working computers, backup power, stable internet and server licences. Most schools simply cannot afford it, so students show up to JAMB CBT for the first time on exam day.',
          'The marking delay. Scripts are marked by hand and results come back two weeks later. By then the syllabus has moved on and the gaps you could have fixed are now permanent.',
        ],
      },
      {
        type: 'p',
        text: 'Let us put a number on the first one. Assume you print a 4-page mock for 200 students at ₦50 per page. That is ₦40,000 every week and about ₦480,000 over a 12-week term, before you count the teachers\' time spent marking. (Use your own figures, because yours may be higher.) And at the end of it all, you still get no clear picture of which student is weak in which topic.',
      },

      { type: 'h2', text: 'What happens when you do nothing' },
      {
        type: 'p',
        text: 'Your students write one or two big mocks before the real exam. They get a score and no direction. Some of them first meet the CBT format on JAMB day, nervous and unprepared. Results come out, and parents do not ask why their child failed JAMB. They ask what the school did about it. Your reputation, and next year\'s admissions, ride on those results.',
      },

      { type: 'h2', text: 'The shift is already happening' },
      {
        type: 'p',
        text: 'Over 80% of Nigerian secondary school students do not have a personal computer or laptop at home. But nearly every household has an active WhatsApp. The smartest schools and tutorial centres have stopped fighting this and started using it. Instead of forcing students to come to the technology, they are bringing the exam to the phone the student already holds.',
      },
      {
        type: 'callout',
        title: 'Introducing Prepzora for Schools',
        text: 'A WhatsApp-native exam practice system with a Detailed Report Dashboard. Your students write timed JAMB and WAEC past-question, and other assessment drills right inside WhatsApp, and you see every result, streak and weak point from your own dashboard.',
      },

      { type: 'h2', text: 'What you get when you bring Prepzora to your school' },
            {
        type: 'benefits',
        items: [
          { title: 'Zero infrastructure cost', text: 'Runs on the phones your students already own. No installations, no servers, no generator for a computer lab.' },
          { title: 'Weekly mocks, no paper', text: 'Run a full mock every week and never buy another ream for it.' },
          { title: 'Instant marking', text: 'Every student gets objective grading and an explanation the moment they finish.' },
          { title: 'Bulk onboarding in minutes', text: 'Enrol a whole class with one unified class access code.' },
          { title: 'Live Teacher Report', text: 'See completion, average speed, streaks and who has gone quiet, in real time.' },
          { title: 'Weak-point radar', text: 'Find the exact topics your class is failing while there is still time to teach them.' },
          { title: 'Real JAMB & WAEC past questions', text: 'Students practise the way the real exam asks.' },
          { title: 'Progress parents can see', text: 'Show parents real numbers, not just a termly report card.' },
        ],
      },
      {
        type: 'cta',
        title: 'See how Prepzora works in 10 minutes',
        buttons: [
          { label: 'Book my walkthrough', href: 'mailto:hello@prepzora.com' },
        ],
      },
      {
        type: 'p',
        text: 'Notice what is missing from that list: hardware, software to install, IT staff and a big upfront investment. Assessment should not be restricted by who owns a laptop.',
      },

      { type: 'h2', text: 'A picture of your next Friday' },
      {
        type: 'p',
        text: 'Imagine this, as an illustration. On Monday you share your class code with your students. They join on WhatsApp in minutes. By Friday afternoon, each of them has written the weekly mock from their own phone. Before you close for the day, you get a detailed report of the mock assessment. You can see that 87% of the class completed the test, the average score, which students have gone quiet and the three topics where the class is weakest. On Monday you teach those three topics first. Next Friday you check whether the scores moved. That is continuous assessment that actually improves results.',
      },

      { type: 'h2', text: 'Your free bonuses for acting now' },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Free class setup and onboarding support for your first class. We will not leave you to figure it out alone.',
          'Free 10-minute institutional walkthrough, so you see how Prepzora works before you decide anything.',
          'Free first week mock configured for your class syllabus.',
          'Priority WhatsApp support line for your teachers during the pilot term.',
        ],
      },

      { type: 'h2', text: 'Our guarantee to you' },
            {
        type: 'guarantee',
        title: 'Try it. If it does not work for you, you do not pay.',
        text: '"Run Prepzora with one class for one month. If you do not see the benefits we promised, we refund your setup fee."',
        points: ['No long explanations', 'No arguments', 'Just a refund'],
      },

      { type: 'h2', text: 'Are you a tutor, teacher or education influencer? Become an affiliate' },
      {
        type: 'p',
        text: 'You do not have to own a school to profit from Prepzora. If you run a tutorial class, teach privately, lead a student community or simply have the trust of parents and SS2 and SS3 students, you can earn on every student who subscribes with your unique code. Share it, track your students, and see your earnings and payouts on your dashboard. Earn 20% on every subscription.',
      },

      { type: 'h2', text: 'Why you should move this week, not next term' },
      {
        type: 'p',
        text: 'JAMB and WAEC dates do not move. Every week without structured practice is a week of weak topics left unfixed. We are onboarding a limited number of schools and tutorial centres at a time so that each one gets proper attention. We are onboarding schools in Port Harcourt currently.',
      },

      {
        type: 'cta',
        title: 'School Administrators, Principals and Tutorial Directors: ready to streamline your weekly mock tests without adding hardware overhead?',
        text: 'Send us a message to book your 10-minute institutional walkthrough.',
        buttons: [
          { label: 'Book my walkthrough', href: 'mailto:hello@prepzora.com' },
          { label: 'Become an affiliate', href: 'https://forms.gle/jHwBZprsAnFbYQJk6', external: true },
          { label: 'Visit prepzora.com', href: 'https://www.prepzora.com', external: true },
        ],
      },

      {
        type: 'p',
        text: 'Here is to better results, and to students who finally get the practice they deserve.',
      },
      { type: 'p', text: 'Onyeka Iwuji, Co-founder, Prepzora' },
      {
        type: 'ps',
        label: 'P.S.',
        text: 'Every week you wait is another week of printing bills and late feedback, and your SS3 students are the ones who pay for it on exam day. Send us an email at hello@prepzora.com and see how Prepzora works in 10 minutes. It costs you nothing to look.',
      },
      {
        type: 'ps',
        label: 'P.P.S.',
        text: 'Not a school owner? Share this page with your principal, or join our affiliate programme and earn when students you refer subscribe.',
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const sortedPosts = () =>
  [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });