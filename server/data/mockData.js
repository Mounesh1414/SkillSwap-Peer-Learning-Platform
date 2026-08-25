export const mockUsers = [
  {
    id: 'u-1',
    name: 'Mounesh',
    role: 'user',
    bio: 'Full-stack developer helping others grow in React and Node.js.',
    location: 'Bengaluru, India',
    availability: 'Weekends',
    rating: 4.9,
    skillsTeach: ['React', 'Node.js', 'MongoDB'],
    skillsLearn: ['AWS', 'Python'],
  },
  {
    id: 'u-2',
    name: 'Priya',
    role: 'user',
    bio: 'Python and cloud enthusiast looking to teach and learn together.',
    location: 'Hyderabad, India',
    availability: 'Evenings',
    rating: 4.8,
    skillsTeach: ['Python', 'AWS'],
    skillsLearn: ['React', 'Node.js'],
  },
  {
    id: 'u-3',
    name: 'Rahul',
    role: 'user',
    bio: 'UX designer and learner passionate about design systems.',
    location: 'Pune, India',
    availability: 'Weekdays',
    rating: 4.7,
    skillsTeach: ['UI/UX', 'Design'],
    skillsLearn: ['React', 'MongoDB'],
  },
];

export const mockMatches = [
  {
    id: 'm-1',
    name: 'Priya',
    profession: 'Python Developer',
    teaches: ['Python', 'AWS'],
    wants: ['React', 'Node.js'],
    match: 97,
    rating: 4.9,
  },
  {
    id: 'm-2',
    name: 'Rahul',
    profession: 'UX Designer',
    teaches: ['UI/UX', 'Design'],
    wants: ['MongoDB', 'React'],
    match: 88,
    rating: 4.7,
  },
];

export const mockRequests = [
  {
    id: 'r-1',
    sender: 'Rahul',
    target: 'Mounesh',
    skill: 'React',
    status: 'Pending',
  },
  {
    id: 'r-2',
    sender: 'Priya',
    target: 'Mounesh',
    skill: 'AWS',
    status: 'Accepted',
  },
];

export const mockSessions = [
  {
    id: 's-1',
    title: 'React mentoring session',
    partner: 'Priya',
    date: '2026-08-28',
    status: 'Scheduled',
  },
  {
    id: 's-2',
    title: 'AWS fundamentals review',
    partner: 'Rahul',
    date: '2026-08-30',
    status: 'Completed',
  },
];

export const mockNotifications = [
  'Rahul wants to learn React from you.',
  'Priya accepted your session request.',
  'Your profile is 80% complete.',
];
