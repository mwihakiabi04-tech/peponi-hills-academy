export const SCHOOL_IMAGES = {
  heroCampus: '/src/assets/images/peponi_hero_campus_1796122749941.jpg',
  classroomCbe: '/src/assets/images/peponi_classroom_cbe_1796122750487.jpg',
  sportsFootball: '/src/assets/images/peponi_sports_football_1796122752244.jpg',
  musicArts: '/src/assets/images/peponi_music_arts_1796122751224.jpg',
  wildlifeExcursion: '/src/assets/images/peponi_wildlife_excursion_1796122752803.jpg',
  headteacherPortrait: '/src/assets/images/peponi_headteacher_portrait_1796122752224.jpg',
} as const;

export const SCHOOL_INFO = {
  name: 'Peponi Hills Academy',
  tagline: 'Inspiring Excellence, Building Tomorrow.',
  address: 'Peponi Hills Ridge Road, Plot 42, Kiambu Highlands, Nairobi, Kenya',
  postalAddress: 'P.O. Box 14820 – 00800, Nairobi (Fictional Address)',
  phonePlaceholder: '+254 700 123 456 (Placeholder)',
  emailPlaceholder: 'admissions@peponihills.ac.ke (Placeholder)',
  officeHours: [
    { day: 'Monday – Friday', hours: '7:30 AM – 4:30 PM EAT' },
    { day: 'Saturday (Admissions & Tours)', hours: '8:30 AM – 12:30 PM EAT' },
    { day: 'Sunday & Public Holidays', hours: 'Closed' },
  ],
} as const;

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Competency-Based Mastery',
    description:
      'Learner-centred discovery aligned with Kenya’s CBE framework, nurturing critical thinking, numeracy, and confident communication.',
  },
  {
    index: '02',
    title: 'Character & Stewardship',
    description:
      'Daily mentorship rooted in integrity, empathy, environmental care, and respectful community leadership.',
  },
  {
    index: '03',
    title: 'Balanced Co-Curricular Life',
    description:
      'Structured athletics, swimming, choral music, drama, and outdoor conservation tours integrated into every school term.',
  },
];

export interface NewsEventItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  linkTo: string;
}

export const UPCOMING_NEWS_EVENTS: NewsEventItem[] = [
  {
    id: 'open-morning',
    date: 'Term I · Feb 14',
    category: 'Admissions',
    title: 'Prospective Parents’ Campus Open Morning',
    summary:
      'Guided classroom tours, meetings with the Headteacher, and an overview of our Lower and Upper Primary CBE programme.',
    linkTo: '/admissions',
  },
  {
    id: 'inter-house-sports',
    date: 'Term I · Mar 07',
    category: 'Athletics',
    title: 'Annual Inter-House Sports & Swimming Gala',
    summary:
      'Track races, football finals, basketball relays, and swimming heats celebrating teamwork across our four school houses.',
    linkTo: '/events',
  },
  {
    id: 'wildlife-tour',
    date: 'Term II · May 22',
    category: 'School Trips',
    title: 'Grade 4–6 Nairobi National Park Conservation Tour',
    summary:
      'Field observation notebooks, wildlife habitats study, and guided environmental education with Kenya Wildlife educators.',
    linkTo: '/trips',
  },
  {
    id: 'cultural-festival',
    date: 'Term II · Jun 19',
    category: 'Music & Arts',
    title: 'Peponi Cultural, Music & Drama Festival',
    summary:
      'Choral harmonies, traditional percussion, verse speaking, and original stage plays performed by pupils for families.',
    linkTo: '/events',
  },
];

export interface ActivityItem {
  id: string;
  title: string;
  category: 'Sports & Aquatics' | 'Creative & Performing Arts' | 'Clubs & Competitions';
  schedule: string;
  grades: string;
  description: string;
  scene: 'football' | 'basketball' | 'swimming' | 'music' | 'drama' | 'art' | 'debate' | 'science' | 'nature' | 'competitions';
}

