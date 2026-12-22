// Replace these words and photo URLs when the personal details are ready.
export const birthday = {
  name: 'Sneha', nickname: 'Amore', age: 22, date: 'December 23',
  letter: [
    'Dear Sneha,',
    'I wanted to make you a birthday corner that felt like a pause from everything. A place to open a few surprises and remember that today is yours.',
    'I love the way you carry yourself so neatly and so unmistakably you — always with your own cute sense of style. You put effort into the things that matter, and the way you sing and turn talent into something real is honestly beautiful to witness.',
    'As you turn 22, I hope you notice the good moments in ordinary days, find courage for the bigger ones, and have plenty of reasons to laugh along the way. Especially when sunlight catches your eyes and somehow makes the whole moment feel brighter.',
    'May this new chapter be gentle with your heart and generous with new beginnings. You deserve a year that feels bright, honest, and completely yours.',
    'Happy birthday, Amore. This whole celebration was made for you. ♡',
    'All my love',
  ],
  gift: 'This is your reminder that you never need to become someone else to deserve celebrating. Your style, talent, voice, hard work, and quiet beauty are all worth appreciating — today and on every ordinary day after it. ♡',
  secret: 'Five hidden hearts, and one important wish: may you always feel cherished for exactly who you are — the thoughtful dresser, the singer, the hardworking dreamer, and the person with eyes that look especially beautiful in sunlight. Happy 22nd birthday, Amore. ♡',
  final: 'Here’s to 22 — to new beginnings, spontaneous adventures, and wishes that keep finding their way to you. Happy birthday, Sneha! ♡',
};
export const wishes = [
  'May ordinary days surprise you with moments you’ll remember for years — even the ones touched by sunlight.',
  'May you keep dressing, singing, and showing up as yourself, because that is your own kind of magic.',
  'May this year reward your hard work with opportunities that make you proud.',
  'May your talent find bigger stages and deeper joy wherever it takes you.',
  'May there always be a soft place to land and a new reason to smile.',
  'May you collect more sunsets, deep laughs, beautiful outfits, and unforgettable beginnings.',
  'May 22 be your gentlest, brightest chapter yet. ♡',
];
export const memories: { caption: string; url: string | null }[] = [
  { caption: 'Some moments stay with you', url: '/memories/memory-1.JPG' },
  { caption: 'A moment worth remembering', url: '/memories/memory-2.JPG' },
  { caption: 'A smile worth framing', url: '/memories/memory-3.JPG' },
];
export function collectHeart(found: number[], id: number): number[] {
  return id >= 1 && id <= 5 && !found.includes(id) ? [...found, id] : found;
}
export function secretUnlocked(found: number[]): boolean {
  return [1, 2, 3, 4, 5].every(id => found.includes(id));
}
