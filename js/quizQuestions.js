const quizQuestions = [
  // ── SCIENCE ─────────────────────────────────────────────────────────────
  {
    id: 1,
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correctAnswer: "Mars",
    explanation: "Mars appears red because its surface is covered in iron oxide (rust), giving it a distinctive reddish hue visible from Earth.",
    category: "Science",
    difficulty: "Easy"
  },
  {
    id: 2,
    question: "What is the chemical symbol for water?",
    options: ["WO", "H2O", "HO2", "W2O"],
    correctAnswer: "H2O",
    explanation: "Water consists of two hydrogen atoms bonded to one oxygen atom, giving it the molecular formula H₂O.",
    category: "Science",
    difficulty: "Easy"
  },
  {
    id: 3,
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Apparatus"],
    correctAnswer: "Mitochondria",
    explanation: "Mitochondria generate most of the cell's ATP (energy) through cellular respiration, earning them the nickname 'powerhouse of the cell'.",
    category: "Science",
    difficulty: "Easy"
  },
  {
    id: 4,
    question: "What is the speed of light in a vacuum (approximately)?",
    options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "1,080,000 km/h"],
    correctAnswer: "300,000 km/s",
    explanation: "Light travels at approximately 299,792 kilometres per second in a vacuum, commonly rounded to 300,000 km/s.",
    category: "Science",
    difficulty: "Medium"
  },
  {
    id: 5,
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correctAnswer: "Carbon Dioxide",
    explanation: "Plants absorb carbon dioxide (CO₂) from the air and use it along with water and sunlight to produce glucose and oxygen.",
    category: "Science",
    difficulty: "Easy"
  },
  {
    id: 6,
    question: "What is the atomic number of carbon?",
    options: ["6", "8", "12", "14"],
    correctAnswer: "6",
    explanation: "Carbon has 6 protons in its nucleus, giving it the atomic number 6 on the periodic table.",
    category: "Science",
    difficulty: "Medium"
  },
  {
    id: 7,
    question: "Which part of the human brain controls balance and coordination?",
    options: ["Cerebrum", "Hypothalamus", "Cerebellum", "Medulla"],
    correctAnswer: "Cerebellum",
    explanation: "The cerebellum, located at the back of the brain, is primarily responsible for coordinating movement, balance and fine motor skills.",
    category: "Science",
    difficulty: "Hard"
  },

  // ── TECHNOLOGY ──────────────────────────────────────────────────────────
  {
    id: 8,
    question: "What does 'HTTP' stand for?",
    options: [
      "HyperText Transfer Protocol",
      "High Transfer Text Process",
      "HyperText Transmission Process",
      "Hyperlink Text Transfer Protocol"
    ],
    correctAnswer: "HyperText Transfer Protocol",
    explanation: "HTTP (HyperText Transfer Protocol) is the foundation of data communication on the World Wide Web.",
    category: "Technology",
    difficulty: "Easy"
  },
  {
    id: 9,
    question: "Which company created the JavaScript programming language?",
    options: ["Microsoft", "Google", "Netscape", "Apple"],
    correctAnswer: "Netscape",
    explanation: "JavaScript was created by Brendan Eich at Netscape Communications in 1995 and was originally called Mocha, then LiveScript.",
    category: "Technology",
    difficulty: "Medium"
  },
  {
    id: 10,
    question: "What does 'CPU' stand for?",
    options: [
      "Central Processing Unit",
      "Computer Personal Unit",
      "Central Program Utility",
      "Core Processing Unit"
    ],
    correctAnswer: "Central Processing Unit",
    explanation: "The Central Processing Unit (CPU) is the primary component of a computer that performs most of the processing work.",
    category: "Technology",
    difficulty: "Easy"
  },
  {
    id: 11,
    question: "Which data structure operates on a Last-In-First-Out (LIFO) principle?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    correctAnswer: "Stack",
    explanation: "A stack is a linear data structure where the last element inserted is the first one to be removed — LIFO (Last-In, First-Out).",
    category: "Technology",
    difficulty: "Medium"
  },
  {
    id: 12,
    question: "What is the binary representation of the decimal number 10?",
    options: ["1010", "1001", "1100", "0110"],
    correctAnswer: "1010",
    explanation: "10 in binary is 1010 because 8 + 2 = 10 (i.e., 1×2³ + 0×2² + 1×2¹ + 0×2⁰).",
    category: "Technology",
    difficulty: "Medium"
  },
  {
    id: 13,
    question: "Which protocol is used to send emails?",
    options: ["FTP", "SMTP", "HTTP", "SSH"],
    correctAnswer: "SMTP",
    explanation: "SMTP (Simple Mail Transfer Protocol) is the standard protocol used for sending emails across the internet.",
    category: "Technology",
    difficulty: "Hard"
  },

  // ── HISTORY ─────────────────────────────────────────────────────────────
  {
    id: 14,
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: "1945",
    explanation: "World War II ended in 1945 — Germany surrendered on 8 May 1945 (V-E Day) and Japan surrendered on 2 September 1945 (V-J Day).",
    category: "History",
    difficulty: "Easy"
  },
  {
    id: 15,
    question: "Who was the first President of the United States?",
    options: ["John Adams", "Thomas Jefferson", "Abraham Lincoln", "George Washington"],
    correctAnswer: "George Washington",
    explanation: "George Washington was inaugurated as the first President of the United States on 30 April 1789.",
    category: "History",
    difficulty: "Easy"
  },
  {
    id: 16,
    question: "The ancient city of Rome was traditionally said to be built on how many hills?",
    options: ["Five", "Six", "Seven", "Eight"],
    correctAnswer: "Seven",
    explanation: "Ancient Rome was built on seven hills: Aventine, Caelian, Capitoline, Esquiline, Palatine, Quirinal and Viminal.",
    category: "History",
    difficulty: "Medium"
  },
  {
    id: 17,
    question: "Which empire was ruled by Genghis Khan?",
    options: ["Ottoman Empire", "Roman Empire", "Mongol Empire", "Byzantine Empire"],
    correctAnswer: "Mongol Empire",
    explanation: "Genghis Khan founded and ruled the Mongol Empire, which became the largest contiguous land empire in history.",
    category: "History",
    difficulty: "Medium"
  },
  {
    id: 18,
    question: "In which year did the French Revolution begin?",
    options: ["1776", "1789", "1799", "1804"],
    correctAnswer: "1789",
    explanation: "The French Revolution began in 1789, symbolised by the storming of the Bastille on 14 July 1789.",
    category: "History",
    difficulty: "Hard"
  },

  // ── GEOGRAPHY ───────────────────────────────────────────────────────────
  {
    id: 19,
    question: "What is the capital city of Australia?",
    options: ["Sydney", "Melbourne", "Brisbane", "Canberra"],
    correctAnswer: "Canberra",
    explanation: "Canberra is the capital city of Australia. It was selected as a compromise between the rival cities of Sydney and Melbourne.",
    category: "Geography",
    difficulty: "Easy"
  },
  {
    id: 20,
    question: "Which is the longest river in the world?",
    options: ["Amazon", "Mississippi", "Nile", "Yangtze"],
    correctAnswer: "Nile",
    explanation: "The Nile River in Africa is traditionally considered the world's longest river, stretching approximately 6,650 km.",
    category: "Geography",
    difficulty: "Easy"
  },
  {
    id: 21,
    question: "Mount Everest is located on the border between which two countries?",
    options: ["India and Tibet", "Nepal and Tibet", "India and Nepal", "Bhutan and Nepal"],
    correctAnswer: "Nepal and Tibet",
    explanation: "Mount Everest sits on the border between Nepal (south) and the Tibet Autonomous Region of China (north).",
    category: "Geography",
    difficulty: "Medium"
  },
  {
    id: 22,
    question: "Which African country has the largest population?",
    options: ["Ethiopia", "South Africa", "Egypt", "Nigeria"],
    correctAnswer: "Nigeria",
    explanation: "Nigeria is the most populous country in Africa, with over 220 million people as of recent estimates.",
    category: "Geography",
    difficulty: "Medium"
  },
  {
    id: 23,
    question: "What is the smallest country in the world by area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    correctAnswer: "Vatican City",
    explanation: "Vatican City, with an area of approximately 0.44 km², is the world's smallest internationally recognised country.",
    category: "Geography",
    difficulty: "Easy"
  },

  // ── SPORTS ──────────────────────────────────────────────────────────────
  {
    id: 24,
    question: "How many players are there in a standard football (soccer) team on the field?",
    options: ["9", "10", "11", "12"],
    correctAnswer: "11",
    explanation: "A standard association football (soccer) team has 11 players on the field, including the goalkeeper.",
    category: "Sports",
    difficulty: "Easy"
  },
  {
    id: 25,
    question: "In which sport would you perform a 'slam dunk'?",
    options: ["Volleyball", "Tennis", "Basketball", "Baseball"],
    correctAnswer: "Basketball",
    explanation: "A slam dunk is a basketball shot where a player jumps and forcefully thrusts the ball downward through the hoop.",
    category: "Sports",
    difficulty: "Easy"
  },
  {
    id: 26,
    question: "Which country has won the most FIFA World Cup titles?",
    options: ["Germany", "Argentina", "Italy", "Brazil"],
    correctAnswer: "Brazil",
    explanation: "Brazil has won the FIFA World Cup a record five times: 1958, 1962, 1970, 1994 and 2002.",
    category: "Sports",
    difficulty: "Medium"
  },
  {
    id: 27,
    question: "In tennis, what is the term for a score of 40-40?",
    options: ["Tie", "Deuce", "Advantage", "Love"],
    correctAnswer: "Deuce",
    explanation: "In tennis, when both players reach 40 points, the score is called 'deuce'. A player must then win two consecutive points to win the game.",
    category: "Sports",
    difficulty: "Medium"
  },

  // ── ENTERTAINMENT ────────────────────────────────────────────────────────
  {
    id: 28,
    question: "Which movie features the character Jack Sparrow?",
    options: ["The Mummy", "Pirates of the Caribbean", "Treasure Island", "Master and Commander"],
    correctAnswer: "Pirates of the Caribbean",
    explanation: "Captain Jack Sparrow, played by Johnny Depp, is the central character in the Pirates of the Caribbean film franchise.",
    category: "Entertainment",
    difficulty: "Easy"
  },
  {
    id: 29,
    question: "Who sang the iconic song 'Bohemian Rhapsody'?",
    options: ["Led Zeppelin", "The Beatles", "Queen", "David Bowie"],
    correctAnswer: "Queen",
    explanation: "Bohemian Rhapsody was written by Freddie Mercury and performed by the British rock band Queen, released in 1975.",
    category: "Entertainment",
    difficulty: "Easy"
  },
  {
    id: 30,
    question: "In the Harry Potter series, what is the name of Harry's owl?",
    options: ["Crookshanks", "Scabbers", "Hedwig", "Fawkes"],
    correctAnswer: "Hedwig",
    explanation: "Hedwig is Harry Potter's snowy owl, given to him as a birthday gift by Hagrid in Harry Potter and the Philosopher's Stone.",
    category: "Entertainment",
    difficulty: "Easy"
  },
  {
    id: 31,
    question: "Which streaming service produced the series 'Stranger Things'?",
    options: ["HBO", "Amazon Prime", "Netflix", "Disney+"],
    correctAnswer: "Netflix",
    explanation: "Stranger Things is an original science fiction-horror series produced by and exclusively available on Netflix, first released in 2016.",
    category: "Entertainment",
    difficulty: "Medium"
  },

  // ── GENERAL KNOWLEDGE ────────────────────────────────────────────────────
  {
    id: 32,
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    correctAnswer: "6",
    explanation: "A hexagon is a polygon with exactly six sides and six angles. The word comes from the Greek 'hex' meaning six.",
    category: "General Knowledge",
    difficulty: "Easy"
  },
  {
    id: 33,
    question: "What is the currency of Japan?",
    options: ["Won", "Yuan", "Yen", "Ringgit"],
    correctAnswer: "Yen",
    explanation: "The Japanese Yen (¥) is the official currency of Japan and is one of the most traded currencies in the global foreign exchange market.",
    category: "General Knowledge",
    difficulty: "Easy"
  },
  {
    id: 34,
    question: "Which gas makes up the largest proportion of Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Argon", "Nitrogen"],
    correctAnswer: "Nitrogen",
    explanation: "Nitrogen makes up approximately 78% of Earth's atmosphere, with oxygen at around 21% and other gases making up the rest.",
    category: "General Knowledge",
    difficulty: "Medium"
  },
  {
    id: 35,
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    correctAnswer: "Diamond",
    explanation: "Diamond scores 10 on the Mohs hardness scale, making it the hardest naturally occurring material on Earth.",
    category: "General Knowledge",
    difficulty: "Easy"
  },
  {
    id: 36,
    question: "In what year was the first iPhone released?",
    options: ["2005", "2006", "2007", "2008"],
    correctAnswer: "2007",
    explanation: "Apple's first iPhone was announced by Steve Jobs on 9 January 2007 and released to the public on 29 June 2007.",
    category: "General Knowledge",
    difficulty: "Medium"
  },
  {
    id: 37,
    question: "Which element has the chemical symbol 'Au'?",
    options: ["Silver", "Aluminium", "Gold", "Argon"],
    correctAnswer: "Gold",
    explanation: "Gold's chemical symbol 'Au' comes from the Latin word 'aurum', meaning gold.",
    category: "General Knowledge",
    difficulty: "Medium"
  },
  {
    id: 38,
    question: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "226"],
    correctAnswer: "206",
    explanation: "An adult human body has 206 bones. Babies are born with around 270-300 bones, many of which fuse together during childhood.",
    category: "General Knowledge",
    difficulty: "Hard"
  },
  {
    id: 39,
    question: "What is the longest bone in the human body?",
    options: ["Tibia", "Humerus", "Femur", "Spine"],
    correctAnswer: "Femur",
    explanation: "The femur (thigh bone) is the longest and strongest bone in the human body, connecting the hip to the knee.",
    category: "General Knowledge",
    difficulty: "Medium"
  },
  {
    id: 40,
    question: "Which ancient wonder of the world still largely survives today?",
    options: [
      "Colossus of Rhodes",
      "Hanging Gardens of Babylon",
      "Great Pyramid of Giza",
      "Lighthouse of Alexandria"
    ],
    correctAnswer: "Great Pyramid of Giza",
    explanation: "The Great Pyramid of Giza is the only ancient wonder of the world that remains largely intact, standing in Egypt for over 4,500 years.",
    category: "General Knowledge",
    difficulty: "Easy"
  }
];

// Utility: filter by category and difficulty
function getFilteredQuestions(category, difficulty, count) {
  let pool = quizQuestions;
  if (category && category !== "All") {
    pool = pool.filter(q => q.category === category);
  }
  if (difficulty && difficulty !== "All") {
    pool = pool.filter(q => q.difficulty === difficulty);
  }
  // Shuffle
  const shuffled = pool.slice().sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

const CATEGORIES = [
  { name: "Science",          icon: "🔬", description: "Physics, chemistry, biology and more",  color: "#7BC8A4" },
  { name: "Technology",       icon: "💻", description: "Computers, software and digital trends", color: "#7EB8F7" },
  { name: "History",          icon: "📜", description: "Events and figures that shaped our world", color: "#F4A261" },
  { name: "Geography",        icon: "🌍", description: "Countries, capitals and natural wonders",  color: "#A8D8EA" },
  { name: "Sports",           icon: "⚽", description: "Athletics, records and famous moments",    color: "#FF8FAB" },
  { name: "Entertainment",    icon: "🎬", description: "Movies, music, TV shows and pop culture",  color: "#C9B1FF" },
  { name: "General Knowledge",icon: "🧠", description: "Wide-ranging trivia across all topics",    color: "#FFD166" }
];