export const SCHOOL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'football',
    title: 'Football & Athletics',
    category: 'Sports & Aquatics',
    schedule: 'Tuesdays & Thursdays · 3:15 PM',
    grades: 'Grades 1–6',
    description:
      'Structured coaching on our manicured grass pitches focusing on ball mastery, spatial awareness, fair play, and regional inter-school fixtures.',
    scene: 'football',
  },
  {
    id: 'basketball',
    title: 'Basketball',
    category: 'Sports & Aquatics',
    schedule: 'Mondays & Wednesdays · 3:15 PM',
    grades: 'Grades 3–6',
    description:
      'Court fundamentals, passing drills, defensive teamwork, and friendly invitational tournaments on dedicated outdoor courts.',
    scene: 'basketball',
  },
  {
    id: 'swimming',
    title: 'Swimming & Water Safety',
    category: 'Sports & Aquatics',
    schedule: 'Weekly P.E. & Squad Sessions',
    grades: 'Grades 1–6',
    description:
      'Progressive stroke technique, water confidence, lifesaving awareness, and inter-house swimming galas supervised by certified instructors.',
    scene: 'swimming',
  },
  {
    id: 'music',
    title: 'Music & Choir',
    category: 'Creative & Performing Arts',
    schedule: 'Wednesdays & Fridays · 2:45 PM',
    grades: 'Grades 1–6',
    description:
      'Junior and senior school choirs, recorder ensembles, keyboard instruction, and East African acoustic percussion.',
    scene: 'music',
  },
  {
    id: 'dance-drama',
    title: 'Dance & Drama',
    category: 'Creative & Performing Arts',
    schedule: 'Tuesdays · 3:15 PM',
    grades: 'Grades 1–6',
    description:
      'Expressive storytelling, Kenyan cultural folk dance, choral verse, and stagecraft culminating in annual school productions.',
    scene: 'drama',
  },
  {
    id: 'art-creative',
    title: 'Art & Creative Studio',
    category: 'Creative & Performing Arts',
    schedule: 'Thursdays · 3:15 PM',
    grades: 'Grades 1–6',
    description:
      'Drawing, watercolour painting, clay modelling, textile weaving, and recycled sculpture showcased at the end-of-term exhibition.',
    scene: 'art',
  },
  {
    id: 'debates',
    title: 'Debates & Public Speaking',
    category: 'Clubs & Competitions',
    schedule: 'Mondays · 3:15 PM',
    grades: 'Grades 4–6',
    description:
      'Structured parliamentary debates, persuasive speech writing, and articulate listening skills for confident young speakers.',
    scene: 'debate',
  },
  {
    id: 'science-club',
    title: 'Young Innovators Science Club',
    category: 'Clubs & Competitions',
    schedule: 'Wednesdays · 3:15 PM',
    grades: 'Grades 3–6',
    description:
      'Hands-on physics investigations, simple robotics kits, water filtration models, and solar experiments.',
    scene: 'science',
  },
  {
    id: 'nature-club',
    title: 'Nature & Environmental Club',
    category: 'Clubs & Competitions',
    schedule: 'Fridays · 2:30 PM',
    grades: 'Grades 1–6',
    description:
      'Campus kitchen gardening, indigenous tree nursery care, birdwatching walks, and zero-waste campus stewardship.',
    scene: 'nature',
  },
  {
    id: 'competitions',
    title: 'Educational Competitions',
    category: 'Clubs & Competitions',
    schedule: 'Termly Regional Events',
    grades: 'Grades 3–6',
    description:
      'Mathematics olympiads, spelling bees, Kenya Music Festival entries, and inter-school science congress challenges.',
    scene: 'competitions',
  },
];

export interface TripItem {
  id: string;
  title: string;
  location: string;
  grades: string;
  focus: string;
  description: string;
  highlights: string[];
  scene: 'wildlife' | 'museum' | 'cultural' | 'conservation';
}

