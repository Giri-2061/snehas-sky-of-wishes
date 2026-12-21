import { describe, expect, it } from 'vitest';
import { collectHeart, secretUnlocked } from '@/lib/birthday-content';

describe('Five hidden hearts', () => {
  it('collects each heart once', () => {
    expect(collectHeart(collectHeart([], 2), 2)).toEqual([2]);
  });
  it('unlocks the secret only when all five hearts are found', () => {
    expect(secretUnlocked([1, 2, 3, 4])).toBe(false);
    expect(secretUnlocked([5, 3, 1, 4, 2])).toBe(true);
  });
  it('does not let invalid heart IDs unlock a secret', () => {
    expect(collectHeart([1, 2, 3, 4], 6)).toEqual([1, 2, 3, 4]);
    expect(secretUnlocked([1, 2, 3, 4, 6])).toBe(false);
  });
});
