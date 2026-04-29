const productions = [
  {
    name: 'Dharma Productions',
    email: 'casting@dharma.com',
    password: 'Password123',
    role: 'production',
    productionProfile: {
      companyName: 'Dharma Productions',
      description: 'One of India\'s leading production houses known for blockbuster Bollywood films.',
      website: 'https://www.dharmamovies.com',
      establishedYear: 1976,
      genre: ['drama', 'romance', 'action']
    }
  },
  {
    name: 'Excel Entertainment',
    email: 'talent@excel.com',
    password: 'Password123',
    role: 'production',
    productionProfile: {
      companyName: 'Excel Entertainment',
      description: 'Creative production house behind cult classics and contemporary hits.',
      website: 'https://www.excelmovies.com',
      establishedYear: 1999,
      genre: ['comedy', 'drama', 'thriller']
    }
  },
  {
    name: 'Phantom Films',
    email: 'auditions@phantom.com',
    password: 'Password123',
    role: 'production',
    productionProfile: {
      companyName: 'Phantom Films',
      description: 'Indie production house focused on bold, unconventional storytelling.',
      website: 'https://www.phantomfilms.in',
      establishedYear: 2011,
      genre: ['thriller', 'horror', 'drama']
    }
  }
];

const actors = [
  {
    name: 'Arjun Mehta',
    email: 'arjun@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 28,
      gender: 'male',
      languages: ['Hindi', 'English', 'Punjabi'],
      skills: ['action', 'martial arts', 'horse riding'],
      experienceYears: 5,
      height: 182,
      physique: 'athletic',
      bio: 'Trained at FTII Pune. Specialise in action and dramatic roles.',
      portfolioLinks: ['https://imdb.com/arjunmehta']
    }
  },
  {
    name: 'Priya Sharma',
    email: 'priya@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 24,
      gender: 'female',
      languages: ['Hindi', 'English', 'Marathi'],
      skills: ['classical dance', 'singing', 'comedy'],
      experienceYears: 3,
      height: 163,
      physique: 'slim',
      bio: 'NSD graduate with strong stage performance background.',
      portfolioLinks: []
    }
  },
  {
    name: 'Rohan Das',
    email: 'rohan@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 32,
      gender: 'male',
      languages: ['Hindi', 'Bengali', 'English'],
      skills: ['drama', 'villain roles', 'comedy'],
      experienceYears: 8,
      height: 176,
      physique: 'average',
      bio: 'Character actor with 8 years of theatre and film experience.',
      portfolioLinks: []
    }
  },
  {
    name: 'Kavya Nair',
    email: 'kavya@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 22,
      gender: 'female',
      languages: ['Malayalam', 'Hindi', 'English', 'Tamil'],
      skills: ['dance', 'action', 'romance'],
      experienceYears: 1,
      height: 167,
      physique: 'slim',
      bio: 'Fresh graduate from Chennai Film Institute. Strong dancer.',
      portfolioLinks: []
    }
  },
  {
    name: 'Vikram Singh',
    email: 'vikram@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 35,
      gender: 'male',
      languages: ['Hindi', 'English'],
      skills: ['villain roles', 'action', 'stunts'],
      experienceYears: 12,
      height: 188,
      physique: 'heavy',
      bio: 'Seasoned actor known for intense villainous roles.',
      portfolioLinks: []
    }
  },
  {
    name: 'Ananya Joshi',
    email: 'ananya@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 26,
      gender: 'female',
      languages: ['Hindi', 'Gujarati', 'English'],
      skills: ['comedy', 'drama', 'improvisation'],
      experienceYears: 4,
      height: 160,
      physique: 'average',
      bio: 'Comedy specialist with strong improv background.',
      portfolioLinks: []
    }
  },
  {
    name: 'Siddharth Kumar',
    email: 'sid@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 29,
      gender: 'male',
      languages: ['Hindi', 'English', 'Kannada'],
      skills: ['romance', 'drama', 'singing'],
      experienceYears: 6,
      height: 178,
      physique: 'athletic',
      bio: 'Romantic lead specialist. Also a trained singer.',
      portfolioLinks: []
    }
  },
  {
    name: 'Meera Pillai',
    email: 'meera@actor.com',
    password: 'Password123',
    role: 'actor',
    actorProfile: {
      age: 30,
      gender: 'female',
      languages: ['Hindi', 'Malayalam', 'Tamil', 'English'],
      skills: ['drama', 'thriller', 'action'],
      experienceYears: 7,
      height: 170,
      physique: 'athletic',
      bio: 'Multilingual actress with strong action and dramatic range.',
      portfolioLinks: []
    }
  }
];

