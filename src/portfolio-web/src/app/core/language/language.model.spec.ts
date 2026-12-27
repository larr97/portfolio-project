import { Language } from './language.model';

describe('Language', () => {
  it('TC3: should create an instance', () => {
    expect(new Language(1, 'English', 'en', '🇺🇸')).toBeTruthy();
  });
});
