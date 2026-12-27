const CURRENT_YEAR = new Date().getFullYear();
const NEXT_YEAR_SHORT = String((CURRENT_YEAR + 1) % 100).padStart(2, '0');
export const ACADEMIC_SESSION = `${CURRENT_YEAR}–${NEXT_YEAR_SHORT}`;
export const ACADEMIC_SESSION_ASCII = `${CURRENT_YEAR}-${NEXT_YEAR_SHORT}`;
export const COPYRIGHT_YEAR = CURRENT_YEAR;

export const SCHOOL = {
  name: 'Shree New Best Navkar School',
  shortName: 'Navkar English School',
  trust: 'Shree Sardar Patel Study Sarkal Trust Sanchalit',
  motto: '॥ सा विद्या या विमुक्तये ॥',
  mottoMeaning: 'Knowledge is that which liberates',
  location: 'Gaushala Road, Galath Chokdi, Chuda, Ta. Bhesan, Dist. Junagadh, Gujarat 362020',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3711.085!2d70.8134937!3d21.5908716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3958734b947dc117%3A0xe61986ab910efc3c!2sChuda%20Sorath%2C%20Chuda%2C%20Gujarat%20362020!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  mapsUrl:
    'https://www.google.com/maps/place/HRR8%2B9F6,+Chuda+Sorath,+Chuda,+Gujarat+362020/@21.5914491,70.8134937,702m',
  phones: ['9429249437', '9979711688'],
  whatsapp: `https://wa.me/919429249437?text=${encodeURIComponent(`Hello Navkar School, I would like information regarding Admissions ${ACADEMIC_SESSION_ASCII}.`)}`,
  email: 'lalitchamadiya9@gmail.com',
  instagram: 'https://instagram.com/_navkar_english_school_',
  instagramHandle: '@_navkar_english_school_',
  session: ACADEMIC_SESSION,
  marqueeItems: [
    'Academic Excellence',
    'Moral Discipline',
    'English Medium Campus',
    'Smart Classrooms',
    '24×7 CCTV Security',
    'Hostel & Boarding',
    'Safe Bus Transport',
    'Cultural Pride'
  ],
  stats: [
    { value: 15, suffix: '+', label: 'Years of Excellence' },
    { value: 850, suffix: '+', label: 'Happy Students' },
    { value: 45, suffix: '+', label: 'Dedicated Faculty' },
    { value: 28, suffix: '+', label: 'Modern Classrooms' }
  ],
  dayStory: [
    {
      time: '08:30 AM — 09:00 AM',
      tag: 'Morning Assembly',
      title: 'Prayer, Yoga & Daily Awareness',
      desc: 'Each morning begins together on campus with mindful prayer, physical stretches, positive affirmations, and student-led news reading to cultivate focus and confidence.',
      image: './assets/campus-front.png',
      focus: 'center 42%'
    },
    {
      time: '09:00 AM — 01:00 PM',
      tag: 'Smart Learning',
      title: 'Interactive Core Academics',
      desc: 'Students engage in Mathematics, Science, English, Gujarati, and Social Studies inside bright, spacious smart classrooms equipped with interactive digital boards and laboratory practicals.',
      image: './assets/campus-angle.png',
      focus: 'center 35%'
    },
    {
      time: '01:30 PM — 03:30 PM',
      tag: 'Sports & Activities',
      title: 'Athletics, Arts & Expression',
      desc: 'Dedicated time for outdoor sports including Athletics, Kabaddi, and Kho-Kho alongside music, drawing, and cultural preparation that builds resilience and teamwork.',
      image: './assets/campus-front.png',
      focus: 'right 68%'
    },
    {
      time: 'Evening Care',
      tag: 'Residential Hostel',
      title: 'A Disciplined Home Away from Home',
      desc: 'For outstation learners, our campus offers clean dormitories, 100% hygienic pure vegetarian meals, supervised evening study hours, and 24×7 resident warden guidance.',
      image: './assets/campus-angle.png',
      focus: 'left 55%'
    }
  ],
  programs: [
    {
      category: 'preschool',
      level: 'Pre-School',
      title: 'KG',
      age: 'Ages 3 – 4',
      focus: 'Play & Rhymes',
      desc: 'Sensory exploration, play-based discovery, early phonics, rhymes, and joyful socialization in a caring environment.'
    },
    {
      category: 'preschool',
      level: 'Pre-School',
      title: 'LKG',
      age: 'Ages 4 – 5',
      focus: 'Phonics & Crafts',
      desc: 'Foundational letter recognition, early number sense, fine motor development, and expressive storytelling.'
    },
    {
      category: 'preschool',
      level: 'Kindergarten',
      title: 'UKG',
      age: 'Ages 5 – 6',
      focus: 'Reading & Numeracy',
      desc: 'Confident reading readiness, elementary mathematics, environmental awareness, and creative art projects.'
    },
    {
      category: 'primary',
      level: 'Primary Wing',
      title: 'Std. 1 to 5',
      age: 'Ages 6 – 11',
      focus: 'Core Mastery',
      desc: 'Strong academic grounding in Mathematics, English, Science, Gujarati, Social Studies, and early Computer literacy.'
    },
    {
      category: 'middle',
      level: 'Middle School',
      title: 'Std. 6 to 9',
      age: 'Ages 11 – 15',
      focus: 'STEM & Leadership',
      desc: 'Conceptual rigor, hands-on science laboratory practicals, analytical problem-solving, and structured sports coaching.'
    }
  ],
  facilities: [
    {
      title: 'Smart Classrooms',
      desc: 'Interactive digital LED panels and multimedia teaching that bring every concept clearly to life.',
      span: 'wide'
    },
    {
      title: 'Science Laboratory',
      desc: 'Practical apparatus for Physics, Chemistry, and Biology discovery.',
      span: ''
    },
    {
      title: 'Computer Lab',
      desc: 'Modern workstations nurturing early digital fluency and logical skills.',
      span: ''
    },
    {
      title: 'Central Library',
      desc: 'A calm, curated collection of academic references and storybooks.',
      span: ''
    },
    {
      title: 'Playground & Sports',
      desc: 'Expansive green grounds supporting Athletics, Kabaddi, Kho-Kho, and daily physical fitness.',
      span: 'wide-soft'
    },
    {
      title: 'Music & Culture',
      desc: 'Vocal and instrumental training celebrating Gujarat’s rich cultural heritage.',
      span: ''
    },
    {
      title: 'Hostel & Boarding',
      desc: 'Safe residential dormitories, pure veg dining, supervised study hours, and 24×7 warden care.',
      span: 'wide'
    },
    {
      title: '24×7 CCTV Security',
      desc: 'Comprehensive camera coverage and monitored campus entry gates.',
      span: ''
    },
    {
      title: 'School Transport',
      desc: 'Reliable buses and vans serving Chuda, Bhesan, Galath Chokdi, and nearby villages.',
      span: ''
    }
  ],
  achievements: [
    {
      index: '01',
      year: 'Academic Rank 2024',
      title: '100% Board Pass Rate',
      desc: 'Consistent academic excellence with top student distinctions across every core subject.'
    },
    {
      index: '02',
      year: 'Champions 2024',
      title: 'District Sports Honours',
      desc: 'Gold medal performances in Athletics, Kabaddi, and Kho-Kho inter-school championships.'
    },
    {
      index: '03',
      year: '1st Prize Winner',
      title: 'Science Exhibition Award',
      desc: 'Recognized for innovative eco-friendly models crafted by our Std. 8 & Std. 9 students.'
    },
    {
      index: '04',
      year: 'Annual Gala Best',
      title: 'Cultural Excellence',
      desc: 'Honoured for best stage dance and dramatic performances across Junagadh district schools.'
    }
  ],
  principalQuote:
    'Our mission is to provide quality education that empowers students to become responsible, confident, and compassionate individuals. We believe in nurturing every child’s unique potential.',
  testimonials: [
    {
      quote:
        'Navkar School provides an excellent environment for children. My daughter in Std. 4 has improved tremendously in English fluency and confidence.',
      name: 'Ramesh Patel',
      role: 'Parent of Std. 4 Student'
    },
    {
      quote:
        'The teachers give individual attention to every child. Smart classrooms and computer labs make learning truly interactive and enjoyable.',
      name: 'Sunil Bhesaniya',
      role: 'Parent of LKG Student'
    },
    {
      quote:
        'A safe campus, full CCTV security, and dedicated bus transportation give our family complete peace of mind every single day.',
      name: 'Meena Ben',
      role: 'Parent of Std. 7 Student'
    }
  ],
  events: [
    { month: 1, day: 14, title: 'Uttarayan Festival Celebration', desc: 'Safe morning kite-flying celebration & festive snacks on campus.' },
    { month: 1, day: 26, title: 'Republic Day Celebration', desc: 'Flag hoisting, patriotic parade & student speeches at ground.' },
    { month: 2, day: 28, title: 'Annual Science & Innovation Fair', desc: 'Exhibition of student models, experiments & eco projects.' },
    { month: 3, day: 14, title: 'Annual Sports Meet', desc: 'Inter-house Athletics, Kabaddi, and Kho-Kho tournaments.' },
    { month: 6, day: 21, title: 'International Yoga Day', desc: 'Guided morning yoga & wellness session across all standards.' },
    { month: 8, day: 15, title: 'Independence Day Celebration', desc: 'Parade, flag hoisting & cultural performances on campus.' },
    { month: 9, day: 5, title: 'Teachers’ Day Special Function', desc: 'Student-led teaching sessions & honouring our faculty.' },
    { month: 10, day: 2, title: 'Gandhi Jayanti & Seva Drive', desc: 'Prayer assembly & campus cleanliness awareness activity.' },
    { month: 11, day: 14, title: 'Children’s Day Cultural Gala', desc: 'Music, dance, games & joyful stage performances.' },
    { month: 12, day: 25, title: 'Annual Day & Prize Distribution', desc: 'Celebrating academic toppers, sports champions & cultural stars.' }
  ],
  admissionSteps: [
    {
      num: '01',
      title: 'Inquiry & Campus Visit',
      desc: 'Submit a quick online inquiry or visit our Chuda campus to tour classrooms, labs, and hostel facilities.'
    },
    {
      num: '02',
      title: 'Registration Form',
      desc: 'Complete the admission registration form for Pre-School (KG–UKG), Primary (Std. 1–5), or Middle School (Std. 6–9).'
    },
    {
      num: '03',
      title: 'Verification & Enrollment',
      desc: 'Submit Birth Certificate, Transfer Certificate (Std. 2–9), photographs, and Aadhaar copies to confirm admission.'
    }
  ],
  faqs: [
    {
      q: 'What classes are offered at Shree New Best Navkar School?',
      a: 'We offer comprehensive English-medium education from Pre-School (KG, LKG, UKG) through Middle School (Std. 1 to Std. 9).'
    },
    {
      q: 'What documents are required for admission?',
      a: 'Required documents include the child’s Birth Certificate, Transfer Certificate (for Std. 2 to 9), passport-size photographs, and Aadhaar card copies.'
    },
    {
      q: 'Is safe transport available from nearby villages?',
      a: 'Yes. Managed school buses and vans cover Chuda, Bhesan, Galath Chokdi, and surrounding villages with trained drivers and attendants.'
    },
    {
      q: 'Do you offer hostel and boarding facilities?',
      a: 'Yes. Outstation students benefit from clean residential dormitories, hygienic pure vegetarian meals, supervised evening study hours, and 24×7 resident wardens.'
    }
  ]
};
