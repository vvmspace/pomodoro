import { formatTime } from '@/utils/format';

describe('formatTime', () => {
  test('formats seconds correctly', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(60)).toBe('01:00');
    expect(formatTime(125)).toBe('02:05');
    expect(formatTime(3661)).toBe('61:01');
  });

  test('handles edge cases', () => {
    expect(formatTime(59)).toBe('00:59');
    expect(formatTime(3599)).toBe('59:59');
  });
});