export const SCHOOL_TRIPS: TripItem[] = [
  {
    id: 'nairobi-national-park',
    title: 'Wildlife & Savannah Ecology Excursion',
    location: 'Nairobi National Park & Safari Walk',
    grades: 'Grades 3–6',
    focus: 'Science & Conservation',
    description:
      'Pupils observe giraffes, rhinos, and savannah ecosystems alongside park educators, recording field sketches and habitat notes.',
    highlights: [
      'Guided game drive and boardwalk habitat observation',
      'Conservation briefing on endangered Kenyan wildlife',
      'Reflective field journal assessment back in class',
    ],
    scene: 'wildlife',
  },
  {
    id: 'national-museum',
    title: 'History, Fossils & Heritage Discovery',
    location: 'National Museums of Kenya',
    grades: 'Grades 4–6',
    focus: 'Social Studies & Heritage',
    description:
      'Interactive gallery study of Kenya’s early human heritage, biodiversity exhibits, botanical gardens, and cultural artefacts.',
    highlights: [
      'Curator-led tour through the Cradle of Humankind gallery',
      'Reptile ecology and botanical trail workshop',
      'Sketching traditional Kenyan artefacts and architecture',
    ],
    scene: 'museum',
  },
  {
    id: 'bomas-cultural',
    title: 'Kenyan Cultural & Homesteads Tour',
    location: 'Bomas of Kenya & Karen Heritage Trail',
    grades: 'Grades 2–5',
    focus: 'Music, Dance & History',
    description:
      'Exploring traditional Kenyan architecture, storytelling traditions, and live regional dance ensembles in a vibrant cultural setting.',
    highlights: [
      'Guided tour of traditional regional homestead designs',
      'Live folk music and rhythmic dance demonstration',
      'Cross-cultural appreciation projects in Social Studies',
    ],
    scene: 'cultural',
  },
  {
    id: 'karura-conservation',
    title: 'Forest Canopy & Tree-Planting Day',
    location: 'Karura Forest Environmental Reserve',
    grades: 'Grades 1–6',
    focus: 'Environmental Stewardship',
    description:
      'Nature walks beneath indigenous highland trees paired with hands-on seedling planting and watershed conservation activities.',
    highlights: [
      'Each class plants and logs indigenous seedlings',
      'Guided stream and waterfall ecology walk',
      'Zero-plastic picnic and outdoor team reflection',
    ],
    scene: 'conservation',
  },
];

export interface SchoolEventItem {
  id: string;
  title: string;
  season: string;
  category: 'Performance' | 'Ceremony' | 'Athletics & Community';
  summary: string;
  details: string;
  scene: 'music' | 'drama' | 'talent' | 'sportsday' | 'prizegiving' | 'graduation' | 'parentsday';
}