const roles = [
  {
    productionEmail: 'casting@dharma.com',
    title: 'Lead Hero - Aasman',
    projectName: 'Aasman',
    description: 'A charismatic male lead for a soaring romance-drama with action beats.',
    roleType: 'hero',
    requirements: {
      gender: 'male',
      ageMin: 25,
      ageMax: 35,
      languages: ['Hindi', 'English'],
      skills: ['action', 'drama'],
      physique: ['athletic'],
      experienceMin: 3
    },
    compensation: 'INR 15-20 lakh project fee',
    location: 'Mumbai',
    deadline: new Date('2026-06-15'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'happy',
      emotionWeights: { angry: 0, happy: 40, sad: 10, fearful: 0, disgusted: 0, surprised: 20, neutral: 30 }
    }
  },
  {
    productionEmail: 'casting@dharma.com',
    title: 'Female Lead - Aasman',
    projectName: 'Aasman',
    description: 'Warm and magnetic female lead for a sweeping romantic musical.',
    roleType: 'romantic',
    requirements: {
      gender: 'female',
      ageMin: 22,
      ageMax: 30,
      languages: ['Hindi', 'English'],
      skills: ['romance', 'dance'],
      physique: ['slim'],
      experienceMin: 1
    },
    compensation: 'INR 12-16 lakh project fee',
    location: 'Mumbai',
    deadline: new Date('2026-06-20'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'happy',
      emotionWeights: { angry: 0, happy: 45, sad: 5, fearful: 0, disgusted: 0, surprised: 20, neutral: 30 }
    }
  },
  {
    productionEmail: 'casting@dharma.com',
    title: 'Supporting Villain',
    projectName: 'Rakt Rekha',
    description: 'Menacing enforcer with a layered emotional undercurrent.',
    roleType: 'villain',
    requirements: {
      gender: 'male',
      ageMin: 30,
      ageMax: 45,
      languages: ['Hindi'],
      skills: ['villain roles', 'action'],
      physique: ['heavy', 'athletic'],
      experienceMin: 5
    },
    compensation: 'INR 8-10 lakh project fee',
    location: 'Hyderabad',
    deadline: new Date('2026-05-28'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'angry',
      emotionWeights: { angry: 50, happy: 0, sad: 0, fearful: 10, disgusted: 20, surprised: 0, neutral: 20 }
    }
  },
  {
    productionEmail: 'talent@excel.com',
    title: 'Comic Sidekick',
    projectName: 'Metro Masti',
    description: 'Energetic comedic foil with great improvisational timing.',
    roleType: 'comedian',
    requirements: {
      gender: 'any',
      ageMin: 20,
      ageMax: 35,
      languages: ['Hindi', 'English'],
      skills: ['comedy', 'improvisation'],
      physique: ['average', 'slim', 'athletic'],
      experienceMin: 2
    },
    compensation: 'INR 6-8 lakh project fee',
    location: 'Mumbai',
    deadline: new Date('2026-06-05'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'surprised',
      emotionWeights: { angry: 0, happy: 35, sad: 0, fearful: 0, disgusted: 0, surprised: 35, neutral: 30 }
    }
  },
  {
    productionEmail: 'talent@excel.com',
    title: 'Crime Thriller Lead',
    projectName: 'Black Monsoon',
    description: 'Physically commanding lead for a gritty action-thriller.',
    roleType: 'action',
    requirements: {
      gender: 'male',
      ageMin: 28,
      ageMax: 40,
      languages: ['Hindi', 'English'],
      skills: ['action', 'stunts', 'drama'],
      physique: ['athletic', 'heavy'],
      experienceMin: 5
    },
    compensation: 'INR 18-22 lakh project fee',
    location: 'Goa',
    deadline: new Date('2026-06-18'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'neutral',
      emotionWeights: { angry: 15, happy: 0, sad: 10, fearful: 5, disgusted: 0, surprised: 10, neutral: 60 }
    }
  },
  {
    productionEmail: 'talent@excel.com',
    title: 'Supporting Drama Role',
    projectName: 'Saaz',
    description: 'Emotionally grounded female role with strong stagecraft requirements.',
    roleType: 'supporting',
    requirements: {
      gender: 'female',
      ageMin: 25,
      ageMax: 40,
      languages: ['Hindi', 'Marathi'],
      skills: ['drama', 'classical dance'],
      physique: ['slim', 'average'],
      experienceMin: 3
    },
    compensation: 'INR 7-9 lakh project fee',
    location: 'Pune',
    deadline: new Date('2026-06-09'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'sad',
      emotionWeights: { angry: 0, happy: 10, sad: 40, fearful: 5, disgusted: 0, surprised: 5, neutral: 40 }
    }
  },
  {
    productionEmail: 'auditions@phantom.com',
    title: 'Psychological Villain',
    projectName: 'Shunya',
    description: 'A chilling antagonist for an unsettling psychological thriller.',
    roleType: 'villain',
    requirements: {
      gender: 'any',
      ageMin: 25,
      ageMax: 45,
      languages: ['Hindi', 'English'],
      skills: ['drama', 'villain roles'],
      physique: ['average', 'athletic', 'heavy'],
      experienceMin: 5
    },
    compensation: 'INR 11-14 lakh project fee',
    location: 'Kolkata',
    deadline: new Date('2026-06-25'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'disgusted',
      emotionWeights: { angry: 30, happy: 0, sad: 0, fearful: 15, disgusted: 35, surprised: 0, neutral: 20 }
    }
  },
  {
    productionEmail: 'auditions@phantom.com',
    title: 'Thriller Lead',
    projectName: 'Khoj',
    description: 'A tense lead role for a fast-paced mystery thriller.',
    roleType: 'hero',
    requirements: {
      gender: 'male',
      ageMin: 25,
      ageMax: 38,
      languages: ['Hindi', 'English'],
      skills: ['drama', 'action'],
      physique: ['athletic'],
      experienceMin: 4
    },
    compensation: 'INR 13-17 lakh project fee',
    location: 'Delhi',
    deadline: new Date('2026-06-11'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'fearful',
      emotionWeights: { angry: 10, happy: 0, sad: 15, fearful: 35, disgusted: 0, surprised: 10, neutral: 30 }
    }
  },
  {
    productionEmail: 'auditions@phantom.com',
    title: 'Elderly Mentor',
    projectName: 'Raahi',
    description: 'A wise and grounded senior character guiding the protagonist through grief.',
    roleType: 'elderly',
    requirements: {
      gender: 'any',
      ageMin: 50,
      ageMax: 70,
      languages: ['Hindi'],
      skills: ['drama'],
      physique: ['slim', 'average', 'athletic', 'heavy'],
      experienceMin: 15
    },
    compensation: 'INR 9-11 lakh project fee',
    location: 'Varanasi',
    deadline: new Date('2026-07-01'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'neutral',
      emotionWeights: { angry: 0, happy: 10, sad: 20, fearful: 0, disgusted: 0, surprised: 0, neutral: 70 }
    }
  },
  {
    productionEmail: 'talent@excel.com',
    title: 'Romantic Lead',
    projectName: 'Dil Se Door',
    description: 'Soft-spoken and musical romantic lead for a contemporary love story.',
    roleType: 'romantic',
    requirements: {
      gender: 'male',
      ageMin: 24,
      ageMax: 34,
      languages: ['Hindi', 'English'],
      skills: ['romance', 'singing'],
      physique: ['athletic', 'slim'],
      experienceMin: 3
    },
    compensation: 'INR 10-14 lakh project fee',
    location: 'Mumbai',
    deadline: new Date('2026-06-30'),
    status: 'open',
    emotionProfile: {
      primaryEmotion: 'happy',
      emotionWeights: { angry: 0, happy: 40, sad: 10, fearful: 0, disgusted: 0, surprised: 10, neutral: 40 }
    }
  }
];

