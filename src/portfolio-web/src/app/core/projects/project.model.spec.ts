import { Project } from './project.model';

describe('Project', () => {
  it('TC7: should create an instance', () => {
    expect(new Project(
      1,
      'Test project',
      'Full description',
      'Short summary',
      [],
      null,
      'test-project',
      []
    )).toBeTruthy();
  });
});
