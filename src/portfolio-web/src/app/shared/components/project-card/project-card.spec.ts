import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { Project } from '../../../core/projects/project.model';
import { ProjectCard } from './project-card';

describe('ProjectCard', () => {
  let component: ProjectCard;
  let fixture: ComponentFixture<ProjectCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCard],
      providers: [provideRouter([]), provideTranslateService()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectCard);
    fixture.componentRef.setInput(
      'project',
      new Project(
        1,
        'Test project',
        'Full description',
        'Short summary',
        ['Angular'],
        null,
        'test-project',
        []
      )
    );
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('TC22: should create', () => {
    expect(component).toBeTruthy();
  });
});
