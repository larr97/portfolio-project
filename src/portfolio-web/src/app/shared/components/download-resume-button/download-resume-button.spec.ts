import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

import { DownloadResumeButton } from './download-resume-button';

describe('DownloadResumeButton', () => {
  let component: DownloadResumeButton;
  let fixture: ComponentFixture<DownloadResumeButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DownloadResumeButton],
      providers: [provideRouter([]), provideTranslateService()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DownloadResumeButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('TC19: should create', () => {
    expect(component).toBeTruthy();
  });
});