export const SCHOOL_EVENTS: SchoolEventItem[] = [
  {
    id: 'music-cultural-fest',
    title: 'Annual Music & Cultural Festival',
    season: 'Term II · June',
    category: 'Performance',
    summary: 'Choral harmonies, traditional Kenyan folk songs, and instrumental ensembles.',
    details:
      'Every grade takes the auditorium stage to perform sacred, classical, and Kenyan folk repertoire, celebrating vocal discipline and cultural heritage.',
    scene: 'music',
  },
  {
    id: 'drama-showcase',
    title: 'Drama & Spoken Word Evening',
    season: 'Term II · July',
    category: 'Performance',
    summary: 'Original short plays, choral verse, and dramatic storytelling by pupils.',
    details:
      'Written and rehearsed through the Drama Club and English department, giving young performers poise, diction, and collaborative stage confidence.',
    scene: 'drama',
  },
  {
    id: 'talent-show',
    title: 'Peponi Young Stars Talent Show',
    season: 'Term III · October',
    category: 'Performance',
    summary: 'A joyful celebration of solo instruments, poetry, dance, and visual arts.',
    details:
      'A supportive afternoon showcase where pupils share personal passions—from acoustic guitar and piano to spoken poetry and origami design.',
    scene: 'talent',
  },
  {
    id: 'sports-day',
    title: 'Inter-House Athletics & Sports Day',
    season: 'Term I · March',
    category: 'Athletics & Community',
    summary: 'Track sprints, relays, football finals, and house spirit cheers.',
    details:
      'Parents and pupils gather along the main pitch to cheer for Mara, Kilimanjaro, Tana, and Amboseli Houses in a full day of sportsmanship.',
    scene: 'sportsday',
  },
  {
    id: 'prize-giving',
    title: 'Annual Prize-Giving Ceremony',
    season: 'Term III · November',
    category: 'Ceremony',
    summary: 'Honouring academic curiosity, effort, kindness, and service.',
    details:
      'Awards recognize consistent growth across academics, reading, science inquiry, creative arts, and peer leadership—not solely top exam scores.',
    scene: 'prizegiving',
  },
  {
    id: 'graduation',
    title: 'Grade 6 Graduation Celebration',
    season: 'Term III · November',
    category: 'Ceremony',
    summary: 'Celebrating our departing Upper Primary pioneers as they step into Junior School.',
    details:
      'A proud milestone ceremony featuring speeches by Grade 6 prefects, choral tributes, and the presentation of Primary Completion Certificates.',
    scene: 'graduation',
  },
  {
    id: 'parents-day',
    title: 'Parents’ Open Days & Learning Clinics',
    season: 'Every Term',
    category: 'Athletics & Community',
    summary: 'Individual teacher consultations and student portfolio exhibitions.',
    details:
      'Families review CBE learner portfolios side-by-side with class teachers to celebrate strengths and plan supportive next steps.',
    scene: 'parentsday',
  },
];

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: 'Leadership' | 'Heads of Department' | 'Class Teachers' | 'Sports & Co-Curricular';
  qualifications: string;
  bio: string;
  portrait?: string;
  initials: string;
}

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: 'headteacher',
    name: 'Mrs. Grace Wanjiku Kamau',
    role: 'Headteacher',
    department: 'Leadership',
    qualifications: 'M.Ed. Educational Leadership · B.Ed. (Arts)',
    bio: 'With over 18 years leading Kenyan primary schools, Mrs. Kamau champions warm pastoral care alongside rigorous Competency-Based learning.',
    portrait: SCHOOL_IMAGES.headteacherPortrait,
    initials: 'GK',
  },
  {
    id: 'deputy-head',
    name: 'Mr. David Kiprop Chesang',
    role: 'Deputy Headteacher (Student Welfare & Operations)',
    department: 'Leadership',
    qualifications: 'B.Ed. (Science) · Diploma in School Management',
    bio: 'Oversees daily school life, student discipline rooted in restorative guidance, campus safety, and smooth parent communication.',
    initials: 'DC',
  },
  {
    id: 'academic-director',
    name: 'Dr. Faith Muthoni Njoroge',
    role: 'Director of Academics & CBE Curriculum',
    department: 'Leadership',
    qualifications: 'Ph.D. Curriculum Studies · M.Ed.',
    bio: 'Leads curriculum design, teacher mentorship, and formative learner portfolios across both Lower and Upper Primary.',
    initials: 'FN',
  },
  {
    id: 'hod-stem',
    name: 'Mr. Samuel Otieno Odhiambo',
    role: 'Head of Mathematics, Science & Digital Learning',
    department: 'Heads of Department',
    qualifications: 'B.Sc. Applied Mathematics · PGDE',
    bio: 'Coordinates practical science discovery labs, mental numeracy clinics, and coding workshops across Grades 1 to 6.',
    initials: 'SO',
  },
  {
    id: 'hod-languages',
    name: 'Ms. Beatrice Achieng Owino',
    role: 'Head of Languages & Reading Programmes',
    department: 'Heads of Department',
    qualifications: 'B.Ed. English & Kiswahili',
    bio: 'Curates the school library collection, guided phonics in Lower Primary, and our weekly English & Kiswahili debate clubs.',
    initials: 'BO',
  },
  {
    id: 'teacher-lower',
    name: 'Ms. Esther Nyambura Mwangi',
    role: 'Lead Class Teacher — Lower Primary (Grade 2)',
    department: 'Class Teachers',
    qualifications: 'B.Ed. Early Childhood & Primary Education',
    bio: 'Creates nurturing, hands-on classroom routines where young learners build confidence in reading, numeracy, and curiosity.',
    initials: 'EM',
  },
  {
    id: 'teacher-upper',
    name: 'Mr. Peter Mutua Kioko',
    role: 'Lead Class Teacher — Upper Primary (Grade 6)',
    department: 'Class Teachers',
    qualifications: 'B.Ed. Upper Primary Humanities',
    bio: 'Guides Grade 6 candidates through Upper Primary projects, leadership responsibilities, and readiness for Junior School.',
    initials: 'PK',
  },
  {
    id: 'sports-coord',
    name: 'Coach Daniel Barasa Wekesa',
    role: 'Sports & Swimming Coordinator',
    department: 'Sports & Co-Curricular',
    qualifications: 'B.Sc. Exercise & Sports Science · Certified Lifeguard',
    bio: 'Directs football, basketball, athletics, and swimming safety programmes with an emphasis on sportsmanship and joyful movement.',
    initials: 'DW',
  },
  {
    id: 'arts-coord',
    name: 'Mrs. Miriam Chebet Ruto',
    role: 'Music, Drama & Cultural Arts Coordinator',
    department: 'Sports & Co-Curricular',
    qualifications: 'B.Mus. Music Education',
    bio: 'Conducts the Peponi Hills Senior Choir and prepares pupils for music festivals, dramatic showcases, and cultural celebrations.',
    initials: 'MR',
  },
];

