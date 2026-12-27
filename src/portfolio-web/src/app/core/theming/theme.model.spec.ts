import { Theme } from './theme.model';

describe('Theme', () => {
  it('TC11: should create an instance', () => {
    expect(new Theme(1, 'Light', 'light', 'light_mode')).toBeTruthy();
  });
});
