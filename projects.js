/*
  =========================================================
  AI PORTFOLIO — edit this list to add / change projects
  =========================================================
  title       — project name
  category    — one of: film, series, animation, commercial, music, social
  format      — "16:9", "9:16", "2.39:1" ...
  year        — "2026"
  client      — client name or "Original"
  tools       — e.g. "Seedance 2.0, Higgsfield"
  description — 1–2 sentences
  poster      — image file in the /images folder (e.g. "images/david.jpg") or a full image URL
  video       — YouTube or Vimeo link (e.g. "https://www.youtube.com/watch?v=XXXX")
  featured    — true = shown on the home page
  To add a project: copy one { ... }, block, paste it, change the values.
*/
const PROJECTS = [
  {
    title: "Mowgli",
    category: "animation", format: "16:9", year: "2027", client: "Original", tools: "Generative AI",
    description: "Animated feature film based on Rudyard Kipling's The Jungle Book. Worldwide release: summer 2027.",
    poster: "images/mowgli.jpg",
    video: "videos/mowgli-trailer.mp4", featured: false, showcase: true
  },
  {
    title: "David of Sassoun (test footage)",
    category: "film", format: "16:9", year: "2027", client: "Original", tools: "Generative AI",
    description: "Test footage for an upcoming AI feature film based on the Armenian national epic. Release: 2027.",
    poster: "images/david-of-sassoun.jpg",
    video: "videos/david-of-sassoun.mp4", featured: false, showcase: true
  },
  {
    title: "JUMP CLUB — Episode 1",
    category: "series", format: "9:16", year: "2026", client: "JUMP CLUB, Los Angeles", tools: "Generative AI",
    description: "Episode 1 of an AI series for JUMP CLUB, Los Angeles, California.",
    poster: "https://drive.google.com/thumbnail?id=14cjPI3i3CLq1mVh7XMuAHbHFkgkhAiDq&sz=w1000",
    video: "https://drive.google.com/file/d/14cjPI3i3CLq1mVh7XMuAHbHFkgkhAiDq/view", featured: false, showcase: true
  },
  {
    title: "JUMP CLUB — Episode 2",
    category: "series", format: "9:16", year: "2026", client: "JUMP CLUB, Los Angeles", tools: "Generative AI",
    description: "Episode 2 of an AI series for JUMP CLUB, Los Angeles, California.",
    poster: "https://drive.google.com/thumbnail?id=1PBr55ShlxTzI5jSrKnWVuM-HMRBtyWmY&sz=w1000",
    video: "https://drive.google.com/file/d/1PBr55ShlxTzI5jSrKnWVuM-HMRBtyWmY/view", featured: false, showcase: true
  },
  {
    title: "JUMP CLUB — Episode 3",
    category: "series", format: "9:16", year: "2026", client: "JUMP CLUB, Los Angeles", tools: "Generative AI",
    description: "Episode 3 of an AI series for JUMP CLUB, Los Angeles, California.",
    poster: "https://drive.google.com/thumbnail?id=1cNdxGvMCW0V32plv9Ianaa6Fe-6VRYWi&sz=w1000",
    video: "https://drive.google.com/file/d/1cNdxGvMCW0V32plv9Ianaa6Fe-6VRYWi/view", featured: false, showcase: true
  },
  {
    title: "JUMP CLUB — Episode 4",
    category: "series", format: "9:16", year: "2026", client: "JUMP CLUB, Los Angeles", tools: "Generative AI",
    description: "Episode 4 of an AI series for JUMP CLUB, Los Angeles, California.",
    poster: "https://drive.google.com/thumbnail?id=1upABLTuL_e45i_rURd8WrXhOx7gLokOc&sz=w1000",
    video: "https://drive.google.com/file/d/1upABLTuL_e45i_rURd8WrXhOx7gLokOc/view", featured: false, showcase: true
  },
  {
    title: "JUMP CLUB — Episode 5",
    category: "series", format: "9:16", year: "2026", client: "JUMP CLUB, Los Angeles", tools: "Generative AI",
    description: "Episode 5 of an AI series for JUMP CLUB, Los Angeles, California.",
    poster: "https://drive.google.com/thumbnail?id=1rjeq1HTT_vvMVyBNJnv3rzpc_tkIz9_5&sz=w1000",
    video: "https://drive.google.com/file/d/1rjeq1HTT_vvMVyBNJnv3rzpc_tkIz9_5/view", featured: false, showcase: true
  },
  {
    title: "AURA Lounge — Reel 1",
    category: "commercial", format: "9:16", year: "2026", client: "AURA hookah lounge", tools: "Generative AI",
    description: "Vertical AI reel for AURA hookah lounge.",
    poster: "https://drive.google.com/thumbnail?id=1p0p4XneT75nU1OB9uU7OCLna-q0pKXeD&sz=w720",
    video: "https://drive.google.com/file/d/1p0p4XneT75nU1OB9uU7OCLna-q0pKXeD/view", featured: false, showcase: true
  },
  {
    title: "AURA Lounge — Reel 2",
    category: "commercial", format: "9:16", year: "2026", client: "AURA hookah lounge", tools: "Generative AI",
    description: "Vertical AI reel for AURA hookah lounge.",
    poster: "https://drive.google.com/thumbnail?id=14ygP3kmNqtUqaWUqwtHDBqYJAW8iC1XK&sz=w720",
    video: "https://drive.google.com/file/d/14ygP3kmNqtUqaWUqwtHDBqYJAW8iC1XK/view", featured: false, showcase: true
  },
  {
    title: "AURA Lounge — Reel 3",
    category: "commercial", format: "9:16", year: "2026", client: "AURA hookah lounge", tools: "Generative AI",
    description: "Vertical AI reel for AURA hookah lounge.",
    poster: "https://drive.google.com/thumbnail?id=1_GcuYoN6B8sCt-bWcMP6J2LUG-kN3cyf&sz=w720",
    video: "https://drive.google.com/file/d/1_GcuYoN6B8sCt-bWcMP6J2LUG-kN3cyf/view", featured: false, showcase: true
  },
  {
    title: "AURA Lounge — Reel 4",
    category: "commercial", format: "9:16", year: "2026", client: "AURA hookah lounge", tools: "Generative AI",
    description: "Vertical AI reel for AURA hookah lounge.",
    poster: "https://drive.google.com/thumbnail?id=11z9Olf1I13rAIKeZHOKRjdfmfRP2GdaK&sz=w720",
    video: "https://drive.google.com/file/d/11z9Olf1I13rAIKeZHOKRjdfmfRP2GdaK/view", featured: false, showcase: true
  },
  {
    title: 'My Name Is Aram',
    category: "film", format: "3:4", year: "2026", client: "William Saroyan exhibition", tools: "Generative AI",
    description: 'After William Saroyan (1940). Fresno, around 1915. An Armenian immigrant family, vineyards and an endless summer, until cousin Mourad rides up on a beautiful white horse.',
    poster: "https://i.ytimg.com/vi/n-j_G2Rj4_c/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=n-j_G2Rj4_c", featured: false, showcase: true
  },
  {
    title: "My Heart's in the Highlands",
    category: "film", format: "3:4", year: "2026", client: "William Saroyan exhibition", tools: "Generative AI",
    description: 'After William Saroyan (1939). A poor boy, his poet father and an old Scottish actor whose bugle brings the whole street out with food. Music feeds them better than bread.',
    poster: "https://i.ytimg.com/vi/j04sZsY042g/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=j04sZsY042g", featured: false, showcase: true
  },
  {
    title: 'The Adventures of Wesley Jackson',
    category: "film", format: "3:4", year: "2026", client: "William Saroyan exhibition", tools: "Generative AI",
    description: 'After William Saroyan (1946). A gentle dreamer from San Francisco goes to war and searches for kindness, home and love across America and wartime London.',
    poster: "https://i.ytimg.com/vi/LPyx6zxqP6A/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=LPyx6zxqP6A", featured: false, showcase: true
  },
  {
    title: 'Rock Wagram',
    category: "film", format: "3:4", year: "2026", client: "William Saroyan exhibition", tools: "Generative AI",
    description: "After William Saroyan (1951). A Hollywood star with fame, money and his face on every poster, and completely alone, searches for the one thing money can't buy.",
    poster: "https://i.ytimg.com/vi/vbGRgE9XIfc/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=vbGRgE9XIfc", featured: false, showcase: true
  },
  {
    title: 'Mama I Love You',
    category: "film", format: "3:4", year: "2026", client: "William Saroyan exhibition", tools: "Generative AI",
    description: 'After William Saroyan (1956). Nine-year-old Twink watches her mother rise from nobody to Broadway star: a tender story of a mother, a daughter and simple words.',
    poster: "https://i.ytimg.com/vi/DiTbi7JiSDs/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=DiTbi7JiSDs", featured: false, showcase: true
  },
  {
    title: "Papa You're Crazy",
    category: "film", format: "3:4", year: "2026", client: "William Saroyan exhibition", tools: "Generative AI",
    description: 'After William Saroyan (1957). A beach house in Malibu, a writer father, a ten-year-old son, dragons in the clouds and a red Ford on the open road.',
    poster: "https://i.ytimg.com/vi/b5wjJBPsB7I/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=b5wjJBPsB7I", featured: false, showcase: true
  },
  {
    title: "Spartacus",
    category: "film", format: "16:9", year: "2026", client: "Original", tools: "Generative AI",
    description: "Full-length AI feature film. Premiered on the rooftop of the Aram Khachaturian Concert Hall with a live orchestra.",
    poster: "https://i.ytimg.com/vi/Z5Hj4WxXmdc/hqdefault.jpg",
    video: "https://www.youtube.com/watch?v=Z5Hj4WxXmdc", featured: false, showcase: true
  },
  {
    title: "Romeo and Juliet: Married to My Family's Enemy",
    category: "series", format: "9:16", year: "2026", client: "Original", tools: "Generative AI",
    description: "Mafia romance. Shakespeare's classic reborn among rival Italian crime families.",
    poster: "https://i.ytimg.com/vi/Y0DToFuEnzE/hqdefault.jpg",
    video: "https://www.youtube.com/shorts/Y0DToFuEnzE", featured: false, showcase: true
  },
  {
    title: "Jane Eyre: The Nanny and the Billionaire's Secret Wife",
    category: "series", format: "9:16", year: "2026", client: "Original", tools: "Generative AI",
    description: "Gothic romance. Charlotte Brontë's classic, moved to modern Yorkshire.",
    poster: "https://i.ytimg.com/vi/4iLmePyCqaY/hqdefault.jpg",
    video: "https://www.youtube.com/shorts/4iLmePyCqaY", featured: false, showcase: true
  },
  {
    title: "Pride and Prejudice: The CEO's Secret Heir",
    category: "series", format: "9:16", year: "2026", client: "Original", tools: "Generative AI",
    description: "Billionaire romance, 55 episodes. Jane Austen's classic, reimagined for today.",
    poster: "https://i.ytimg.com/vi/J49FSV-UboY/hqdefault.jpg",
    video: "https://www.youtube.com/shorts/J49FSV-UboY", featured: false, showcase: true
  },
  {
    title: "Know Your Rights at Work — Part 1",
    category: "animation", format: "16:9", year: "2026", client: "Social campaign", tools: "Generative AI",
    description: "Animated social video about labour rights.",
    poster: "https://drive.google.com/thumbnail?id=1YaaK6i3TD5sTiO9tBLxhWWgEr3ypqkaG&sz=w1000",
    video: "https://drive.google.com/file/d/1YaaK6i3TD5sTiO9tBLxhWWgEr3ypqkaG/view", featured: false, showcase: true
  },
  {
    title: "Know Your Rights at Work — Part 2",
    category: "animation", format: "16:9", year: "2026", client: "Social campaign", tools: "Generative AI",
    description: "Animated social video about labour rights.",
    poster: "https://drive.google.com/thumbnail?id=11e6PKtWyY3GtrA2SSwyteyLh5YTJygTG&sz=w1000",
    video: "https://drive.google.com/file/d/11e6PKtWyY3GtrA2SSwyteyLh5YTJygTG/view", featured: false, showcase: true
  },
  {
    title: "Know Your Rights at Work — Part 3",
    category: "animation", format: "16:9", year: "2026", client: "Social campaign", tools: "Generative AI",
    description: "Animated social video about labour rights.",
    poster: "https://drive.google.com/thumbnail?id=1HlE2-vpW0eWM6ZfB5xlvVZwvd4hYysoA&sz=w1000",
    video: "https://drive.google.com/file/d/1HlE2-vpW0eWM6ZfB5xlvVZwvd4hYysoA/view", featured: false, showcase: true
  }
];

const CATEGORIES = {
  film: "AI Films",
  series: "AI Series",
  animation: "Animation",
  commercial: "AI Commercials",
  music: "Music Videos",
  social: "Social & Dubbing"
};
