import { blogImage } from './assets';

export const blogs = [
  {
    id: 1,
    slug: 'palmistry-unlock-the-secrets-hidden-in-your-hands',
    title: 'Palmistry: Unlock the Secrets Hidden in Your Hands',
    excerpt:
      'Palmistry, also known as Chiromancy, is an ancient science that reveals deep insights about a...',
    image: blogImage('blog_6_1774030658.jpg'),
    content: `Palmistry, also known as Chiromancy, is an ancient science that reveals deep insights about a person's character, destiny, and life path through the lines and mounts on the palms. Each line — the heart line, head line, life line, and fate line — tells a unique story about love, intellect, vitality, and career success.

Professional palm readers study the shape of hands, finger lengths, and minor lines to provide guidance on relationships, health tendencies, and major life transitions. Whether you are curious about your marriage prospects or seeking clarity on a career change, palmistry offers a timeless window into your inner self.`,
  },
  {
    id: 2,
    slug: 'kundli-matching-the-key-to-a-successful-marriage',
    title: 'Kundli Matching: The Key to a Successful Marriage',
    excerpt:
      'Marriage is one of the most important decisions in life. In Indian tradition, Kundli Matching...',
    image: blogImage('blog_5_1774030675.jpg'),
    content: `Marriage is one of the most important decisions in life. In Indian tradition, Kundli Matching (Guna Milan) is performed to assess compatibility between prospective partners based on their birth charts. The system evaluates eight kootas including Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi.

A higher match score indicates stronger harmony in temperament, health, progeny, and long-term happiness. While modern couples also value personal connection, kundli matching remains a trusted tool for families seeking astrological assurance before solemnizing a union.`,
  },
  {
    id: 3,
    slug: 'understanding-planetary-transits-how-they-influence-your-life',
    title: 'Understanding Planetary Transits: How They Influence Your Life',
    excerpt:
      'In astrology, timing is everything. One of the most powerful tools used to predict life...',
    image: blogImage('blog_4_1774030715.jpg'),
    content: `In astrology, timing is everything. Planetary transits occur when planets move through different zodiac signs and houses in your birth chart, activating new energies and life events. Major transits of Saturn (Sade Sati), Jupiter, and Rahu-Ketu can bring significant shifts in career, relationships, and spirituality.

Understanding which transit is affecting your moon sign or ascendant helps you prepare for challenges and seize favorable periods. Consult a Vedic astrologer on Astroflare to know how current planetary movements impact your personal and professional life.`,
  },
  {
    id: 4,
    slug: 'numerology-discover-the-power-of-numbers-in-your-life',
    title: 'Numerology: Discover the Power of Numbers in Your Life',
    excerpt:
      'Numbers are more than just digits — they carry powerful vibrations that influence your personality,...',
    image: blogImage('blog_3_1774030753.jpg'),
    content: `Numbers are more than just digits — they carry powerful vibrations that influence your personality, relationships, and success. Numerology uses your name and date of birth to calculate core numbers like Life Path, Destiny, and Soul Urge numbers.

Each number from 1 to 9 has distinct traits: leaders are often 1s, diplomats 2s, creatives 3s, and so on. By aligning your actions with your numerological profile, you can choose auspicious dates, business names, and even mobile numbers that support your goals.`,
  },
  {
    id: 5,
    slug: 'zodiac-signs-explained-know-your-personality-and-destiny',
    title: 'Zodiac Signs Explained: Know Your Personality and Destiny',
    excerpt:
      'Have you ever wondered why people behave differently, make unique choices, or experience life in...',
    image: blogImage('blog_2_1774030771.png'),
    content: `The twelve zodiac signs — Aries through Pisces — each belong to an element (Fire, Earth, Air, Water) and modality (Cardinal, Fixed, Mutable). Your sun sign shapes your core identity, while moon and rising signs add emotional and social layers.

Fire signs are passionate and bold; earth signs practical and grounded; air signs intellectual and communicative; water signs intuitive and empathetic. Explore how your full birth chart goes beyond the sun sign for a complete astrological portrait.`,
  },
  {
    id: 6,
    slug: 'success-and-astrology-how-the-stars-guide-your-path-to-achievement',
    title: 'Success and Astrology: How the Stars Guide Your Path to Achievement',
    excerpt:
      'Success means different things to different people — wealth, career growth, recognition, or personal happiness....',
    image: blogImage('blog_1_1774030787.png'),
    content: `Success means different things to different people — wealth, career growth, recognition, or personal happiness. Astrology identifies favorable dashas and planetary periods when effort meets opportunity. The 10th house governs career, the 2nd and 11th houses wealth, and a strong Jupiter often blesses expansion.

By knowing when to launch ventures, change jobs, or invest, you align with cosmic rhythms rather than fighting them. Chat with verified astrologers on Astroflare for personalized success timelines based on your birth details.`,
  },
];

export function getBlogBySlug(slug) {
  return blogs.find((b) => b.slug === slug);
}
