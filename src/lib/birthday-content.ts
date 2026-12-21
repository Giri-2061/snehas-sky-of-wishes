// Replace these words and photo URLs when the personal details are ready.
export const birthday = {
  name: 'Sneha', nickname: 'Amore', age: 22, date: 'December 23',
  letter: [
    'Dear Sneha,',
    'Here’s a little corner of the sky, made just for you. A place to slow down, open a few surprises, and remember that today is yours.',
    'As you turn 22, I hope you find joy in the little things, courage for the big things, and a thousand lovely reasons to smile in between.',
    'May this new chapter be gentle with your heart and generous with its magic. You deserve a year that feels a little like sunshine.',
    'Happy birthday, Amore. This little sky is all for you. ♡',
    'With a little extra thought',
  ],
  gift: 'Your gift is a little reminder: you don’t have to be anything other than yourself to be worth celebrating. Today, and every ordinary day after it. ♡',
  secret: 'Five little hearts, one not-so-little wish: may you always feel cherished, exactly as you are. In a sky full of stars, this little corner will always be yours. Happy 22nd birthday, Amore. ♡',
  final: 'Here’s to 22 — to new beginnings, lovely little adventures, and wishes that find their way to you. Happy birthday, Sneha! ♡',
};
export const wishes = [
  'May the ordinary days surprise you with extraordinary little joys.',
  'May you find the courage to follow whatever makes your heart light up.',
  'May this year bring people who make you feel wonderfully, completely yourself.',
  'May your dreams grow a little closer with every step you take.',
  'May there always be a soft place to land and a new reason to smile.',
  'May you collect more sunsets, deep laughs, and beautiful beginnings.',
  'May 22 be your gentlest, brightest chapter yet. ♡',
];
export const memories: { caption: string; url: string | null }[] = [
  { caption: 'A moment worth keeping', url: null },
  { caption: 'A little everyday magic', url: null },
  { caption: 'A smile to come back to', url: null },
];
export function collectHeart(found: number[], id: number): number[] {
  return id >= 1 && id <= 5 && !found.includes(id) ? [...found, id] : found;
}
export function secretUnlocked(found: number[]): boolean {
  return [1, 2, 3, 4, 5].every(id => found.includes(id));
}
