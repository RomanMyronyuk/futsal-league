import { describe, it, expect } from 'vitest';
import { bibColor, BIB_COLORS } from './teamColors';

describe('bibColor', () => {
  it('maps known team names to the bib palette', () => {
    expect(bibColor('Зелені', '#123456')).toBe(BIB_COLORS.green);
    expect(bibColor('Сині', '#2196F3')).toBe(BIB_COLORS.blue);
    expect(bibColor('Червоні', '#F44336')).toBe(BIB_COLORS.red);
  });
  it('maps legacy colours for other names', () => {
    expect(bibColor('Команда А', '#4CAF50')).toBe(BIB_COLORS.green);
  });
  it('keeps custom colours', () => {
    expect(bibColor('Фіолетові', '#8b5cf6')).toBe('#8b5cf6');
  });
});