export type GalleryCategory =
  | 'All'
  | 'School Environment'
  | 'Classrooms'
  | 'Sports'
  | 'Music and Arts'
  | 'School Trips'
  | 'Events and Performances'
  | 'Students and Teachers';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image?: string;
  alt: string;
  plateScene?:
    | 'campus-courtyard'
    | 'science-lab'
    | 'basketball-court'
    | 'swimming-pool'
    | 'art-studio'
    | 'museum-trip'
    | 'graduation-stage'
    | 'library-reading';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-campus',
    title: 'Morning Walk Along the Main Courtyard',
    category: 'School Environment',
    caption: 'Pupils arriving along the stone walkways shaded by mature acacia trees.',
    image: SCHOOL_IMAGES.heroCampus,
    alt: 'Kenyan primary school pupils in navy and green uniforms walking across the sunlit Peponi Hills Academy courtyard.',
  },
  {
    id: 'gal-classroom',
    title: 'Guided Discovery in Upper Primary',
    category: 'Classrooms',
    caption: 'Small-group science and planetary inquiry guided by a class teacher.',
    image: SCHOOL_IMAGES.classroomCbe,
    alt: 'Kenyan primary school teacher guiding pupils around a classroom table with science models and notebooks.',
  },
  {
    id: 'gal-football',
    title: 'Afternoon Football on the Highland Pitch',
    category: 'Sports',
    caption: 'Friendly house fixtures building teamwork and agility after lessons.',
    image: SCHOOL_IMAGES.sportsFootball,
    alt: 'Kenyan primary school pupils in green and navy sports kits playing football on a grass pitch.',
  },
  {
    id: 'gal-music',
    title: 'Choral & Percussion Ensemble Showcase',
    category: 'Music and Arts',
    caption: 'Senior choir and traditional drummers performing in the wood-panelled hall.',
    image: SCHOOL_IMAGES.musicArts,
    alt: 'Kenyan primary school choir with gold sashes and drummers performing on stage.',
  },
  {
    id: 'gal-excursion',
    title: 'Giraffe Observation at Nairobi National Park',
    category: 'School Trips',
    caption: 'Pupils recording field notes beside the savannah viewing platform.',
    image: SCHOOL_IMAGES.wildlifeExcursion,
    alt: 'Kenyan pupils in field hats and khaki uniforms watching giraffes with a park guide.',
  },
  {
    id: 'gal-headteacher',
    title: 'Mentorship Inside the School Library',
    category: 'Students and Teachers',
    caption: 'Headteacher Mrs. Grace Kamau welcoming families inside the timber-beamed library.',
    image: SCHOOL_IMAGES.headteacherPortrait,
    alt: 'Portrait of Kenyan school headteacher in navy blazer standing in the school library.',
  },
  {
    id: 'gal-swimming',
    title: 'Morning Squad Training at the 25m Pool',
    category: 'Sports',
    caption: 'Supervised stroke coaching and water-safety drills for Lower and Upper Primary.',
    plateScene: 'swimming-pool',
    alt: 'Illustrated architectural plate of the Peponi Hills Academy swimming lanes.',
  },
  {
    id: 'gal-art-studio',
    title: 'Termly Fine Art & Clay Exhibition',
    category: 'Music and Arts',
    caption: 'Student watercolours, beadwork, and ceramics prepared for Parents’ Open Day.',
    plateScene: 'art-studio',
    alt: 'Illustrated plate of primary school art studio easels and creative projects.',
  },
  {
    id: 'gal-graduation',
    title: 'Grade 6 Prize-Giving & Graduation',
    category: 'Events and Performances',
    caption: 'Celebrating academic effort, character awards, and our graduating class.',
    plateScene: 'graduation-stage',
    alt: 'Illustrated stage plate of the annual Peponi Hills Prize-Giving ceremony.',
  },
  {
    id: 'gal-museum',
    title: 'National Museum Heritage Excursion',
    category: 'School Trips',
    caption: 'Guided history and biodiversity notes during our Grade 5 cultural tour.',
    plateScene: 'museum-trip',
    alt: 'Illustrated field plate of the National Museum excursion.',
  },
  {
    id: 'gal-library',
    title: 'Quiet Reading Hour & Literacy Mentorship',
    category: 'Classrooms',
    caption: 'Daily reading circles building lifelong fluency in English and Kiswahili.',
    plateScene: 'library-reading',
    alt: 'Illustrated plate of the sunlit Peponi Hills reading library.',
  },
  {
    id: 'gal-quad',
    title: 'Ivory Verandas & Shaded Learning Gardens',
    category: 'School Environment',
    caption: 'Quiet outdoor benches surrounded by indigenous highland greenery.',
    plateScene: 'campus-courtyard',
    alt: 'Illustrated architectural plate of the Peponi Hills Academy courtyard.',
  },
];

