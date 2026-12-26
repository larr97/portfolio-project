import { LanguageModel } from './language.model';

describe('LanguageModel', () => {
  it('TC3: should create an instance', () => {
    expect(new LanguageModel()).toBeTruthy();
  });
});