const applications = [
  { actorEmail: 'arjun@actor.com', roleTitle: 'Lead Hero - Aasman', status: 'shortlisted', coverNote: 'Action-heavy romantic leads are where I thrive, and I would love to bring intensity and warmth to Aasman.' },
  { actorEmail: 'vikram@actor.com', roleTitle: 'Supporting Villain', status: 'shortlisted', coverNote: 'This layered antagonist feels like a natural fit for my screen presence and stunt experience.' },
  { actorEmail: 'rohan@actor.com', roleTitle: 'Supporting Villain', status: 'pending', coverNote: 'I can bring a psychological edge to this villain role while keeping the performance grounded.' },
  { actorEmail: 'priya@actor.com', roleTitle: 'Female Lead - Aasman', status: 'shortlisted', coverNote: 'I can carry romance, emotional beats, and dance-driven sequences with confidence.' },
  { actorEmail: 'kavya@actor.com', roleTitle: 'Female Lead - Aasman', status: 'pending', coverNote: 'My dance background and youthful energy would fit the world of Aasman beautifully.' },
  { actorEmail: 'ananya@actor.com', roleTitle: 'Comic Sidekick', status: 'selected', coverNote: 'Improvisational comedy is my strongest suit, and I can create a memorable sidekick with ease.' },
  { actorEmail: 'rohan@actor.com', roleTitle: 'Comic Sidekick', status: 'audition_invited', coverNote: 'I would love to show a lighter, more quirky side of my performance style in an audition.' },
  { actorEmail: 'sid@actor.com', roleTitle: 'Romantic Lead', status: 'audition_invited', coverNote: 'This role aligns with my romantic-drama background and training as a singer.' },
  { actorEmail: 'meera@actor.com', roleTitle: 'Thriller Lead', status: 'shortlisted', coverNote: 'I enjoy tense, action-driven stories and can bring urgency and vulnerability to this lead.' },
  { actorEmail: 'vikram@actor.com', roleTitle: 'Psychological Villain', status: 'selected', coverNote: 'I specialize in dark, unsettling antagonists and would love to explore this role.' },
  { actorEmail: 'arjun@actor.com', roleTitle: 'Crime Thriller Lead', status: 'rejected', coverNote: 'The scale and physicality of this role is exciting, and I believe I can anchor it strongly.' },
  { actorEmail: 'priya@actor.com', roleTitle: 'Supporting Drama Role', status: 'pending', coverNote: 'My theatre grounding and classical dance training make this role a strong fit.' },
  { actorEmail: 'ananya@actor.com', roleTitle: 'Supporting Drama Role', status: 'pending', coverNote: 'I would love to explore a more dramatic register while retaining emotional clarity.' },
  { actorEmail: 'kavya@actor.com', roleTitle: 'Comic Sidekick', status: 'rejected', coverNote: 'I can bring sparkle and spontaneity to ensemble comedy scenes.' },
  { actorEmail: 'meera@actor.com', roleTitle: 'Psychological Villain', status: 'rejected', coverNote: 'I am excited by morally complex thriller characters and darker internal conflicts.' }
];

module.exports = {
  productions,
  actors,
  roles,
  applications
};
