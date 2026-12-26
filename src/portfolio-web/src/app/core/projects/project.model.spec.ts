import { Project } from './project.model';

describe('Project', () => {
  it('TC7: should create an instance', () => {
    expect(new Project()).toBeTruthy();
  });
});
