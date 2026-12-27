import { Resume } from './resume.model';

describe('Resume', () => {
  it('TC9: should create an instance', () => {
    expect(new Resume(1, 'English resume', 'en', '/resume/resume_en.pdf')).toBeTruthy();
  });
});