export const ADMISSIONS_STEPS = [
  {
    step: '01',
    title: 'Submit an Enquiry & Schedule a Tour',
    description:
      'Complete our online enquiry form to arrange a personal tour of our classrooms, library, and grounds with our Admissions Coordinator.',
  },
  {
    step: '02',
    title: 'Friendly Learner Assessment',
    description:
      'Prospective pupils join an age-appropriate, welcoming literacy, numeracy, and observation session so we can understand their learning style.',
  },
  {
    step: '03',
    title: 'Placement Offer & Documentation',
    description:
      'Following assessment review, families receive a formal placement offer together with term dates, uniform guide, and orientation schedule.',
  },
  {
    step: '04',
    title: 'Welcome & Orientation Morning',
    description:
      'New learners meet their class teacher, house peers, and buddy mentors before their first week begins.',
  },
];

export const ADMISSIONS_FAQS = [
  {
    question: 'Which curriculum does Peponi Hills Academy follow?',
    answer:
      'We deliver Kenya’s Competency-Based Education (CBE) curriculum across Lower Primary (Grades 1–3) and Upper Primary (Grades 4–6), enriched with digital literacy, reading clinics, and structured co-curricular activities.',
  },
  {
    question: 'What is the typical class size?',
    answer:
      'We maintain balanced classes of approximately 22–26 learners per stream with dedicated teacher attention and Lower Primary teaching assistants.',
  },
  {
    question: 'Are school transport and lunch programmes available?',
    answer:
      'Yes. We offer optional vetted school bus routes across surrounding Nairobi and Kiambu neighbourhoods, as well as a nutritious freshly prepared mid-morning snack and hot lunch programme.',
  },
  {
    question: 'How are co-curricular activities scheduled?',
    answer:
      'Swimming and physical education take place during the core school day, while clubs, music, football, basketball, and debates run on designated afternoons from 2:45 PM to 4:00 PM.',
  },
];
